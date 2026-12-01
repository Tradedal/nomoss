import { AwsClient } from "@nomoss/aws";
import * as AwsXml from "@nomoss/aws/rest-xml-codecs";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";
import { s3ControlService } from "./service.js";

const s3ControlErrors = {
  BucketAlreadyExists: {
    name: "BucketAlreadyExists",
    retryable: null,
    schema: Schemas.BucketAlreadyExists,
  },
  BucketAlreadyOwnedByYou: {
    name: "BucketAlreadyOwnedByYou",
    retryable: null,
    schema: Schemas.BucketAlreadyOwnedByYou,
  },
  BadRequestException: {
    name: "BadRequestException",
    retryable: null,
    schema: Schemas.BadRequestException,
  },
  IdempotencyException: {
    name: "IdempotencyException",
    retryable: null,
    schema: Schemas.IdempotencyException,
  },
  InternalServiceException: {
    name: "InternalServiceException",
    retryable: null,
    schema: Schemas.InternalServiceException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    retryable: null,
    schema: Schemas.TooManyRequestsException,
  },
  NotFoundException: {
    name: "NotFoundException",
    retryable: null,
    schema: Schemas.NotFoundException,
  },
  NoSuchPublicAccessBlockConfiguration: {
    name: "NoSuchPublicAccessBlockConfiguration",
    retryable: null,
    schema: Schemas.NoSuchPublicAccessBlockConfiguration,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    retryable: null,
    schema: Schemas.InvalidNextTokenException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    retryable: null,
    schema: Schemas.InvalidRequestException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    retryable: null,
    schema: Schemas.TooManyTagsException,
  },
  JobStatusException: {
    name: "JobStatusException",
    retryable: null,
    schema: Schemas.JobStatusException,
  },
};

const associateAccessGrantsIdentityCenterOperation = {
  hostPrefix: "{AccountId}.",
  name: "AssociateAccessGrantsIdentityCenter",
  method: "POST",
  path: "/v20180820/accessgrantsinstance/identitycenter",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.AssociateAccessGrantsIdentityCenterRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.AssociateAccessGrantsIdentityCenterRequest.mapFields(
        Fx.Struct.pick(["IdentityCenterArn"]),
      ),
      Schemas.AssociateAccessGrantsIdentityCenterRequest.xmlFields([
        "IdentityCenterArn",
      ]),
      {
        name: "AssociateAccessGrantsIdentityCenterRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.AssociateAccessGrantsIdentityCenterRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const createAccessGrantOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessGrant",
  method: "POST",
  path: "/v20180820/accessgrantsinstance/grant",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.CreateAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateAccessGrantRequest.mapFields(
        Fx.Struct.pick([
          "Grantee",
          "AccessGrantsLocationConfiguration",
          "ApplicationArn",
          "Permission",
          "S3PrefixType",
          "Tags",
          "AccessGrantsLocationId",
        ]),
      ),
      Schemas.CreateAccessGrantRequest.xmlFields([
        "Grantee",
        "AccessGrantsLocationConfiguration",
        "ApplicationArn",
        "Permission",
        "S3PrefixType",
        "Tags",
        "AccessGrantsLocationId",
      ]),
      {
        name: "CreateAccessGrantRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateAccessGrantRequest,
  output: AwsXml.awsRestXmlDocument(
    "CreateAccessGrantResult",
    Schemas.CreateAccessGrantResult,
  ),
  errors: [],
} as const;

const createAccessGrantsInstanceOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessGrantsInstance",
  method: "POST",
  path: "/v20180820/accessgrantsinstance",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.CreateAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateAccessGrantsInstanceRequest.mapFields(
        Fx.Struct.pick(["IdentityCenterArn", "Tags"]),
      ),
      Schemas.CreateAccessGrantsInstanceRequest.xmlFields([
        "IdentityCenterArn",
        "Tags",
      ]),
      {
        name: "CreateAccessGrantsInstanceRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateAccessGrantsInstanceRequest,
  output: AwsXml.awsRestXmlDocument(
    "CreateAccessGrantsInstanceResult",
    Schemas.CreateAccessGrantsInstanceResult,
  ),
  errors: [],
} as const;

const createAccessGrantsLocationOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessGrantsLocation",
  method: "POST",
  path: "/v20180820/accessgrantsinstance/location",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.CreateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateAccessGrantsLocationRequest.mapFields(
        Fx.Struct.pick(["LocationScope", "IAMRoleArn", "Tags"]),
      ),
      Schemas.CreateAccessGrantsLocationRequest.xmlFields([
        "LocationScope",
        "IAMRoleArn",
        "Tags",
      ]),
      {
        name: "CreateAccessGrantsLocationRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateAccessGrantsLocationRequest,
  output: AwsXml.awsRestXmlDocument(
    "CreateAccessGrantsLocationResult",
    Schemas.CreateAccessGrantsLocationResult,
  ),
  errors: [],
} as const;

const createAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessPoint",
  method: "PUT",
  path: "/v20180820/accesspoint/:Name",
  requestFields: {
    params: Schemas.CreateAccessPointRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.CreateAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateAccessPointRequest.mapFields(
        Fx.Struct.pick([
          "PublicAccessBlockConfiguration",
          "Scope",
          "Bucket",
          "BucketAccountId",
          "VpcConfiguration",
          "Tags",
        ]),
      ),
      Schemas.CreateAccessPointRequest.xmlFields([
        "PublicAccessBlockConfiguration",
        "Scope",
        "Bucket",
        "BucketAccountId",
        "VpcConfiguration",
        "Tags",
      ]),
      {
        name: "CreateAccessPointRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateAccessPointRequest,
  output: AwsXml.awsRestXmlDocument(
    "CreateAccessPointResult",
    Schemas.CreateAccessPointResult,
  ),
  errors: [],
} as const;

const createAccessPointForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessPointForObjectLambda",
  method: "PUT",
  path: "/v20180820/accesspointforobjectlambda/:Name",
  requestFields: {
    params: Schemas.CreateAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.CreateAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateAccessPointForObjectLambdaRequest.mapFields(
        Fx.Struct.pick(["Configuration"]),
      ),
      Schemas.CreateAccessPointForObjectLambdaRequest.xmlFields([
        "Configuration",
      ]),
      {
        name: "CreateAccessPointForObjectLambdaRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateAccessPointForObjectLambdaRequest,
  output: AwsXml.awsRestXmlDocument(
    "CreateAccessPointForObjectLambdaResult",
    Schemas.CreateAccessPointForObjectLambdaResult,
  ),
  errors: [],
} as const;

const createBucketOperation = {
  name: "CreateBucket",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket",
  requestChecksum: {},
  requestFields: {
    params: Schemas.CreateBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.CreateBucketRequest.mapFields(
      Fx.Struct.pick([
        "GrantReadACP",
        "OutpostId",
        "GrantFullControl",
        "GrantRead",
        "ACL",
        "ObjectLockEnabledForBucket",
        "GrantWrite",
        "GrantWriteACP",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        GrantReadACP: "x-amz-grant-read-acp",
        OutpostId: "x-amz-outpost-id",
        GrantFullControl: "x-amz-grant-full-control",
        GrantRead: "x-amz-grant-read",
        ACL: "x-amz-acl",
        ObjectLockEnabledForBucket: "x-amz-bucket-object-lock-enabled",
        GrantWrite: "x-amz-grant-write",
        GrantWriteACP: "x-amz-grant-write-acp",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateBucketRequest.mapFields(
        Fx.Struct.pick(["CreateBucketConfiguration"]),
      ),
      Schemas.CreateBucketRequest.fields.CreateBucketConfiguration,
      {
        name: "CreateBucketConfiguration",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
      (value) => value.CreateBucketConfiguration,
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateBucketRequest,
  output: Schemas.CreateBucketResult.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: AwsXml.awsRestXmlDocument(
          "CreateBucketResult",
          Schemas.CreateBucketResult.xmlFields(["BucketArn"]),
        ),
        headers: {
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateBucketResult.fields.Location,
          ),
        },
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {
              location: "Location",
            }),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["BucketArn"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    s3ControlErrors.BucketAlreadyExists,
    s3ControlErrors.BucketAlreadyOwnedByYou,
  ],
} as const;

const createJobOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateJob",
  method: "POST",
  path: "/v20180820/jobs",
  idempotencyTokens: ["ClientRequestToken"],
  requestFields: {
    headers: Schemas.CreateJobRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateJobRequest.mapFields(
        Fx.Struct.pick([
          "ClientRequestToken",
          "Description",
          "ManifestGenerator",
          "Report",
          "Priority",
          "ConfirmationRequired",
          "Operation",
          "Manifest",
          "RoleArn",
          "Tags",
        ]),
      ),
      Schemas.CreateJobRequest.xmlFields([
        "ClientRequestToken",
        "Description",
        "ManifestGenerator",
        "Report",
        "Priority",
        "ConfirmationRequired",
        "Operation",
        "Manifest",
        "RoleArn",
        "Tags",
      ]),
      {
        name: "CreateJobRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateJobRequest,
  output: AwsXml.awsRestXmlDocument("CreateJobResult", Schemas.CreateJobResult),
  errors: [
    s3ControlErrors.BadRequestException,
    s3ControlErrors.IdempotencyException,
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.TooManyRequestsException,
  ],
} as const;

const createMultiRegionAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateMultiRegionAccessPoint",
  method: "POST",
  path: "/v20180820/async-requests/mrap/create",
  requestChecksum: {},
  idempotencyTokens: ["ClientToken"],
  requestFields: {
    headers: Schemas.CreateMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateMultiRegionAccessPointRequest.mapFields(
        Fx.Struct.pick(["Details", "ClientToken"]),
      ),
      Schemas.CreateMultiRegionAccessPointRequest.xmlFields([
        "Details",
        "ClientToken",
      ]),
      {
        name: "CreateMultiRegionAccessPointRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.CreateMultiRegionAccessPointRequest,
  output: AwsXml.awsRestXmlDocument(
    "CreateMultiRegionAccessPointResult",
    Schemas.CreateMultiRegionAccessPointResult,
  ),
  errors: [],
} as const;

const createStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateStorageLensGroup",
  method: "POST",
  path: "/v20180820/storagelensgroup",
  requestFields: {
    headers: Schemas.CreateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateStorageLensGroupRequest.mapFields(
        Fx.Struct.pick(["StorageLensGroup", "Tags"]),
      ),
      Schemas.CreateStorageLensGroupRequest.xmlFields([
        "StorageLensGroup",
        "Tags",
      ]),
      {
        name: "CreateStorageLensGroupRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.CreateStorageLensGroupRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteAccessGrantOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessGrant",
  method: "DELETE",
  path: "/v20180820/accessgrantsinstance/grant/:AccessGrantId",
  requestChecksum: {},
  requestFields: {
    params: Schemas.DeleteAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccessGrantId"]),
    ),
    headers: Schemas.DeleteAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessGrantRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessGrantsInstanceOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessGrantsInstance",
  method: "DELETE",
  path: "/v20180820/accessgrantsinstance",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.DeleteAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessGrantsInstanceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessGrantsInstanceResourcePolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessGrantsInstanceResourcePolicy",
  method: "DELETE",
  path: "/v20180820/accessgrantsinstance/resourcepolicy",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.DeleteAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessGrantsInstanceResourcePolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessGrantsLocationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessGrantsLocation",
  method: "DELETE",
  path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
  requestChecksum: {},
  requestFields: {
    params: Schemas.DeleteAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccessGrantsLocationId"]),
    ),
    headers: Schemas.DeleteAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessGrantsLocationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPoint",
  method: "DELETE",
  path: "/v20180820/accesspoint/:Name",
  requestFields: {
    params: Schemas.DeleteAccessPointRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessPointRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPointForObjectLambda",
  method: "DELETE",
  path: "/v20180820/accesspointforobjectlambda/:Name",
  requestFields: {
    params: Schemas.DeleteAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessPointForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPointPolicy",
  method: "DELETE",
  path: "/v20180820/accesspoint/:Name/policy",
  requestFields: {
    params: Schemas.DeleteAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessPointPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointPolicyForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPointPolicyForObjectLambda",
  method: "DELETE",
  path: "/v20180820/accesspointforobjectlambda/:Name/policy",
  requestFields: {
    params: Schemas.DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessPointPolicyForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointScopeOperation = {
  name: "DeleteAccessPointScope",
  method: "DELETE",
  path: "/v20180820/accesspoint/:Name/scope",
  requestFields: {
    params: Schemas.DeleteAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteAccessPointScopeRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucket",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket",
  requestFields: {
    params: Schemas.DeleteBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.DeleteBucketRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteBucketRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketLifecycleConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketLifecycleConfiguration",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
  requestFields: {
    params: Schemas.DeleteBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteBucketLifecycleConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketPolicy",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/policy",
  requestFields: {
    params: Schemas.DeleteBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteBucketPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketReplicationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketReplication",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/replication",
  requestFields: {
    params: Schemas.DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteBucketReplicationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketTagging",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/tagging",
  requestFields: {
    params: Schemas.DeleteBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.DeleteBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.DeleteBucketTaggingRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteJobTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteJobTagging",
  method: "DELETE",
  path: "/v20180820/jobs/:JobId/tagging",
  requestFields: {
    params: Schemas.DeleteJobTaggingRequest.mapFields(
      Fx.Struct.pick(["JobId"]),
    ),
    headers: Schemas.DeleteJobTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteJobTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.NotFoundException,
    s3ControlErrors.TooManyRequestsException,
  ],
} as const;

const deleteMultiRegionAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteMultiRegionAccessPoint",
  method: "POST",
  path: "/v20180820/async-requests/mrap/delete",
  requestChecksum: {},
  idempotencyTokens: ["ClientToken"],
  requestFields: {
    headers: Schemas.DeleteMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.DeleteMultiRegionAccessPointRequest.mapFields(
        Fx.Struct.pick(["Details", "ClientToken"]),
      ),
      Schemas.DeleteMultiRegionAccessPointRequest.xmlFields([
        "Details",
        "ClientToken",
      ]),
      {
        name: "DeleteMultiRegionAccessPointRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.DeleteMultiRegionAccessPointRequest,
  output: AwsXml.awsRestXmlDocument(
    "DeleteMultiRegionAccessPointResult",
    Schemas.DeleteMultiRegionAccessPointResult,
  ),
  errors: [],
} as const;

const deletePublicAccessBlockOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeletePublicAccessBlock",
  method: "DELETE",
  path: "/v20180820/configuration/publicAccessBlock",
  requestFields: {
    headers: Schemas.DeletePublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeletePublicAccessBlockRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteStorageLensConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteStorageLensConfiguration",
  method: "DELETE",
  path: "/v20180820/storagelens/:ConfigId",
  requestFields: {
    params: Schemas.DeleteStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: Schemas.DeleteStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteStorageLensConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteStorageLensConfigurationTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteStorageLensConfigurationTagging",
  method: "DELETE",
  path: "/v20180820/storagelens/:ConfigId/tagging",
  requestFields: {
    params: Schemas.DeleteStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: Schemas.DeleteStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DeleteStorageLensConfigurationTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteStorageLensGroup",
  method: "DELETE",
  path: "/v20180820/storagelensgroup/:Name",
  requestFields: {
    params: Schemas.DeleteStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.DeleteStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.DeleteStorageLensGroupRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const describeJobOperation = {
  hostPrefix: "{AccountId}.",
  name: "DescribeJob",
  method: "GET",
  path: "/v20180820/jobs/:JobId",
  requestFields: {
    params: Schemas.DescribeJobRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: Schemas.DescribeJobRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.DescribeJobRequest,
  output: AwsXml.awsRestXmlDocument(
    "DescribeJobResult",
    Schemas.DescribeJobResult,
  ),
  errors: [
    s3ControlErrors.BadRequestException,
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.NotFoundException,
    s3ControlErrors.TooManyRequestsException,
  ],
} as const;

const describeMultiRegionAccessPointOperationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DescribeMultiRegionAccessPointOperation",
  greedyLabelIndex: 3,
  method: "GET",
  path: "/v20180820/async-requests/mrap/:RequestTokenARN",
  requestChecksum: {},
  requestFields: {
    params: Schemas.DescribeMultiRegionAccessPointOperationRequest.mapFields(
      Fx.Struct.pick(["RequestTokenARN"]),
    ),
    headers: Schemas.DescribeMultiRegionAccessPointOperationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.DescribeMultiRegionAccessPointOperationRequest,
  output: AwsXml.awsRestXmlDocument(
    "DescribeMultiRegionAccessPointOperationResult",
    Schemas.DescribeMultiRegionAccessPointOperationResult,
  ),
  errors: [],
} as const;

const dissociateAccessGrantsIdentityCenterOperation = {
  hostPrefix: "{AccountId}.",
  name: "DissociateAccessGrantsIdentityCenter",
  method: "DELETE",
  path: "/v20180820/accessgrantsinstance/identitycenter",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.DissociateAccessGrantsIdentityCenterRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.DissociateAccessGrantsIdentityCenterRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const getAccessGrantOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessGrant",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/grant/:AccessGrantId",
  requestChecksum: {},
  requestFields: {
    params: Schemas.GetAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccessGrantId"]),
    ),
    headers: Schemas.GetAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessGrantRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessGrantResult",
    Schemas.GetAccessGrantResult,
  ),
  errors: [],
} as const;

const getAccessGrantsInstanceOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessGrantsInstance",
  method: "GET",
  path: "/v20180820/accessgrantsinstance",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.GetAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessGrantsInstanceRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessGrantsInstanceResult",
    Schemas.GetAccessGrantsInstanceResult,
  ),
  errors: [],
} as const;

const getAccessGrantsInstanceForPrefixOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessGrantsInstanceForPrefix",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/prefix",
  requestChecksum: {},
  requestFields: {
    query: Schemas.GetAccessGrantsInstanceForPrefixRequest.mapFields(
      Fx.Struct.pick(["S3Prefix"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        S3Prefix: "s3prefix",
      }),
    ),
    headers: Schemas.GetAccessGrantsInstanceForPrefixRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessGrantsInstanceForPrefixRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessGrantsInstanceForPrefixResult",
    Schemas.GetAccessGrantsInstanceForPrefixResult,
  ),
  errors: [],
} as const;

const getAccessGrantsInstanceResourcePolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessGrantsInstanceResourcePolicy",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/resourcepolicy",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.GetAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessGrantsInstanceResourcePolicyRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessGrantsInstanceResourcePolicyResult",
    Schemas.GetAccessGrantsInstanceResourcePolicyResult,
  ),
  errors: [],
} as const;

const getAccessGrantsLocationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessGrantsLocation",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
  requestChecksum: {},
  requestFields: {
    params: Schemas.GetAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccessGrantsLocationId"]),
    ),
    headers: Schemas.GetAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessGrantsLocationRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessGrantsLocationResult",
    Schemas.GetAccessGrantsLocationResult,
  ),
  errors: [],
} as const;

const getAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPoint",
  method: "GET",
  path: "/v20180820/accesspoint/:Name",
  requestFields: {
    params: Schemas.GetAccessPointRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: Schemas.GetAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointResult",
    Schemas.GetAccessPointResult,
  ),
  errors: [],
} as const;

const getAccessPointConfigurationForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointConfigurationForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
  requestFields: {
    params: Schemas.GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers:
      Schemas.GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
        Fx.Struct.pick(["AccountId"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointConfigurationForObjectLambdaRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointConfigurationForObjectLambdaResult",
    Schemas.GetAccessPointConfigurationForObjectLambdaResult,
  ),
  errors: [],
} as const;

const getAccessPointForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name",
  requestFields: {
    params: Schemas.GetAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointForObjectLambdaRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointForObjectLambdaResult",
    Schemas.GetAccessPointForObjectLambdaResult,
  ),
  errors: [],
} as const;

const getAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicy",
  method: "GET",
  path: "/v20180820/accesspoint/:Name/policy",
  requestFields: {
    params: Schemas.GetAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointPolicyRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointPolicyResult",
    Schemas.GetAccessPointPolicyResult,
  ),
  errors: [],
} as const;

const getAccessPointPolicyForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicyForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name/policy",
  requestFields: {
    params: Schemas.GetAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointPolicyForObjectLambdaRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointPolicyForObjectLambdaResult",
    Schemas.GetAccessPointPolicyForObjectLambdaResult,
  ),
  errors: [],
} as const;

const getAccessPointPolicyStatusOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicyStatus",
  method: "GET",
  path: "/v20180820/accesspoint/:Name/policyStatus",
  requestFields: {
    params: Schemas.GetAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointPolicyStatusRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointPolicyStatusResult",
    Schemas.GetAccessPointPolicyStatusResult,
  ),
  errors: [],
} as const;

const getAccessPointPolicyStatusForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicyStatusForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name/policyStatus",
  requestFields: {
    params: Schemas.GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointPolicyStatusForObjectLambdaRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointPolicyStatusForObjectLambdaResult",
    Schemas.GetAccessPointPolicyStatusForObjectLambdaResult,
  ),
  errors: [],
} as const;

const getAccessPointScopeOperation = {
  name: "GetAccessPointScope",
  method: "GET",
  path: "/v20180820/accesspoint/:Name/scope",
  requestFields: {
    params: Schemas.GetAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetAccessPointScopeRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetAccessPointScopeResult",
    Schemas.GetAccessPointScopeResult,
  ),
  errors: [],
} as const;

const getBucketOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucket",
  method: "GET",
  path: "/v20180820/bucket/:Bucket",
  requestFields: {
    params: Schemas.GetBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: Schemas.GetBucketRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetBucketRequest,
  output: AwsXml.awsRestXmlDocument("GetBucketResult", Schemas.GetBucketResult),
  errors: [],
} as const;

const getBucketLifecycleConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketLifecycleConfiguration",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
  requestFields: {
    params: Schemas.GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetBucketLifecycleConfigurationRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetBucketLifecycleConfigurationResult",
    Schemas.GetBucketLifecycleConfigurationResult,
  ),
  errors: [],
} as const;

const getBucketPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketPolicy",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/policy",
  requestFields: {
    params: Schemas.GetBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetBucketPolicyRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetBucketPolicyResult",
    Schemas.GetBucketPolicyResult,
  ),
  errors: [],
} as const;

const getBucketReplicationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketReplication",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/replication",
  requestFields: {
    params: Schemas.GetBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetBucketReplicationRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetBucketReplicationResult",
    Schemas.GetBucketReplicationResult,
  ),
  errors: [],
} as const;

const getBucketTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketTagging",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/tagging",
  requestFields: {
    params: Schemas.GetBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetBucketTaggingRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetBucketTaggingResult",
    Schemas.GetBucketTaggingResult,
  ),
  errors: [],
} as const;

const getBucketVersioningOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketVersioning",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/versioning",
  requestFields: {
    params: Schemas.GetBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.GetBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetBucketVersioningRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetBucketVersioningResult",
    Schemas.GetBucketVersioningResult,
  ),
  errors: [],
} as const;

const getDataAccessOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetDataAccess",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/dataaccess",
  requestChecksum: {},
  requestFields: {
    query: Schemas.GetDataAccessRequest.mapFields(
      Fx.Struct.pick([
        "Target",
        "Permission",
        "TargetType",
        "DurationSeconds",
        "Privilege",
        "AuditContext",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Target: "target",
        Permission: "permission",
        TargetType: "targetType",
        DurationSeconds: "durationSeconds",
        Privilege: "privilege",
        AuditContext: "auditContext",
      }),
    ),
    headers: Schemas.GetDataAccessRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetDataAccessRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetDataAccessResult",
    Schemas.GetDataAccessResult,
  ),
  errors: [],
} as const;

const getJobTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetJobTagging",
  method: "GET",
  path: "/v20180820/jobs/:JobId/tagging",
  requestFields: {
    params: Schemas.GetJobTaggingRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: Schemas.GetJobTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetJobTaggingRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetJobTaggingResult",
    Schemas.GetJobTaggingResult,
  ),
  errors: [
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.NotFoundException,
    s3ControlErrors.TooManyRequestsException,
  ],
} as const;

const getMultiRegionAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetMultiRegionAccessPoint",
  greedyLabelIndex: 3,
  method: "GET",
  path: "/v20180820/mrap/instances/:Name",
  requestChecksum: {},
  requestFields: {
    params: Schemas.GetMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetMultiRegionAccessPointRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetMultiRegionAccessPointResult",
    Schemas.GetMultiRegionAccessPointResult,
  ),
  errors: [],
} as const;

const getMultiRegionAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetMultiRegionAccessPointPolicy",
  greedyLabelIndex: 3,
  method: "GET",
  path: "/v20180820/mrap/instances/:Name/policy",
  requestChecksum: {},
  requestFields: {
    params: Schemas.GetMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetMultiRegionAccessPointPolicyRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetMultiRegionAccessPointPolicyResult",
    Schemas.GetMultiRegionAccessPointPolicyResult,
  ),
  errors: [],
} as const;

const getMultiRegionAccessPointPolicyStatusOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetMultiRegionAccessPointPolicyStatus",
  greedyLabelIndex: 3,
  method: "GET",
  path: "/v20180820/mrap/instances/:Name/policystatus",
  requestChecksum: {},
  requestFields: {
    params: Schemas.GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetMultiRegionAccessPointPolicyStatusRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetMultiRegionAccessPointPolicyStatusResult",
    Schemas.GetMultiRegionAccessPointPolicyStatusResult,
  ),
  errors: [],
} as const;

const getMultiRegionAccessPointRoutesOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetMultiRegionAccessPointRoutes",
  greedyLabelIndex: 3,
  method: "GET",
  path: "/v20180820/mrap/instances/:Mrap/routes",
  requestChecksum: {},
  requestFields: {
    params: Schemas.GetMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["Mrap"]),
    ),
    headers: Schemas.GetMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetMultiRegionAccessPointRoutesRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetMultiRegionAccessPointRoutesResult",
    Schemas.GetMultiRegionAccessPointRoutesResult,
  ),
  errors: [],
} as const;

const getPublicAccessBlockOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetPublicAccessBlock",
  method: "GET",
  path: "/v20180820/configuration/publicAccessBlock",
  requestFields: {
    headers: Schemas.GetPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetPublicAccessBlockRequest,
  output: AwsXml.awsRestXmlPayload(
    "PublicAccessBlockConfiguration",
    "PublicAccessBlockConfiguration",
    Schemas.GetPublicAccessBlockOutput.mapFields(
      Fx.Struct.pick(["PublicAccessBlockConfiguration"]),
    ),
    false,
  ),
  errors: [s3ControlErrors.NoSuchPublicAccessBlockConfiguration],
} as const;

const getStorageLensConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetStorageLensConfiguration",
  method: "GET",
  path: "/v20180820/storagelens/:ConfigId",
  requestFields: {
    params: Schemas.GetStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: Schemas.GetStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetStorageLensConfigurationRequest,
  output: AwsXml.awsRestXmlPayload(
    "StorageLensConfiguration",
    "StorageLensConfiguration",
    Schemas.GetStorageLensConfigurationResult.mapFields(
      Fx.Struct.pick(["StorageLensConfiguration"]),
    ),
    false,
  ),
  errors: [],
} as const;

const getStorageLensConfigurationTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetStorageLensConfigurationTagging",
  method: "GET",
  path: "/v20180820/storagelens/:ConfigId/tagging",
  requestFields: {
    params: Schemas.GetStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: Schemas.GetStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetStorageLensConfigurationTaggingRequest,
  output: AwsXml.awsRestXmlDocument(
    "GetStorageLensConfigurationTaggingResult",
    Schemas.GetStorageLensConfigurationTaggingResult,
  ),
  errors: [],
} as const;

const getStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetStorageLensGroup",
  method: "GET",
  path: "/v20180820/storagelensgroup/:Name",
  requestFields: {
    params: Schemas.GetStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.GetStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.GetStorageLensGroupRequest,
  output: AwsXml.awsRestXmlPayload(
    "StorageLensGroup",
    "StorageLensGroup",
    Schemas.GetStorageLensGroupResult.mapFields(
      Fx.Struct.pick(["StorageLensGroup"]),
    ),
    false,
  ),
  errors: [],
} as const;

const listAccessGrantsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListAccessGrants",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/grants",
  requestChecksum: {},
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListAccessGrantsRequest.mapFields(
      Fx.Struct.pick([
        "GrantScope",
        "GranteeType",
        "ApplicationArn",
        "NextToken",
        "MaxResults",
        "Permission",
        "GranteeIdentifier",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        GrantScope: "grantscope",
        GranteeType: "granteetype",
        ApplicationArn: "application_arn",
        NextToken: "nextToken",
        MaxResults: "maxResults",
        Permission: "permission",
        GranteeIdentifier: "granteeidentifier",
      }),
    ),
    headers: Schemas.ListAccessGrantsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListAccessGrantsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAccessGrantsResult",
    Schemas.ListAccessGrantsResult,
  ),
  errors: [],
} as const;

const listAccessGrantsInstancesOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListAccessGrantsInstances",
  method: "GET",
  path: "/v20180820/accessgrantsinstances",
  requestChecksum: {},
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListAccessGrantsInstancesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: Schemas.ListAccessGrantsInstancesRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListAccessGrantsInstancesRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAccessGrantsInstancesResult",
    Schemas.ListAccessGrantsInstancesResult,
  ),
  errors: [],
} as const;

const listAccessGrantsLocationsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListAccessGrantsLocations",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/locations",
  requestChecksum: {},
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListAccessGrantsLocationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "LocationScope"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        LocationScope: "locationscope",
      }),
    ),
    headers: Schemas.ListAccessGrantsLocationsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListAccessGrantsLocationsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAccessGrantsLocationsResult",
    Schemas.ListAccessGrantsLocationsResult,
  ),
  errors: [],
} as const;

const listAccessPointsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListAccessPoints",
  method: "GET",
  path: "/v20180820/accesspoint",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListAccessPointsRequest.mapFields(
      Fx.Struct.pick([
        "NextToken",
        "Bucket",
        "MaxResults",
        "DataSourceType",
        "DataSourceId",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        Bucket: "bucket",
        MaxResults: "maxResults",
        DataSourceType: "dataSourceType",
        DataSourceId: "dataSourceId",
      }),
    ),
    headers: Schemas.ListAccessPointsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListAccessPointsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAccessPointsResult",
    Schemas.ListAccessPointsResult,
  ),
  errors: [],
} as const;

const listAccessPointsForDirectoryBucketsOperation = {
  name: "ListAccessPointsForDirectoryBuckets",
  method: "GET",
  path: "/v20180820/accesspointfordirectory",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListAccessPointsForDirectoryBucketsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "DirectoryBucket"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        DirectoryBucket: "directoryBucket",
      }),
    ),
    headers: Schemas.ListAccessPointsForDirectoryBucketsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListAccessPointsForDirectoryBucketsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAccessPointsForDirectoryBucketsResult",
    Schemas.ListAccessPointsForDirectoryBucketsResult,
  ),
  errors: [],
} as const;

const listAccessPointsForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListAccessPointsForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListAccessPointsForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: Schemas.ListAccessPointsForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListAccessPointsForObjectLambdaRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListAccessPointsForObjectLambdaResult",
    Schemas.ListAccessPointsForObjectLambdaResult,
  ),
  errors: [],
} as const;

const listCallerAccessGrantsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListCallerAccessGrants",
  method: "GET",
  path: "/v20180820/accessgrantsinstance/caller/grants",
  requestChecksum: {},
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListCallerAccessGrantsRequest.mapFields(
      Fx.Struct.pick([
        "GrantScope",
        "NextToken",
        "MaxResults",
        "AllowedByApplication",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
        GrantScope: "grantscope",
        NextToken: "nextToken",
        MaxResults: "maxResults",
        AllowedByApplication: "allowedByApplication",
      }),
    ),
    headers: Schemas.ListCallerAccessGrantsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListCallerAccessGrantsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListCallerAccessGrantsResult",
    Schemas.ListCallerAccessGrantsResult,
  ),
  errors: [],
} as const;

const listJobsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListJobs",
  method: "GET",
  path: "/v20180820/jobs",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListJobsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "JobStatuses", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        JobStatuses: "jobStatuses",
        MaxResults: "maxResults",
      }),
    ),
    headers: Schemas.ListJobsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListJobsRequest,
  output: AwsXml.awsRestXmlDocument("ListJobsResult", Schemas.ListJobsResult),
  errors: [
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.InvalidNextTokenException,
    s3ControlErrors.InvalidRequestException,
  ],
} as const;

const listMultiRegionAccessPointsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListMultiRegionAccessPoints",
  method: "GET",
  path: "/v20180820/mrap/instances",
  requestChecksum: {},
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListMultiRegionAccessPointsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: Schemas.ListMultiRegionAccessPointsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListMultiRegionAccessPointsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListMultiRegionAccessPointsResult",
    Schemas.ListMultiRegionAccessPointsResult,
  ),
  errors: [],
} as const;

const listRegionalBucketsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListRegionalBuckets",
  method: "GET",
  path: "/v20180820/bucket",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListRegionalBucketsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: Schemas.ListRegionalBucketsRequest.mapFields(
      Fx.Struct.pick(["OutpostId", "AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        OutpostId: "x-amz-outpost-id",
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListRegionalBucketsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListRegionalBucketsResult",
    Schemas.ListRegionalBucketsResult,
  ),
  errors: [],
} as const;

const listStorageLensConfigurationsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListStorageLensConfigurations",
  method: "GET",
  path: "/v20180820/storagelens",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListStorageLensConfigurationsRequest.mapFields(
      Fx.Struct.pick(["NextToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
      }),
    ),
    headers: Schemas.ListStorageLensConfigurationsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListStorageLensConfigurationsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListStorageLensConfigurationResult",
    Schemas.ListStorageLensConfigurationsResult,
  ),
  errors: [],
} as const;

const listStorageLensGroupsOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListStorageLensGroups",
  method: "GET",
  path: "/v20180820/storagelensgroup",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListStorageLensGroupsRequest.mapFields(
      Fx.Struct.pick(["NextToken"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
      }),
    ),
    headers: Schemas.ListStorageLensGroupsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListStorageLensGroupsRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListStorageLensGroupsResult",
    Schemas.ListStorageLensGroupsResult,
  ),
  errors: [],
} as const;

const listTagsForResourceOperation = {
  hostPrefix: "{AccountId}.",
  name: "ListTagsForResource",
  greedyLabelIndex: 2,
  method: "GET",
  path: "/v20180820/tags/:ResourceArn",
  requestFields: {
    params: Schemas.ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    headers: Schemas.ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.ListTagsForResourceRequest,
  output: AwsXml.awsRestXmlDocument(
    "ListTagsForResourceResult",
    Schemas.ListTagsForResourceResult,
  ),
  errors: [],
} as const;

const putAccessGrantsInstanceResourcePolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessGrantsInstanceResourcePolicy",
  method: "PUT",
  path: "/v20180820/accessgrantsinstance/resourcepolicy",
  requestChecksum: {},
  requestFields: {
    headers: Schemas.PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
        Fx.Struct.pick(["Policy", "Organization"]),
      ),
      Schemas.PutAccessGrantsInstanceResourcePolicyRequest.xmlFields([
        "Policy",
        "Organization",
      ]),
      {
        name: "PutAccessGrantsInstanceResourcePolicyRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.PutAccessGrantsInstanceResourcePolicyRequest,
  output: AwsXml.awsRestXmlDocument(
    "PutAccessGrantsInstanceResourcePolicyResult",
    Schemas.PutAccessGrantsInstanceResourcePolicyResult,
  ),
  errors: [],
} as const;

const putAccessPointConfigurationForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessPointConfigurationForObjectLambda",
  method: "PUT",
  path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
  requestFields: {
    params: Schemas.PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers:
      Schemas.PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
        Fx.Struct.pick(["AccountId"]),
      ).pipe(
        Fx.Schema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
        Fx.Struct.pick(["Configuration"]),
      ),
      Schemas.PutAccessPointConfigurationForObjectLambdaRequest.xmlFields([
        "Configuration",
      ]),
      {
        name: "PutAccessPointConfigurationForObjectLambdaRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutAccessPointConfigurationForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessPointPolicy",
  method: "PUT",
  path: "/v20180820/accesspoint/:Name/policy",
  requestFields: {
    params: Schemas.PutAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.PutAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutAccessPointPolicyRequest.mapFields(Fx.Struct.pick(["Policy"])),
      Schemas.PutAccessPointPolicyRequest.xmlFields(["Policy"]),
      {
        name: "PutAccessPointPolicyRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutAccessPointPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putAccessPointPolicyForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessPointPolicyForObjectLambda",
  method: "PUT",
  path: "/v20180820/accesspointforobjectlambda/:Name/policy",
  requestFields: {
    params: Schemas.PutAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.PutAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutAccessPointPolicyForObjectLambdaRequest.mapFields(
        Fx.Struct.pick(["Policy"]),
      ),
      Schemas.PutAccessPointPolicyForObjectLambdaRequest.xmlFields(["Policy"]),
      {
        name: "PutAccessPointPolicyForObjectLambdaRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutAccessPointPolicyForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putAccessPointScopeOperation = {
  name: "PutAccessPointScope",
  method: "PUT",
  path: "/v20180820/accesspoint/:Name/scope",
  requestFields: {
    params: Schemas.PutAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.PutAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutAccessPointScopeRequest.mapFields(Fx.Struct.pick(["Scope"])),
      Schemas.PutAccessPointScopeRequest.xmlFields(["Scope"]),
      {
        name: "PutAccessPointScopeRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutAccessPointScopeRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketLifecycleConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutBucketLifecycleConfiguration",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
  requestChecksum: {},
  requestFields: {
    params: Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
        Fx.Struct.pick(["LifecycleConfiguration"]),
      ),
      Schemas.PutBucketLifecycleConfigurationRequest.fields
        .LifecycleConfiguration,
      {
        name: "LifecycleConfiguration",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
      (value) => value.LifecycleConfiguration,
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutBucketLifecycleConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutBucketPolicy",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket/policy",
  requestChecksum: {},
  requestFields: {
    params: Schemas.PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["ConfirmRemoveSelfBucketAccess", "AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ConfirmRemoveSelfBucketAccess:
          "x-amz-confirm-remove-self-bucket-access",
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketPolicyRequest.mapFields(Fx.Struct.pick(["Policy"])),
      Schemas.PutBucketPolicyRequest.xmlFields(["Policy"]),
      {
        name: "PutBucketPolicyRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutBucketPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketReplicationOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutBucketReplication",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket/replication",
  requestChecksum: {},
  requestFields: {
    params: Schemas.PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketReplicationRequest.mapFields(
        Fx.Struct.pick(["ReplicationConfiguration"]),
      ),
      Schemas.PutBucketReplicationRequest.fields.ReplicationConfiguration,
      {
        name: "ReplicationConfiguration",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
      (value) => value.ReplicationConfiguration,
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutBucketReplicationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutBucketTagging",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket/tagging",
  requestChecksum: {},
  requestFields: {
    params: Schemas.PutBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketTaggingRequest.mapFields(Fx.Struct.pick(["Tagging"])),
      Schemas.PutBucketTaggingRequest.fields.Tagging,
      {
        name: "Tagging",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
      (value) => value.Tagging,
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutBucketTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putBucketVersioningOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutBucketVersioning",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket/versioning",
  requestChecksum: {},
  requestFields: {
    params: Schemas.PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: Schemas.PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["AccountId", "MFA"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
        MFA: "x-amz-mfa",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutBucketVersioningRequest.mapFields(
        Fx.Struct.pick(["VersioningConfiguration"]),
      ),
      Schemas.PutBucketVersioningRequest.fields.VersioningConfiguration,
      {
        name: "VersioningConfiguration",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
      (value) => value.VersioningConfiguration,
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutBucketVersioningRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putJobTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutJobTagging",
  method: "PUT",
  path: "/v20180820/jobs/:JobId/tagging",
  requestFields: {
    params: Schemas.PutJobTaggingRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: Schemas.PutJobTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutJobTaggingRequest.mapFields(Fx.Struct.pick(["Tags"])),
      Schemas.PutJobTaggingRequest.xmlFields(["Tags"]),
      {
        name: "PutJobTaggingRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutJobTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.NotFoundException,
    s3ControlErrors.TooManyRequestsException,
    s3ControlErrors.TooManyTagsException,
  ],
} as const;

const putMultiRegionAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutMultiRegionAccessPointPolicy",
  method: "POST",
  path: "/v20180820/async-requests/mrap/put-policy",
  requestChecksum: {},
  idempotencyTokens: ["ClientToken"],
  requestFields: {
    headers: Schemas.PutMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutMultiRegionAccessPointPolicyRequest.mapFields(
        Fx.Struct.pick(["Details", "ClientToken"]),
      ),
      Schemas.PutMultiRegionAccessPointPolicyRequest.xmlFields([
        "Details",
        "ClientToken",
      ]),
      {
        name: "PutMultiRegionAccessPointPolicyRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.PutMultiRegionAccessPointPolicyRequest,
  output: AwsXml.awsRestXmlDocument(
    "PutMultiRegionAccessPointPolicyResult",
    Schemas.PutMultiRegionAccessPointPolicyResult,
  ),
  errors: [],
} as const;

const putPublicAccessBlockOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutPublicAccessBlock",
  method: "PUT",
  path: "/v20180820/configuration/publicAccessBlock",
  requestFields: {
    headers: Schemas.PutPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutPublicAccessBlockRequest.mapFields(
        Fx.Struct.pick(["PublicAccessBlockConfiguration"]),
      ),
      Schemas.PutPublicAccessBlockRequest.fields.PublicAccessBlockConfiguration,
      {
        name: "PublicAccessBlockConfiguration",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
      (value) => value.PublicAccessBlockConfiguration,
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutPublicAccessBlockRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putStorageLensConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutStorageLensConfiguration",
  method: "PUT",
  path: "/v20180820/storagelens/:ConfigId",
  requestFields: {
    params: Schemas.PutStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: Schemas.PutStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutStorageLensConfigurationRequest.mapFields(
        Fx.Struct.pick(["StorageLensConfiguration", "Tags"]),
      ),
      Schemas.PutStorageLensConfigurationRequest.xmlFields([
        "StorageLensConfiguration",
        "Tags",
      ]),
      {
        name: "PutStorageLensConfigurationRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutStorageLensConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putStorageLensConfigurationTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutStorageLensConfigurationTagging",
  method: "PUT",
  path: "/v20180820/storagelens/:ConfigId/tagging",
  requestFields: {
    params: Schemas.PutStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: Schemas.PutStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.PutStorageLensConfigurationTaggingRequest.mapFields(
        Fx.Struct.pick(["Tags"]),
      ),
      Schemas.PutStorageLensConfigurationTaggingRequest.xmlFields(["Tags"]),
      {
        name: "PutStorageLensConfigurationTaggingRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.PutStorageLensConfigurationTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const submitMultiRegionAccessPointRoutesOperation = {
  hostPrefix: "{AccountId}.",
  name: "SubmitMultiRegionAccessPointRoutes",
  greedyLabelIndex: 3,
  method: "PATCH",
  path: "/v20180820/mrap/instances/:Mrap/routes",
  requestChecksum: {},
  requestFields: {
    params: Schemas.SubmitMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["Mrap"]),
    ),
    headers: Schemas.SubmitMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.SubmitMultiRegionAccessPointRoutesRequest.mapFields(
        Fx.Struct.pick(["RouteUpdates"]),
      ),
      Schemas.SubmitMultiRegionAccessPointRoutesRequest.xmlFields([
        "RouteUpdates",
      ]),
      {
        name: "SubmitMultiRegionAccessPointRoutesRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: Schemas.SubmitMultiRegionAccessPointRoutesRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const tagResourceOperation = {
  hostPrefix: "{AccountId}.",
  name: "TagResource",
  greedyLabelIndex: 2,
  method: "POST",
  path: "/v20180820/tags/:ResourceArn",
  requestFields: {
    params: Schemas.TagResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    headers: Schemas.TagResourceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["Tags"])),
      Schemas.TagResourceRequest.xmlFields(["Tags"]),
      {
        name: "TagResourceRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.TagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const untagResourceOperation = {
  hostPrefix: "{AccountId}.",
  name: "UntagResource",
  greedyLabelIndex: 2,
  method: "DELETE",
  path: "/v20180820/tags/:ResourceArn",
  requestFields: {
    params: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["TagKeys"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        TagKeys: "tagKeys",
      }),
    ),
    headers: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.UntagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const updateAccessGrantsLocationOperation = {
  hostPrefix: "{AccountId}.",
  name: "UpdateAccessGrantsLocation",
  method: "PUT",
  path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
  requestChecksum: {},
  requestFields: {
    params: Schemas.UpdateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccessGrantsLocationId"]),
    ),
    headers: Schemas.UpdateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateAccessGrantsLocationRequest.mapFields(
        Fx.Struct.pick(["IAMRoleArn"]),
      ),
      Schemas.UpdateAccessGrantsLocationRequest.xmlFields(["IAMRoleArn"]),
      {
        name: "UpdateAccessGrantsLocationRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.UpdateAccessGrantsLocationRequest,
  output: AwsXml.awsRestXmlDocument(
    "UpdateAccessGrantsLocationResult",
    Schemas.UpdateAccessGrantsLocationResult,
  ),
  errors: [],
} as const;

const updateJobPriorityOperation = {
  hostPrefix: "{AccountId}.",
  name: "UpdateJobPriority",
  method: "POST",
  path: "/v20180820/jobs/:JobId/priority",
  requestFields: {
    params: Schemas.UpdateJobPriorityRequest.mapFields(
      Fx.Struct.pick(["JobId"]),
    ),
    query: Schemas.UpdateJobPriorityRequest.mapFields(
      Fx.Struct.pick(["Priority"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        Priority: "priority",
      }),
    ),
    headers: Schemas.UpdateJobPriorityRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.UpdateJobPriorityRequest,
  output: AwsXml.awsRestXmlDocument(
    "UpdateJobPriorityResult",
    Schemas.UpdateJobPriorityResult,
  ),
  errors: [
    s3ControlErrors.BadRequestException,
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.NotFoundException,
    s3ControlErrors.TooManyRequestsException,
  ],
} as const;

const updateJobStatusOperation = {
  hostPrefix: "{AccountId}.",
  name: "UpdateJobStatus",
  method: "POST",
  path: "/v20180820/jobs/:JobId/status",
  requestFields: {
    params: Schemas.UpdateJobStatusRequest.mapFields(Fx.Struct.pick(["JobId"])),
    query: Schemas.UpdateJobStatusRequest.mapFields(
      Fx.Struct.pick(["StatusUpdateReason", "RequestedJobStatus"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        StatusUpdateReason: "statusUpdateReason",
        RequestedJobStatus: "requestedJobStatus",
      }),
    ),
    headers: Schemas.UpdateJobStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: Schemas.UpdateJobStatusRequest,
  output: AwsXml.awsRestXmlDocument(
    "UpdateJobStatusResult",
    Schemas.UpdateJobStatusResult,
  ),
  errors: [
    s3ControlErrors.BadRequestException,
    s3ControlErrors.InternalServiceException,
    s3ControlErrors.JobStatusException,
    s3ControlErrors.NotFoundException,
    s3ControlErrors.TooManyRequestsException,
  ],
} as const;

const updateStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "UpdateStorageLensGroup",
  method: "PUT",
  path: "/v20180820/storagelensgroup/:Name",
  requestFields: {
    params: Schemas.UpdateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: Schemas.UpdateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateStorageLensGroupRequest.mapFields(
        Fx.Struct.pick(["StorageLensGroup"]),
      ),
      Schemas.UpdateStorageLensGroupRequest.xmlFields(["StorageLensGroup"]),
      {
        name: "UpdateStorageLensGroupRequest",
        namespace: {
          uri: "http://awss3control.amazonaws.com/doc/2018-08-20/",
        },
      },
      "application/xml",
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: Schemas.UpdateStorageLensGroupRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

/** The makeS3ControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3ControlClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(s3ControlService);
  const bindOperationPages = aws.bindOperationPages(s3ControlService);
  return {
    /** Associate your S3 Access Grants instance with an Amazon Web Services IAM Identity Center instance. Use this action if you want to create access grants for users or groups from your corporate identity directory. First, you must add your corporate identity directory to Amazon Web Services IAM Identity Center. Then, you can associate this IAM Identity Center instance with your S3 Access Grants instance. Success means AWS accepted the request. */
    associateAccessGrantsIdentityCenter: bindOperation(
      associateAccessGrantsIdentityCenterOperation,
    ),
    /** Creates an access grant that gives a grantee access to your S3 data. The grantee can be an IAM user or role or a directory user, or group. Before you can create a grant, you must have an S3 Access Grants instance in the same Region as the S3 data. You can create an S3 Access Grants instance using the CreateAccessGrantsInstance. You must also have registered at least one S3 data location in your S3 Access Grants instance using CreateAccessGrantsLocation. */
    createAccessGrant: bindOperation(createAccessGrantOperation),
    /** Creates an S3 Access Grants instance, which serves as a logical grouping for access grants. You can create one S3 Access Grants instance per Region per account. */
    createAccessGrantsInstance: bindOperation(
      createAccessGrantsInstanceOperation,
    ),
    /** The S3 data location that you would like to register in your S3 Access Grants instance. Your S3 data must be in the same Region as your S3 Access Grants instance. The location can be one of the following: */
    createAccessGrantsLocation: bindOperation(
      createAccessGrantsLocationOperation,
    ),
    /** Creates an access point and associates it to a specified bucket. For more information, see Managing access to shared datasets with access points or Managing access to shared datasets in directory buckets with access points in the Amazon S3 User Guide. */
    createAccessPoint: bindOperation(createAccessPointOperation),
    /** This operation is not supported by directory buckets. */
    createAccessPointForObjectLambda: bindOperation(
      createAccessPointForObjectLambdaOperation,
    ),
    /** This action creates an Amazon S3 on Outposts bucket. To create an S3 bucket, see Create Bucket in the Amazon S3 API Reference. */
    createBucket: bindOperation(createBucketOperation),
    /** This operation creates an S3 Batch Operations job. */
    createJob: bindOperation(createJobOperation),
    /** This operation is not supported by directory buckets. */
    createMultiRegionAccessPoint: bindOperation(
      createMultiRegionAccessPointOperation,
    ),
    /** Creates a new S3 Storage Lens group and associates it with the specified Amazon Web Services account ID. An S3 Storage Lens group is a custom grouping of objects based on prefix, suffix, object tags, object size, object age, or a combination of these filters. For each Storage Lens group that you’ve created, you can also optionally add Amazon Web Services resource tags. For more information about S3 Storage Lens groups, see Working with S3 Storage Lens groups. Success means AWS accepted the request. */
    createStorageLensGroup: bindOperation(createStorageLensGroupOperation),
    /** Deletes the access grant from the S3 Access Grants instance. You cannot undo an access grant deletion and the grantee will no longer have access to the S3 data. Success means AWS accepted the request. */
    deleteAccessGrant: bindOperation(deleteAccessGrantOperation),
    /** Deletes your S3 Access Grants instance. You must first delete the access grants and locations before S3 Access Grants can delete the instance. See DeleteAccessGrant and DeleteAccessGrantsLocation. If you have associated an IAM Identity Center instance with your S3 Access Grants instance, you must first dissassociate the Identity Center instance from the S3 Access Grants instance before you can delete the S3 Access Grants instance. See AssociateAccessGrantsIdentityCenter and DissociateAccessGrantsIdentityCenter. Success means AWS accepted the request. */
    deleteAccessGrantsInstance: bindOperation(
      deleteAccessGrantsInstanceOperation,
    ),
    /** Deletes the resource policy of the S3 Access Grants instance. The resource policy is used to manage cross-account access to your S3 Access Grants instance. By deleting the resource policy, you delete any cross-account permissions to your S3 Access Grants instance. Success means AWS accepted the request. */
    deleteAccessGrantsInstanceResourcePolicy: bindOperation(
      deleteAccessGrantsInstanceResourcePolicyOperation,
    ),
    /** Deregisters a location from your S3 Access Grants instance. You can only delete a location registration from an S3 Access Grants instance if there are no grants associated with this location. See Delete a grant for information on how to delete grants. You need to have at least one registered location in your S3 Access Grants instance in order to create access grants. Success means AWS accepted the request. */
    deleteAccessGrantsLocation: bindOperation(
      deleteAccessGrantsLocationOperation,
    ),
    /** Deletes the specified access point. Success means AWS accepted the request. */
    deleteAccessPoint: bindOperation(deleteAccessPointOperation),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deleteAccessPointForObjectLambda: bindOperation(
      deleteAccessPointForObjectLambdaOperation,
    ),
    /** Deletes the access point policy for the specified access point. Success means AWS accepted the request. */
    deleteAccessPointPolicy: bindOperation(deleteAccessPointPolicyOperation),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deleteAccessPointPolicyForObjectLambda: bindOperation(
      deleteAccessPointPolicyForObjectLambdaOperation,
    ),
    /** Deletes an existing access point scope for a directory bucket. Success means AWS accepted the request. */
    deleteAccessPointScope: bindOperation(deleteAccessPointScopeOperation),
    /** This action deletes an Amazon S3 on Outposts bucket. To delete an S3 bucket, see DeleteBucket in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucket: bindOperation(deleteBucketOperation),
    /** This action deletes an Amazon S3 on Outposts bucket's lifecycle configuration. To delete an S3 bucket's lifecycle configuration, see DeleteBucketLifecycle in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketLifecycleConfiguration: bindOperation(
      deleteBucketLifecycleConfigurationOperation,
    ),
    /** This action deletes an Amazon S3 on Outposts bucket policy. To delete an S3 bucket policy, see DeleteBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketPolicy: bindOperation(deleteBucketPolicyOperation),
    /** This operation deletes an Amazon S3 on Outposts bucket's replication configuration. To delete an S3 bucket's replication configuration, see DeleteBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketReplication: bindOperation(deleteBucketReplicationOperation),
    /** This action deletes an Amazon S3 on Outposts bucket's tags. To delete an S3 bucket tags, see DeleteBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
    deleteBucketTagging: bindOperation(deleteBucketTaggingOperation),
    /** Removes the entire tag set from the specified S3 Batch Operations job. */
    deleteJobTagging: bindOperation(deleteJobTaggingOperation),
    /** This operation is not supported by directory buckets. */
    deleteMultiRegionAccessPoint: bindOperation(
      deleteMultiRegionAccessPointOperation,
    ),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deletePublicAccessBlock: bindOperation(deletePublicAccessBlockOperation),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    deleteStorageLensConfiguration: bindOperation(
      deleteStorageLensConfigurationOperation,
    ),
    /** This operation is not supported by directory buckets. */
    deleteStorageLensConfigurationTagging: bindOperation(
      deleteStorageLensConfigurationTaggingOperation,
    ),
    /** Deletes an existing S3 Storage Lens group. Success means AWS accepted the request. */
    deleteStorageLensGroup: bindOperation(deleteStorageLensGroupOperation),
    /** Retrieves the configuration parameters and status for a Batch Operations job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
    describeJob: bindOperation(describeJobOperation),
    /** This operation is not supported by directory buckets. */
    describeMultiRegionAccessPointOperation: bindOperation(
      describeMultiRegionAccessPointOperationOperation,
    ),
    /** Dissociates the Amazon Web Services IAM Identity Center instance from the S3 Access Grants instance. Success means AWS accepted the request. */
    dissociateAccessGrantsIdentityCenter: bindOperation(
      dissociateAccessGrantsIdentityCenterOperation,
    ),
    /** Get the details of an access grant from your S3 Access Grants instance. */
    getAccessGrant: bindOperation(getAccessGrantOperation),
    /** Retrieves the S3 Access Grants instance for a Region in your account. */
    getAccessGrantsInstance: bindOperation(getAccessGrantsInstanceOperation),
    /** Retrieve the S3 Access Grants instance that contains a particular prefix. */
    getAccessGrantsInstanceForPrefix: bindOperation(
      getAccessGrantsInstanceForPrefixOperation,
    ),
    /** Returns the resource policy of the S3 Access Grants instance. */
    getAccessGrantsInstanceResourcePolicy: bindOperation(
      getAccessGrantsInstanceResourcePolicyOperation,
    ),
    /** Retrieves the details of a particular location registered in your S3 Access Grants instance. */
    getAccessGrantsLocation: bindOperation(getAccessGrantsLocationOperation),
    /** Returns configuration information about the specified access point. */
    getAccessPoint: bindOperation(getAccessPointOperation),
    /** This operation is not supported by directory buckets. */
    getAccessPointConfigurationForObjectLambda: bindOperation(
      getAccessPointConfigurationForObjectLambdaOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getAccessPointForObjectLambda: bindOperation(
      getAccessPointForObjectLambdaOperation,
    ),
    /** Returns the access point policy associated with the specified access point. */
    getAccessPointPolicy: bindOperation(getAccessPointPolicyOperation),
    /** This operation is not supported by directory buckets. */
    getAccessPointPolicyForObjectLambda: bindOperation(
      getAccessPointPolicyForObjectLambdaOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getAccessPointPolicyStatus: bindOperation(
      getAccessPointPolicyStatusOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getAccessPointPolicyStatusForObjectLambda: bindOperation(
      getAccessPointPolicyStatusForObjectLambdaOperation,
    ),
    /** Returns the access point scope for a directory bucket. */
    getAccessPointScope: bindOperation(getAccessPointScopeOperation),
    /** Gets an Amazon S3 on Outposts bucket. For more information, see Using Amazon S3 on Outposts in the Amazon S3 User Guide. */
    getBucket: bindOperation(getBucketOperation),
    /** This action gets an Amazon S3 on Outposts bucket's lifecycle configuration. To get an S3 bucket's lifecycle configuration, see GetBucketLifecycleConfiguration in the Amazon S3 API Reference. */
    getBucketLifecycleConfiguration: bindOperation(
      getBucketLifecycleConfigurationOperation,
    ),
    /** This action gets a bucket policy for an Amazon S3 on Outposts bucket. To get a policy for an S3 bucket, see GetBucketPolicy in the Amazon S3 API Reference. */
    getBucketPolicy: bindOperation(getBucketPolicyOperation),
    /** This operation gets an Amazon S3 on Outposts bucket's replication configuration. To get an S3 bucket's replication configuration, see GetBucketReplication in the Amazon S3 API Reference. */
    getBucketReplication: bindOperation(getBucketReplicationOperation),
    /** This action gets an Amazon S3 on Outposts bucket's tags. To get an S3 bucket tags, see GetBucketTagging in the Amazon S3 API Reference. */
    getBucketTagging: bindOperation(getBucketTaggingOperation),
    /** This operation returns the versioning state for S3 on Outposts buckets only. To return the versioning state for an S3 bucket, see GetBucketVersioning in the Amazon S3 API Reference. */
    getBucketVersioning: bindOperation(getBucketVersioningOperation),
    /** Returns a temporary access credential from S3 Access Grants to the grantee or client application. The temporary credential is an Amazon Web Services STS token that grants them access to the S3 data. */
    getDataAccess: bindOperation(getDataAccessOperation),
    /** Returns the tags on an S3 Batch Operations job. */
    getJobTagging: bindOperation(getJobTaggingOperation),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPoint: bindOperation(
      getMultiRegionAccessPointOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPointPolicy: bindOperation(
      getMultiRegionAccessPointPolicyOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPointPolicyStatus: bindOperation(
      getMultiRegionAccessPointPolicyStatusOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getMultiRegionAccessPointRoutes: bindOperation(
      getMultiRegionAccessPointRoutesOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getPublicAccessBlock: bindOperation(getPublicAccessBlockOperation),
    /** This operation is not supported by directory buckets. */
    getStorageLensConfiguration: bindOperation(
      getStorageLensConfigurationOperation,
    ),
    /** This operation is not supported by directory buckets. */
    getStorageLensConfigurationTagging: bindOperation(
      getStorageLensConfigurationTaggingOperation,
    ),
    /** Retrieves the Storage Lens group configuration details. */
    getStorageLensGroup: bindOperation(getStorageLensGroupOperation),
    /** Returns the list of access grants in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
    listAccessGrants: bindOperation(listAccessGrantsOperation),
    /** Returns a list of S3 Access Grants instances. An S3 Access Grants instance serves as a logical grouping for your individual access grants. You can only have one S3 Access Grants instance per Region per account. This call returns one page. Use listAccessGrantsInstancesPages to read subsequent pages. */
    listAccessGrantsInstances: bindOperation(
      listAccessGrantsInstancesOperation,
    ),
    /** Returns a list of the locations registered in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsLocationsPages to read subsequent pages. */
    listAccessGrantsLocations: bindOperation(
      listAccessGrantsLocationsOperation,
    ),
    /** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
    listAccessPoints: bindOperation(listAccessPointsOperation),
    /** Returns a list of the access points that are owned by the Amazon Web Services account and that are associated with the specified directory bucket. This call returns one page. Use listAccessPointsForDirectoryBucketsPages to read subsequent pages. */
    listAccessPointsForDirectoryBuckets: bindOperation(
      listAccessPointsForDirectoryBucketsOperation,
    ),
    /** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsForObjectLambdaPages to read subsequent pages. */
    listAccessPointsForObjectLambda: bindOperation(
      listAccessPointsForObjectLambdaOperation,
    ),
    /** Use this API to list the access grants that grant the caller access to Amazon S3 data through S3 Access Grants. The caller (grantee) can be an Identity and Access Management (IAM) identity or Amazon Web Services Identity Center corporate directory identity. You must pass the Amazon Web Services account of the S3 data owner (grantor) in the request. You can, optionally, narrow the results by GrantScope, using a fragment of the data's S3 path, and S3 Access Grants will return only the grants with a path that contains the path fragment. You can also pass the AllowedByApplication filter in the request, which returns only the grants authorized for applications, whether the application is the caller's Identity Center application or any other application (ALL). For more information, see List the caller's access grants in the Amazon S3 User Guide. This call returns one page. Use listCallerAccessGrantsPages to read subsequent pages. */
    listCallerAccessGrants: bindOperation(listCallerAccessGrantsOperation),
    /** Lists current S3 Batch Operations jobs as well as the jobs that have ended within the last 90 days for the Amazon Web Services account making the request. For more information, see S3 Batch Operations in the Amazon S3 User Guide. This call returns one page. Use listJobsPages to read subsequent pages. */
    listJobs: bindOperation(listJobsOperation),
    /** This operation is not supported by directory buckets. This call returns one page. Use listMultiRegionAccessPointsPages to read subsequent pages. */
    listMultiRegionAccessPoints: bindOperation(
      listMultiRegionAccessPointsOperation,
    ),
    /** This operation is not supported by directory buckets. This call returns one page. Use listRegionalBucketsPages to read subsequent pages. */
    listRegionalBuckets: bindOperation(listRegionalBucketsOperation),
    /** This operation is not supported by directory buckets. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
    listStorageLensConfigurations: bindOperation(
      listStorageLensConfigurationsOperation,
    ),
    /** Lists all the Storage Lens groups in the specified home Region. This call returns one page. Use listStorageLensGroupsPages to read subsequent pages. */
    listStorageLensGroups: bindOperation(listStorageLensGroupsOperation),
    /** This operation allows you to list all of the tags for a specified resource. Each tag is a label consisting of a key and value. Tags can help you organize, track costs for, and control access to resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Updates the resource policy of the S3 Access Grants instance. */
    putAccessGrantsInstanceResourcePolicy: bindOperation(
      putAccessGrantsInstanceResourcePolicyOperation,
    ),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putAccessPointConfigurationForObjectLambda: bindOperation(
      putAccessPointConfigurationForObjectLambdaOperation,
    ),
    /** Associates an access policy with the specified access point. Each access point can have only one policy, so a request made to this API replaces any existing policy associated with the specified access point. Success means AWS accepted the request. */
    putAccessPointPolicy: bindOperation(putAccessPointPolicyOperation),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putAccessPointPolicyForObjectLambda: bindOperation(
      putAccessPointPolicyForObjectLambdaOperation,
    ),
    /** Creates or replaces the access point scope for a directory bucket. You can use the access point scope to restrict access to specific prefixes, API operations, or a combination of both. Success means AWS accepted the request. */
    putAccessPointScope: bindOperation(putAccessPointScopeOperation),
    /** This action puts a lifecycle configuration to an Amazon S3 on Outposts bucket. To put a lifecycle configuration to an S3 bucket, see PutBucketLifecycleConfiguration in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketLifecycleConfiguration: bindOperation(
      putBucketLifecycleConfigurationOperation,
    ),
    /** This action puts a bucket policy to an Amazon S3 on Outposts bucket. To put a policy on an S3 bucket, see PutBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketPolicy: bindOperation(putBucketPolicyOperation),
    /** This action creates an Amazon S3 on Outposts bucket's replication configuration. To create an S3 bucket's replication configuration, see PutBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketReplication: bindOperation(putBucketReplicationOperation),
    /** This action puts tags on an Amazon S3 on Outposts bucket. To put tags on an S3 bucket, see PutBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketTagging: bindOperation(putBucketTaggingOperation),
    /** This operation sets the versioning state for S3 on Outposts buckets only. To set the versioning state for an S3 bucket, see PutBucketVersioning in the Amazon S3 API Reference. Success means AWS accepted the request. */
    putBucketVersioning: bindOperation(putBucketVersioningOperation),
    /** Sets the supplied tag-set on an S3 Batch Operations job. */
    putJobTagging: bindOperation(putJobTaggingOperation),
    /** This operation is not supported by directory buckets. */
    putMultiRegionAccessPointPolicy: bindOperation(
      putMultiRegionAccessPointPolicyOperation,
    ),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putPublicAccessBlock: bindOperation(putPublicAccessBlockOperation),
    /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
    putStorageLensConfiguration: bindOperation(
      putStorageLensConfigurationOperation,
    ),
    /** This operation is not supported by directory buckets. */
    putStorageLensConfigurationTagging: bindOperation(
      putStorageLensConfigurationTaggingOperation,
    ),
    /** This operation is not supported by directory buckets. */
    submitMultiRegionAccessPointRoutes: bindOperation(
      submitMultiRegionAccessPointRoutesOperation,
    ),
    /** Creates a new user-defined tag or updates an existing tag. Each tag is a label consisting of a key and value that is applied to your resource. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 Amazon Web Services resource tags for each S3 resource. */
    tagResource: bindOperation(tagResourceOperation),
    /** This operation removes the specified user-defined tags from an S3 resource. You can pass one or more tag keys. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates the IAM role of a registered location in your S3 Access Grants instance. */
    updateAccessGrantsLocation: bindOperation(
      updateAccessGrantsLocationOperation,
    ),
    /** Updates an existing S3 Batch Operations job's priority. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
    updateJobPriority: bindOperation(updateJobPriorityOperation),
    /** Updates the status for the specified job. Use this operation to confirm that you want to run a job or to cancel an existing job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
    updateJobStatus: bindOperation(updateJobStatusOperation),
    /** Updates the existing Storage Lens group. Success means AWS accepted the request. */
    updateStorageLensGroup: bindOperation(updateStorageLensGroupOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGrantsPages: bindOperationPages(listAccessGrantsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGrantsInstancesPages: bindOperationPages(
      listAccessGrantsInstancesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessGrantsLocationsPages: bindOperationPages(
      listAccessGrantsLocationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPointsPages: bindOperationPages(listAccessPointsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPointsForDirectoryBucketsPages: bindOperationPages(
      listAccessPointsForDirectoryBucketsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPointsForObjectLambdaPages: bindOperationPages(
      listAccessPointsForObjectLambdaOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCallerAccessGrantsPages: bindOperationPages(
      listCallerAccessGrantsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listJobsPages: bindOperationPages(listJobsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMultiRegionAccessPointsPages: bindOperationPages(
      listMultiRegionAccessPointsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRegionalBucketsPages: bindOperationPages(listRegionalBucketsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageLensConfigurationsPages: bindOperationPages(
      listStorageLensConfigurationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listStorageLensGroupsPages: bindOperationPages(
      listStorageLensGroupsOperation,
    ),
  };
});
