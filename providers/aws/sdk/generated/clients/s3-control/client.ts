import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import * as AwsXml from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";
import {
  s3ControlService,
  s3ControlServiceRoute1,
  s3ControlServiceRoute2,
  s3ControlServiceRoute3,
} from "./service.js";

const s3ControlErrorBucketAlreadyExists = {
  name: "BucketAlreadyExists",
  retryable: null,
  schema: Schemas.BucketAlreadyExists,
};

const s3ControlErrorBucketAlreadyOwnedByYou = {
  name: "BucketAlreadyOwnedByYou",
  retryable: null,
  schema: Schemas.BucketAlreadyOwnedByYou,
};

const s3ControlErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas.BadRequestException,
};

const s3ControlErrorIdempotencyException = {
  name: "IdempotencyException",
  retryable: null,
  schema: Schemas.IdempotencyException,
};

const s3ControlErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: Schemas.InternalServiceException,
};

const s3ControlErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const s3ControlErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const s3ControlErrorNoSuchPublicAccessBlockConfiguration = {
  name: "NoSuchPublicAccessBlockConfiguration",
  retryable: null,
  schema: Schemas.NoSuchPublicAccessBlockConfiguration,
};

const s3ControlErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const s3ControlErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas.InvalidRequestException,
};

const s3ControlErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas.TooManyTagsException,
};

const s3ControlErrorJobStatusException = {
  name: "JobStatusException",
  retryable: null,
  schema: Schemas.JobStatusException,
};

const associateAccessGrantsIdentityCenterOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "AssociateAccessGrantsIdentityCenter",
    method: "POST",
    path: "/v20180820/accessgrantsinstance/identitycenter",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.AssociateAccessGrantsIdentityCenterRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.AssociateAccessGrantsIdentityCenterRequest.mapFields(
          FxStruct.pick(["IdentityCenterArn"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessGrantOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessGrant",
    method: "POST",
    path: "/v20180820/accessgrantsinstance/grant",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.CreateAccessGrantRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateAccessGrantRequest.mapFields(
          FxStruct.pick([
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessGrantsInstanceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessGrantsInstance",
    method: "POST",
    path: "/v20180820/accessgrantsinstance",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.CreateAccessGrantsInstanceRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateAccessGrantsInstanceRequest.mapFields(
          FxStruct.pick(["IdentityCenterArn", "Tags"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessGrantsLocation",
    method: "POST",
    path: "/v20180820/accessgrantsinstance/location",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.CreateAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateAccessGrantsLocationRequest.mapFields(
          FxStruct.pick(["LocationScope", "IAMRoleArn", "Tags"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessPoint",
    method: "PUT",
    path: "/v20180820/accesspoint/:Name",
    requestFields: {
      params: Schemas.CreateAccessPointRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.CreateAccessPointRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateAccessPointRequest.mapFields(
          FxStruct.pick([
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createAccessPointForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateAccessPointForObjectLambda",
    method: "PUT",
    path: "/v20180820/accesspointforobjectlambda/:Name",
    requestFields: {
      params: Schemas.CreateAccessPointForObjectLambdaRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.CreateAccessPointForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateAccessPointForObjectLambdaRequest.mapFields(
          FxStruct.pick(["Configuration"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createBucketOperation = () =>
  ({
    name: "CreateBucket",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket",
    requestChecksum: {},
    requestFields: {
      params: Schemas.CreateBucketRequest.mapFields(FxStruct.pick(["Bucket"])),
      headers: Schemas.CreateBucketRequest.mapFields(
        FxStruct.pick([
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
        FxSchema.encodeKeys({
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
          FxStruct.pick(["CreateBucketConfiguration"]),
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
            location: FxSchema.toCodecStringTree(
              Schemas.CreateBucketResult.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["BucketArn"]),
            headers: FxStruct.renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      s3ControlErrorBucketAlreadyExists,
      s3ControlErrorBucketAlreadyOwnedByYou,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createJobOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateJob",
    method: "POST",
    path: "/v20180820/jobs",
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      headers: Schemas.CreateJobRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateJobRequest.mapFields(
          FxStruct.pick([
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
    output: AwsXml.awsRestXmlDocument(
      "CreateJobResult",
      Schemas.CreateJobResult,
    ),
    errors: [
      s3ControlErrorBadRequestException,
      s3ControlErrorIdempotencyException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createMultiRegionAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateMultiRegionAccessPoint",
    method: "POST",
    path: "/v20180820/async-requests/mrap/create",
    requestChecksum: {},
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      headers: Schemas.CreateMultiRegionAccessPointRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateMultiRegionAccessPointRequest.mapFields(
          FxStruct.pick(["Details", "ClientToken"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "CreateStorageLensGroup",
    method: "POST",
    path: "/v20180820/storagelensgroup",
    requestFields: {
      headers: Schemas.CreateStorageLensGroupRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateStorageLensGroupRequest.mapFields(
          FxStruct.pick(["StorageLensGroup", "Tags"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrant",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/grant/:AccessGrantId",
    requestChecksum: {},
    requestFields: {
      params: Schemas.DeleteAccessGrantRequest.mapFields(
        FxStruct.pick(["AccessGrantId"]),
      ),
      headers: Schemas.DeleteAccessGrantRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantsInstanceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrantsInstance",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.DeleteAccessGrantsInstanceRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantsInstanceResourcePolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrantsInstanceResourcePolicy",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/resourcepolicy",
    requestChecksum: {},
    requestFields: {
      headers:
        Schemas.DeleteAccessGrantsInstanceResourcePolicyRequest.mapFields(
          FxStruct.pick(["AccountId"]),
        ).pipe(
          FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessGrantsLocation",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
    requestChecksum: {},
    requestFields: {
      params: Schemas.DeleteAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccessGrantsLocationId"]),
      ),
      headers: Schemas.DeleteAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPoint",
    method: "DELETE",
    path: "/v20180820/accesspoint/:Name",
    requestFields: {
      params: Schemas.DeleteAccessPointRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteAccessPointRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPointForObjectLambda",
    method: "DELETE",
    path: "/v20180820/accesspointforobjectlambda/:Name",
    requestFields: {
      params: Schemas.DeleteAccessPointForObjectLambdaRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteAccessPointForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPointPolicy",
    method: "DELETE",
    path: "/v20180820/accesspoint/:Name/policy",
    requestFields: {
      params: Schemas.DeleteAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointPolicyForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteAccessPointPolicyForObjectLambda",
    method: "DELETE",
    path: "/v20180820/accesspointforobjectlambda/:Name/policy",
    requestFields: {
      params: Schemas.DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteAccessPointScopeOperation = () =>
  ({
    name: "DeleteAccessPointScope",
    method: "DELETE",
    path: "/v20180820/accesspoint/:Name/scope",
    requestFields: {
      params: Schemas.DeleteAccessPointScopeRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteAccessPointScopeRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucket",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket",
    requestFields: {
      params: Schemas.DeleteBucketRequest.mapFields(FxStruct.pick(["Bucket"])),
      headers: Schemas.DeleteBucketRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketLifecycleConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketLifecycleConfiguration",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
    requestFields: {
      params: Schemas.DeleteBucketLifecycleConfigurationRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.DeleteBucketLifecycleConfigurationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketPolicy",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/policy",
    requestFields: {
      params: Schemas.DeleteBucketPolicyRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.DeleteBucketPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketReplicationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketReplication",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/replication",
    requestFields: {
      params: Schemas.DeleteBucketReplicationRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.DeleteBucketReplicationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteBucketTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteBucketTagging",
    method: "DELETE",
    path: "/v20180820/bucket/:Bucket/tagging",
    requestFields: {
      params: Schemas.DeleteBucketTaggingRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.DeleteBucketTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteJobTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteJobTagging",
    method: "DELETE",
    path: "/v20180820/jobs/:JobId/tagging",
    requestFields: {
      params: Schemas.DeleteJobTaggingRequest.mapFields(
        FxStruct.pick(["JobId"]),
      ),
      headers: Schemas.DeleteJobTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteMultiRegionAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteMultiRegionAccessPoint",
    method: "POST",
    path: "/v20180820/async-requests/mrap/delete",
    requestChecksum: {},
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      headers: Schemas.DeleteMultiRegionAccessPointRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.DeleteMultiRegionAccessPointRequest.mapFields(
          FxStruct.pick(["Details", "ClientToken"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deletePublicAccessBlockOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeletePublicAccessBlock",
    method: "DELETE",
    path: "/v20180820/configuration/publicAccessBlock",
    requestFields: {
      headers: Schemas.DeletePublicAccessBlockRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStorageLensConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteStorageLensConfiguration",
    method: "DELETE",
    path: "/v20180820/storagelens/:ConfigId",
    requestFields: {
      params: Schemas.DeleteStorageLensConfigurationRequest.mapFields(
        FxStruct.pick(["ConfigId"]),
      ),
      headers: Schemas.DeleteStorageLensConfigurationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStorageLensConfigurationTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteStorageLensConfigurationTagging",
    method: "DELETE",
    path: "/v20180820/storagelens/:ConfigId/tagging",
    requestFields: {
      params: Schemas.DeleteStorageLensConfigurationTaggingRequest.mapFields(
        FxStruct.pick(["ConfigId"]),
      ),
      headers: Schemas.DeleteStorageLensConfigurationTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DeleteStorageLensGroup",
    method: "DELETE",
    path: "/v20180820/storagelensgroup/:Name",
    requestFields: {
      params: Schemas.DeleteStorageLensGroupRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.DeleteStorageLensGroupRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const describeJobOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DescribeJob",
    method: "GET",
    path: "/v20180820/jobs/:JobId",
    requestFields: {
      params: Schemas.DescribeJobRequest.mapFields(FxStruct.pick(["JobId"])),
      headers: Schemas.DescribeJobRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
      s3ControlErrorBadRequestException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const describeMultiRegionAccessPointOperationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DescribeMultiRegionAccessPointOperation",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/async-requests/mrap/:RequestTokenARN",
    requestChecksum: {},
    requestFields: {
      params: Schemas.DescribeMultiRegionAccessPointOperationRequest.mapFields(
        FxStruct.pick(["RequestTokenARN"]),
      ),
      headers: Schemas.DescribeMultiRegionAccessPointOperationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const dissociateAccessGrantsIdentityCenterOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "DissociateAccessGrantsIdentityCenter",
    method: "DELETE",
    path: "/v20180820/accessgrantsinstance/identitycenter",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.DissociateAccessGrantsIdentityCenterRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrant",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/grant/:AccessGrantId",
    requestChecksum: {},
    requestFields: {
      params: Schemas.GetAccessGrantRequest.mapFields(
        FxStruct.pick(["AccessGrantId"]),
      ),
      headers: Schemas.GetAccessGrantRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsInstanceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsInstance",
    method: "GET",
    path: "/v20180820/accessgrantsinstance",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.GetAccessGrantsInstanceRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsInstanceForPrefixOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsInstanceForPrefix",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/prefix",
    requestChecksum: {},
    requestFields: {
      query: Schemas.GetAccessGrantsInstanceForPrefixRequest.mapFields(
        FxStruct.pick(["S3Prefix"]),
      ).pipe(
        FxSchema.encodeKeys({
          S3Prefix: "s3prefix",
        }),
      ),
      headers: Schemas.GetAccessGrantsInstanceForPrefixRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsInstanceResourcePolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsInstanceResourcePolicy",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/resourcepolicy",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.GetAccessGrantsInstanceResourcePolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessGrantsLocation",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
    requestChecksum: {},
    requestFields: {
      params: Schemas.GetAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccessGrantsLocationId"]),
      ),
      headers: Schemas.GetAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPoint",
    method: "GET",
    path: "/v20180820/accesspoint/:Name",
    requestFields: {
      params: Schemas.GetAccessPointRequest.mapFields(FxStruct.pick(["Name"])),
      headers: Schemas.GetAccessPointRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointConfigurationForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointConfigurationForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
    requestFields: {
      params:
        Schemas.GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
          FxStruct.pick(["Name"]),
        ),
      headers:
        Schemas.GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
          FxStruct.pick(["AccountId"]),
        ).pipe(
          FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name",
    requestFields: {
      params: Schemas.GetAccessPointForObjectLambdaRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetAccessPointForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicy",
    method: "GET",
    path: "/v20180820/accesspoint/:Name/policy",
    requestFields: {
      params: Schemas.GetAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicyForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name/policy",
    requestFields: {
      params: Schemas.GetAccessPointPolicyForObjectLambdaRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetAccessPointPolicyForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyStatusOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicyStatus",
    method: "GET",
    path: "/v20180820/accesspoint/:Name/policyStatus",
    requestFields: {
      params: Schemas.GetAccessPointPolicyStatusRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetAccessPointPolicyStatusRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointPolicyStatusForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetAccessPointPolicyStatusForObjectLambda",
    method: "GET",
    path: "/v20180820/accesspointforobjectlambda/:Name/policyStatus",
    requestFields: {
      params:
        Schemas.GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
          FxStruct.pick(["Name"]),
        ),
      headers:
        Schemas.GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
          FxStruct.pick(["AccountId"]),
        ).pipe(
          FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccessPointScopeOperation = () =>
  ({
    name: "GetAccessPointScope",
    method: "GET",
    path: "/v20180820/accesspoint/:Name/scope",
    requestFields: {
      params: Schemas.GetAccessPointScopeRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetAccessPointScopeRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucket",
    method: "GET",
    path: "/v20180820/bucket/:Bucket",
    requestFields: {
      params: Schemas.GetBucketRequest.mapFields(FxStruct.pick(["Bucket"])),
      headers: Schemas.GetBucketRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    output: AwsXml.awsRestXmlDocument(
      "GetBucketResult",
      Schemas.GetBucketResult,
    ),
    errors: [],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketLifecycleConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketLifecycleConfiguration",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
    requestFields: {
      params: Schemas.GetBucketLifecycleConfigurationRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.GetBucketLifecycleConfigurationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketPolicy",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/policy",
    requestFields: {
      params: Schemas.GetBucketPolicyRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.GetBucketPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketReplicationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketReplication",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/replication",
    requestFields: {
      params: Schemas.GetBucketReplicationRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.GetBucketReplicationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketTagging",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/tagging",
    requestFields: {
      params: Schemas.GetBucketTaggingRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.GetBucketTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getBucketVersioningOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetBucketVersioning",
    method: "GET",
    path: "/v20180820/bucket/:Bucket/versioning",
    requestFields: {
      params: Schemas.GetBucketVersioningRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.GetBucketVersioningRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getDataAccessOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetDataAccess",
    method: "GET",
    path: "/v20180820/accessgrantsinstance/dataaccess",
    requestChecksum: {},
    requestFields: {
      query: Schemas.GetDataAccessRequest.mapFields(
        FxStruct.pick([
          "Target",
          "Permission",
          "TargetType",
          "DurationSeconds",
          "Privilege",
          "AuditContext",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          Target: "target",
          Permission: "permission",
          TargetType: "targetType",
          DurationSeconds: "durationSeconds",
          Privilege: "privilege",
          AuditContext: "auditContext",
        }),
      ),
      headers: Schemas.GetDataAccessRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getJobTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetJobTagging",
    method: "GET",
    path: "/v20180820/jobs/:JobId/tagging",
    requestFields: {
      params: Schemas.GetJobTaggingRequest.mapFields(FxStruct.pick(["JobId"])),
      headers: Schemas.GetJobTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPoint",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Name",
    requestChecksum: {},
    requestFields: {
      params: Schemas.GetMultiRegionAccessPointRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetMultiRegionAccessPointRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPointPolicy",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Name/policy",
    requestChecksum: {},
    requestFields: {
      params: Schemas.GetMultiRegionAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetMultiRegionAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointPolicyStatusOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPointPolicyStatus",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Name/policystatus",
    requestChecksum: {},
    requestFields: {
      params: Schemas.GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getMultiRegionAccessPointRoutesOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetMultiRegionAccessPointRoutes",
    greedyLabelIndex: 3,
    method: "GET",
    path: "/v20180820/mrap/instances/:Mrap/routes",
    requestChecksum: {},
    requestFields: {
      params: Schemas.GetMultiRegionAccessPointRoutesRequest.mapFields(
        FxStruct.pick(["Mrap"]),
      ),
      headers: Schemas.GetMultiRegionAccessPointRoutesRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getPublicAccessBlockOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetPublicAccessBlock",
    method: "GET",
    path: "/v20180820/configuration/publicAccessBlock",
    requestFields: {
      headers: Schemas.GetPublicAccessBlockRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
        FxStruct.pick(["PublicAccessBlockConfiguration"]),
      ),
      false,
    ),
    errors: [s3ControlErrorNoSuchPublicAccessBlockConfiguration],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getStorageLensConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetStorageLensConfiguration",
    method: "GET",
    path: "/v20180820/storagelens/:ConfigId",
    requestFields: {
      params: Schemas.GetStorageLensConfigurationRequest.mapFields(
        FxStruct.pick(["ConfigId"]),
      ),
      headers: Schemas.GetStorageLensConfigurationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
        FxStruct.pick(["StorageLensConfiguration"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getStorageLensConfigurationTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetStorageLensConfigurationTagging",
    method: "GET",
    path: "/v20180820/storagelens/:ConfigId/tagging",
    requestFields: {
      params: Schemas.GetStorageLensConfigurationTaggingRequest.mapFields(
        FxStruct.pick(["ConfigId"]),
      ),
      headers: Schemas.GetStorageLensConfigurationTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "GetStorageLensGroup",
    method: "GET",
    path: "/v20180820/storagelensgroup/:Name",
    requestFields: {
      params: Schemas.GetStorageLensGroupRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.GetStorageLensGroupRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
        FxStruct.pick(["StorageLensGroup"]),
      ),
      false,
    ),
    errors: [],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessGrantsOperation = () =>
  ({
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
        FxStruct.pick([
          "GrantScope",
          "GranteeType",
          "ApplicationArn",
          "NextToken",
          "MaxResults",
          "Permission",
          "GranteeIdentifier",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessGrantsInstancesOperation = () =>
  ({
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
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: Schemas.ListAccessGrantsInstancesRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessGrantsLocationsOperation = () =>
  ({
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
        FxStruct.pick(["NextToken", "MaxResults", "LocationScope"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          LocationScope: "locationscope",
        }),
      ),
      headers: Schemas.ListAccessGrantsLocationsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessPointsOperation = () =>
  ({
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
        FxStruct.pick([
          "NextToken",
          "Bucket",
          "MaxResults",
          "DataSourceType",
          "DataSourceId",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          Bucket: "bucket",
          MaxResults: "maxResults",
          DataSourceType: "dataSourceType",
          DataSourceId: "dataSourceId",
        }),
      ),
      headers: Schemas.ListAccessPointsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessPointsForDirectoryBucketsOperation = () =>
  ({
    name: "ListAccessPointsForDirectoryBuckets",
    method: "GET",
    path: "/v20180820/accesspointfordirectory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: Schemas.ListAccessPointsForDirectoryBucketsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults", "DirectoryBucket"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          DirectoryBucket: "directoryBucket",
        }),
      ),
      headers: Schemas.ListAccessPointsForDirectoryBucketsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listAccessPointsForObjectLambdaOperation = () =>
  ({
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
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: Schemas.ListAccessPointsForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listCallerAccessGrantsOperation = () =>
  ({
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
        FxStruct.pick([
          "GrantScope",
          "NextToken",
          "MaxResults",
          "AllowedByApplication",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          GrantScope: "grantscope",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          AllowedByApplication: "allowedByApplication",
        }),
      ),
      headers: Schemas.ListCallerAccessGrantsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listJobsOperation = () =>
  ({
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
        FxStruct.pick(["NextToken", "JobStatuses", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          JobStatuses: "jobStatuses",
          MaxResults: "maxResults",
        }),
      ),
      headers: Schemas.ListJobsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
      s3ControlErrorInternalServiceException,
      s3ControlErrorInvalidNextTokenException,
      s3ControlErrorInvalidRequestException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listMultiRegionAccessPointsOperation = () =>
  ({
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
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: Schemas.ListMultiRegionAccessPointsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listRegionalBucketsOperation = () =>
  ({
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
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      headers: Schemas.ListRegionalBucketsRequest.mapFields(
        FxStruct.pick(["OutpostId", "AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listStorageLensConfigurationsOperation = () =>
  ({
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
        FxStruct.pick(["NextToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
        }),
      ),
      headers: Schemas.ListStorageLensConfigurationsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listStorageLensGroupsOperation = () =>
  ({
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
        FxStruct.pick(["NextToken"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
        }),
      ),
      headers: Schemas.ListStorageLensGroupsRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "ListTagsForResource",
    greedyLabelIndex: 2,
    method: "GET",
    path: "/v20180820/tags/:ResourceArn",
    requestFields: {
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      headers: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessGrantsInstanceResourcePolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessGrantsInstanceResourcePolicy",
    method: "PUT",
    path: "/v20180820/accessgrantsinstance/resourcepolicy",
    requestChecksum: {},
    requestFields: {
      headers: Schemas.PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
          FxStruct.pick(["Policy", "Organization"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointConfigurationForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessPointConfigurationForObjectLambda",
    method: "PUT",
    path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
    requestFields: {
      params:
        Schemas.PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
          FxStruct.pick(["Name"]),
        ),
      headers:
        Schemas.PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
          FxStruct.pick(["AccountId"]),
        ).pipe(
          FxSchema.encodeKeys({
            AccountId: "x-amz-account-id",
          }),
        ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
          FxStruct.pick(["Configuration"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessPointPolicy",
    method: "PUT",
    path: "/v20180820/accesspoint/:Name/policy",
    requestFields: {
      params: Schemas.PutAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.PutAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutAccessPointPolicyRequest.mapFields(
          FxStruct.pick(["Policy"]),
        ),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointPolicyForObjectLambdaOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutAccessPointPolicyForObjectLambda",
    method: "PUT",
    path: "/v20180820/accesspointforobjectlambda/:Name/policy",
    requestFields: {
      params: Schemas.PutAccessPointPolicyForObjectLambdaRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.PutAccessPointPolicyForObjectLambdaRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutAccessPointPolicyForObjectLambdaRequest.mapFields(
          FxStruct.pick(["Policy"]),
        ),
        Schemas.PutAccessPointPolicyForObjectLambdaRequest.xmlFields([
          "Policy",
        ]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putAccessPointScopeOperation = () =>
  ({
    name: "PutAccessPointScope",
    method: "PUT",
    path: "/v20180820/accesspoint/:Name/scope",
    requestFields: {
      params: Schemas.PutAccessPointScopeRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.PutAccessPointScopeRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutAccessPointScopeRequest.mapFields(FxStruct.pick(["Scope"])),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketLifecycleConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketLifecycleConfiguration",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
    requestChecksum: {},
    requestFields: {
      params: Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutBucketLifecycleConfigurationRequest.mapFields(
          FxStruct.pick(["LifecycleConfiguration"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketPolicy",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/policy",
    requestChecksum: {},
    requestFields: {
      params: Schemas.PutBucketPolicyRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.PutBucketPolicyRequest.mapFields(
        FxStruct.pick(["ConfirmRemoveSelfBucketAccess", "AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          ConfirmRemoveSelfBucketAccess:
            "x-amz-confirm-remove-self-bucket-access",
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutBucketPolicyRequest.mapFields(FxStruct.pick(["Policy"])),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketReplicationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketReplication",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/replication",
    requestChecksum: {},
    requestFields: {
      params: Schemas.PutBucketReplicationRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.PutBucketReplicationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutBucketReplicationRequest.mapFields(
          FxStruct.pick(["ReplicationConfiguration"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketTagging",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/tagging",
    requestChecksum: {},
    requestFields: {
      params: Schemas.PutBucketTaggingRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.PutBucketTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutBucketTaggingRequest.mapFields(FxStruct.pick(["Tagging"])),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putBucketVersioningOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutBucketVersioning",
    method: "PUT",
    path: "/v20180820/bucket/:Bucket/versioning",
    requestChecksum: {},
    requestFields: {
      params: Schemas.PutBucketVersioningRequest.mapFields(
        FxStruct.pick(["Bucket"]),
      ),
      headers: Schemas.PutBucketVersioningRequest.mapFields(
        FxStruct.pick(["AccountId", "MFA"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
          MFA: "x-amz-mfa",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutBucketVersioningRequest.mapFields(
          FxStruct.pick(["VersioningConfiguration"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putJobTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutJobTagging",
    method: "PUT",
    path: "/v20180820/jobs/:JobId/tagging",
    requestFields: {
      params: Schemas.PutJobTaggingRequest.mapFields(FxStruct.pick(["JobId"])),
      headers: Schemas.PutJobTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutJobTaggingRequest.mapFields(FxStruct.pick(["Tags"])),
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
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
      s3ControlErrorTooManyTagsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putMultiRegionAccessPointPolicyOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutMultiRegionAccessPointPolicy",
    method: "POST",
    path: "/v20180820/async-requests/mrap/put-policy",
    requestChecksum: {},
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      headers: Schemas.PutMultiRegionAccessPointPolicyRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutMultiRegionAccessPointPolicyRequest.mapFields(
          FxStruct.pick(["Details", "ClientToken"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putPublicAccessBlockOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutPublicAccessBlock",
    method: "PUT",
    path: "/v20180820/configuration/publicAccessBlock",
    requestFields: {
      headers: Schemas.PutPublicAccessBlockRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutPublicAccessBlockRequest.mapFields(
          FxStruct.pick(["PublicAccessBlockConfiguration"]),
        ),
        Schemas.PutPublicAccessBlockRequest.fields
          .PublicAccessBlockConfiguration,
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putStorageLensConfigurationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutStorageLensConfiguration",
    method: "PUT",
    path: "/v20180820/storagelens/:ConfigId",
    requestFields: {
      params: Schemas.PutStorageLensConfigurationRequest.mapFields(
        FxStruct.pick(["ConfigId"]),
      ),
      headers: Schemas.PutStorageLensConfigurationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutStorageLensConfigurationRequest.mapFields(
          FxStruct.pick(["StorageLensConfiguration", "Tags"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const putStorageLensConfigurationTaggingOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "PutStorageLensConfigurationTagging",
    method: "PUT",
    path: "/v20180820/storagelens/:ConfigId/tagging",
    requestFields: {
      params: Schemas.PutStorageLensConfigurationTaggingRequest.mapFields(
        FxStruct.pick(["ConfigId"]),
      ),
      headers: Schemas.PutStorageLensConfigurationTaggingRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.PutStorageLensConfigurationTaggingRequest.mapFields(
          FxStruct.pick(["Tags"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const submitMultiRegionAccessPointRoutesOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "SubmitMultiRegionAccessPointRoutes",
    greedyLabelIndex: 3,
    method: "PATCH",
    path: "/v20180820/mrap/instances/:Mrap/routes",
    requestChecksum: {},
    requestFields: {
      params: Schemas.SubmitMultiRegionAccessPointRoutesRequest.mapFields(
        FxStruct.pick(["Mrap"]),
      ),
      headers: Schemas.SubmitMultiRegionAccessPointRoutesRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.SubmitMultiRegionAccessPointRoutesRequest.mapFields(
          FxStruct.pick(["RouteUpdates"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "TagResource",
    greedyLabelIndex: 2,
    method: "POST",
    path: "/v20180820/tags/:ResourceArn",
    requestFields: {
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      headers: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.TagResourceRequest.mapFields(FxStruct.pick(["Tags"])),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UntagResource",
    greedyLabelIndex: 2,
    method: "DELETE",
    path: "/v20180820/tags/:ResourceArn",
    requestFields: {
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["TagKeys"]),
      ).pipe(
        FxSchema.encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
      headers: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateAccessGrantsLocationOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateAccessGrantsLocation",
    method: "PUT",
    path: "/v20180820/accessgrantsinstance/location/:AccessGrantsLocationId",
    requestChecksum: {},
    requestFields: {
      params: Schemas.UpdateAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccessGrantsLocationId"]),
      ),
      headers: Schemas.UpdateAccessGrantsLocationRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateAccessGrantsLocationRequest.mapFields(
          FxStruct.pick(["IAMRoleArn"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateJobPriorityOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateJobPriority",
    method: "POST",
    path: "/v20180820/jobs/:JobId/priority",
    requestFields: {
      params: Schemas.UpdateJobPriorityRequest.mapFields(
        FxStruct.pick(["JobId"]),
      ),
      query: Schemas.UpdateJobPriorityRequest.mapFields(
        FxStruct.pick(["Priority"]),
      ).pipe(
        FxSchema.encodeKeys({
          Priority: "priority",
        }),
      ),
      headers: Schemas.UpdateJobPriorityRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
      s3ControlErrorBadRequestException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateJobStatusOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateJobStatus",
    method: "POST",
    path: "/v20180820/jobs/:JobId/status",
    requestFields: {
      params: Schemas.UpdateJobStatusRequest.mapFields(
        FxStruct.pick(["JobId"]),
      ),
      query: Schemas.UpdateJobStatusRequest.mapFields(
        FxStruct.pick(["StatusUpdateReason", "RequestedJobStatus"]),
      ).pipe(
        FxSchema.encodeKeys({
          StatusUpdateReason: "statusUpdateReason",
          RequestedJobStatus: "requestedJobStatus",
        }),
      ),
      headers: Schemas.UpdateJobStatusRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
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
      s3ControlErrorBadRequestException,
      s3ControlErrorInternalServiceException,
      s3ControlErrorJobStatusException,
      s3ControlErrorNotFoundException,
      s3ControlErrorTooManyRequestsException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateStorageLensGroupOperation = () =>
  ({
    hostPrefix: "{AccountId}.",
    name: "UpdateStorageLensGroup",
    method: "PUT",
    path: "/v20180820/storagelensgroup/:Name",
    requestFields: {
      params: Schemas.UpdateStorageLensGroupRequest.mapFields(
        FxStruct.pick(["Name"]),
      ),
      headers: Schemas.UpdateStorageLensGroupRequest.mapFields(
        FxStruct.pick(["AccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          AccountId: "x-amz-account-id",
        }),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateStorageLensGroupRequest.mapFields(
          FxStruct.pick(["StorageLensGroup"]),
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

/** Associate your S3 Access Grants instance with an Amazon Web Services IAM Identity Center instance. Use this action if you want to create access grants for users or groups from your corporate identity directory. First, you must add your corporate identity directory to Amazon Web Services IAM Identity Center. Then, you can associate this IAM Identity Center instance with your S3 Access Grants instance. Success means AWS accepted the request. */
export const makeAssociateAccessGrantsIdentityCenter = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      associateAccessGrantsIdentityCenterOperation(),
    ),
  );

/** Creates an access grant that gives a grantee access to your S3 data. The grantee can be an IAM user or role or a directory user, or group. Before you can create a grant, you must have an S3 Access Grants instance in the same Region as the S3 data. You can create an S3 Access Grants instance using the CreateAccessGrantsInstance. You must also have registered at least one S3 data location in your S3 Access Grants instance using CreateAccessGrantsLocation. */
export const makeCreateAccessGrant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(createAccessGrantOperation()),
  );

/** Creates an S3 Access Grants instance, which serves as a logical grouping for access grants. You can create one S3 Access Grants instance per Region per account. */
export const makeCreateAccessGrantsInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createAccessGrantsInstanceOperation(),
    ),
  );

/** The S3 data location that you would like to register in your S3 Access Grants instance. Your S3 data must be in the same Region as your S3 Access Grants instance. The location can be one of the following: */
export const makeCreateAccessGrantsLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createAccessGrantsLocationOperation(),
    ),
  );

/** Creates an access point and associates it to a specified bucket. For more information, see Managing access to shared datasets with access points or Managing access to shared datasets in directory buckets with access points in the Amazon S3 User Guide. */
export const makeCreateAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(createAccessPointOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeCreateAccessPointForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createAccessPointForObjectLambdaOperation(),
    ),
  );

/** This action creates an Amazon S3 on Outposts bucket. To create an S3 bucket, see Create Bucket in the Amazon S3 API Reference. */
export const makeCreateBucket = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute2)(createBucketOperation()),
  );

/** This operation creates an S3 Batch Operations job. */
export const makeCreateJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(createJobOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeCreateMultiRegionAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createMultiRegionAccessPointOperation(),
    ),
  );

/** Creates a new S3 Storage Lens group and associates it with the specified Amazon Web Services account ID. An S3 Storage Lens group is a custom grouping of objects based on prefix, suffix, object tags, object size, object age, or a combination of these filters. For each Storage Lens group that you’ve created, you can also optionally add Amazon Web Services resource tags. For more information about S3 Storage Lens groups, see Working with S3 Storage Lens groups. Success means AWS accepted the request. */
export const makeCreateStorageLensGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      createStorageLensGroupOperation(),
    ),
  );

/** Deletes the access grant from the S3 Access Grants instance. You cannot undo an access grant deletion and the grantee will no longer have access to the S3 data. Success means AWS accepted the request. */
export const makeDeleteAccessGrant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteAccessGrantOperation()),
  );

/** Deletes your S3 Access Grants instance. You must first delete the access grants and locations before S3 Access Grants can delete the instance. See DeleteAccessGrant and DeleteAccessGrantsLocation. If you have associated an IAM Identity Center instance with your S3 Access Grants instance, you must first dissassociate the Identity Center instance from the S3 Access Grants instance before you can delete the S3 Access Grants instance. See AssociateAccessGrantsIdentityCenter and DissociateAccessGrantsIdentityCenter. Success means AWS accepted the request. */
export const makeDeleteAccessGrantsInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessGrantsInstanceOperation(),
    ),
  );

/** Deletes the resource policy of the S3 Access Grants instance. The resource policy is used to manage cross-account access to your S3 Access Grants instance. By deleting the resource policy, you delete any cross-account permissions to your S3 Access Grants instance. Success means AWS accepted the request. */
export const makeDeleteAccessGrantsInstanceResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessGrantsInstanceResourcePolicyOperation(),
    ),
  );

/** Deregisters a location from your S3 Access Grants instance. You can only delete a location registration from an S3 Access Grants instance if there are no grants associated with this location. See Delete a grant for information on how to delete grants. You need to have at least one registered location in your S3 Access Grants instance in order to create access grants. Success means AWS accepted the request. */
export const makeDeleteAccessGrantsLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessGrantsLocationOperation(),
    ),
  );

/** Deletes the specified access point. Success means AWS accepted the request. */
export const makeDeleteAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteAccessPointOperation()),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeleteAccessPointForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessPointForObjectLambdaOperation(),
    ),
  );

/** Deletes the access point policy for the specified access point. Success means AWS accepted the request. */
export const makeDeleteAccessPointPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessPointPolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeleteAccessPointPolicyForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteAccessPointPolicyForObjectLambdaOperation(),
    ),
  );

/** Deletes an existing access point scope for a directory bucket. Success means AWS accepted the request. */
export const makeDeleteAccessPointScope = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(
      deleteAccessPointScopeOperation(),
    ),
  );

/** This action deletes an Amazon S3 on Outposts bucket. To delete an S3 bucket, see DeleteBucket in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucket = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteBucketOperation()),
  );

/** This action deletes an Amazon S3 on Outposts bucket's lifecycle configuration. To delete an S3 bucket's lifecycle configuration, see DeleteBucketLifecycle in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketLifecycleConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteBucketLifecycleConfigurationOperation(),
    ),
  );

/** This action deletes an Amazon S3 on Outposts bucket policy. To delete an S3 bucket policy, see DeleteBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteBucketPolicyOperation()),
  );

/** This operation deletes an Amazon S3 on Outposts bucket's replication configuration. To delete an S3 bucket's replication configuration, see DeleteBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteBucketReplicationOperation(),
    ),
  );

/** This action deletes an Amazon S3 on Outposts bucket's tags. To delete an S3 bucket tags, see DeleteBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makeDeleteBucketTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteBucketTaggingOperation()),
  );

/** Removes the entire tag set from the specified S3 Batch Operations job. */
export const makeDeleteJobTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(deleteJobTaggingOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeDeleteMultiRegionAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteMultiRegionAccessPointOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeletePublicAccessBlock = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deletePublicAccessBlockOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makeDeleteStorageLensConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteStorageLensConfigurationOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeDeleteStorageLensConfigurationTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteStorageLensConfigurationTaggingOperation(),
    ),
  );

/** Deletes an existing S3 Storage Lens group. Success means AWS accepted the request. */
export const makeDeleteStorageLensGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      deleteStorageLensGroupOperation(),
    ),
  );

/** Retrieves the configuration parameters and status for a Batch Operations job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
export const makeDescribeJob = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(describeJobOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeDescribeMultiRegionAccessPointOperation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      describeMultiRegionAccessPointOperationOperation(),
    ),
  );

/** Dissociates the Amazon Web Services IAM Identity Center instance from the S3 Access Grants instance. Success means AWS accepted the request. */
export const makeDissociateAccessGrantsIdentityCenter = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      dissociateAccessGrantsIdentityCenterOperation(),
    ),
  );

/** Get the details of an access grant from your S3 Access Grants instance. */
export const makeGetAccessGrant = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getAccessGrantOperation()),
  );

/** Retrieves the S3 Access Grants instance for a Region in your account. */
export const makeGetAccessGrantsInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsInstanceOperation(),
    ),
  );

/** Retrieve the S3 Access Grants instance that contains a particular prefix. */
export const makeGetAccessGrantsInstanceForPrefix = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsInstanceForPrefixOperation(),
    ),
  );

/** Returns the resource policy of the S3 Access Grants instance. */
export const makeGetAccessGrantsInstanceResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsInstanceResourcePolicyOperation(),
    ),
  );

/** Retrieves the details of a particular location registered in your S3 Access Grants instance. */
export const makeGetAccessGrantsLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessGrantsLocationOperation(),
    ),
  );

/** Returns configuration information about the specified access point. */
export const makeGetAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getAccessPointOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointConfigurationForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointConfigurationForObjectLambdaOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointForObjectLambdaOperation(),
    ),
  );

/** Returns the access point policy associated with the specified access point. */
export const makeGetAccessPointPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getAccessPointPolicyOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointPolicyForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointPolicyForObjectLambdaOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointPolicyStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointPolicyStatusOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetAccessPointPolicyStatusForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getAccessPointPolicyStatusForObjectLambdaOperation(),
    ),
  );

/** Returns the access point scope for a directory bucket. */
export const makeGetAccessPointScope = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(getAccessPointScopeOperation()),
  );

/** Gets an Amazon S3 on Outposts bucket. For more information, see Using Amazon S3 on Outposts in the Amazon S3 User Guide. */
export const makeGetBucket = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketOperation()),
  );

/** This action gets an Amazon S3 on Outposts bucket's lifecycle configuration. To get an S3 bucket's lifecycle configuration, see GetBucketLifecycleConfiguration in the Amazon S3 API Reference. */
export const makeGetBucketLifecycleConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getBucketLifecycleConfigurationOperation(),
    ),
  );

/** This action gets a bucket policy for an Amazon S3 on Outposts bucket. To get a policy for an S3 bucket, see GetBucketPolicy in the Amazon S3 API Reference. */
export const makeGetBucketPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketPolicyOperation()),
  );

/** This operation gets an Amazon S3 on Outposts bucket's replication configuration. To get an S3 bucket's replication configuration, see GetBucketReplication in the Amazon S3 API Reference. */
export const makeGetBucketReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketReplicationOperation()),
  );

/** This action gets an Amazon S3 on Outposts bucket's tags. To get an S3 bucket tags, see GetBucketTagging in the Amazon S3 API Reference. */
export const makeGetBucketTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketTaggingOperation()),
  );

/** This operation returns the versioning state for S3 on Outposts buckets only. To return the versioning state for an S3 bucket, see GetBucketVersioning in the Amazon S3 API Reference. */
export const makeGetBucketVersioning = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getBucketVersioningOperation()),
  );

/** Returns a temporary access credential from S3 Access Grants to the grantee or client application. The temporary credential is an Amazon Web Services STS token that grants them access to the S3 data. */
export const makeGetDataAccess = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getDataAccessOperation()),
  );

/** Returns the tags on an S3 Batch Operations job. */
export const makeGetJobTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getJobTaggingOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPointPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointPolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPointPolicyStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointPolicyStatusOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetMultiRegionAccessPointRoutes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getMultiRegionAccessPointRoutesOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetPublicAccessBlock = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getPublicAccessBlockOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makeGetStorageLensConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getStorageLensConfigurationOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeGetStorageLensConfigurationTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      getStorageLensConfigurationTaggingOperation(),
    ),
  );

/** Retrieves the Storage Lens group configuration details. */
export const makeGetStorageLensGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(getStorageLensGroupOperation()),
  );

/** Returns the list of access grants in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
export const makeListAccessGrants = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listAccessGrantsOperation()),
  );

/** Returns a list of S3 Access Grants instances. An S3 Access Grants instance serves as a logical grouping for your individual access grants. You can only have one S3 Access Grants instance per Region per account. This call returns one page. Use listAccessGrantsInstancesPages to read subsequent pages. */
export const makeListAccessGrantsInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listAccessGrantsInstancesOperation(),
    ),
  );

/** Returns a list of the locations registered in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsLocationsPages to read subsequent pages. */
export const makeListAccessGrantsLocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listAccessGrantsLocationsOperation(),
    ),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
export const makeListAccessPoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listAccessPointsOperation()),
  );

/** Returns a list of the access points that are owned by the Amazon Web Services account and that are associated with the specified directory bucket. This call returns one page. Use listAccessPointsForDirectoryBucketsPages to read subsequent pages. */
export const makeListAccessPointsForDirectoryBuckets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(
      listAccessPointsForDirectoryBucketsOperation(),
    ),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsForObjectLambdaPages to read subsequent pages. */
export const makeListAccessPointsForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listAccessPointsForObjectLambdaOperation(),
    ),
  );

/** Use this API to list the access grants that grant the caller access to Amazon S3 data through S3 Access Grants. The caller (grantee) can be an Identity and Access Management (IAM) identity or Amazon Web Services Identity Center corporate directory identity. You must pass the Amazon Web Services account of the S3 data owner (grantor) in the request. You can, optionally, narrow the results by GrantScope, using a fragment of the data's S3 path, and S3 Access Grants will return only the grants with a path that contains the path fragment. You can also pass the AllowedByApplication filter in the request, which returns only the grants authorized for applications, whether the application is the caller's Identity Center application or any other application (ALL). For more information, see List the caller's access grants in the Amazon S3 User Guide. This call returns one page. Use listCallerAccessGrantsPages to read subsequent pages. */
export const makeListCallerAccessGrants = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listCallerAccessGrantsOperation(),
    ),
  );

/** Lists current S3 Batch Operations jobs as well as the jobs that have ended within the last 90 days for the Amazon Web Services account making the request. For more information, see S3 Batch Operations in the Amazon S3 User Guide. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listJobsOperation()),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listMultiRegionAccessPointsPages to read subsequent pages. */
export const makeListMultiRegionAccessPoints = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listMultiRegionAccessPointsOperation(),
    ),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listRegionalBucketsPages to read subsequent pages. */
export const makeListRegionalBuckets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listRegionalBucketsOperation()),
  );

/** This operation is not supported by directory buckets. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
export const makeListStorageLensConfigurations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      listStorageLensConfigurationsOperation(),
    ),
  );

/** Lists all the Storage Lens groups in the specified home Region. This call returns one page. Use listStorageLensGroupsPages to read subsequent pages. */
export const makeListStorageLensGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listStorageLensGroupsOperation()),
  );

/** This operation allows you to list all of the tags for a specified resource. Each tag is a label consisting of a key and value. Tags can help you organize, track costs for, and control access to resources. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(listTagsForResourceOperation()),
  );

/** Updates the resource policy of the S3 Access Grants instance. */
export const makePutAccessGrantsInstanceResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putAccessGrantsInstanceResourcePolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutAccessPointConfigurationForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putAccessPointConfigurationForObjectLambdaOperation(),
    ),
  );

/** Associates an access policy with the specified access point. Each access point can have only one policy, so a request made to this API replaces any existing policy associated with the specified access point. Success means AWS accepted the request. */
export const makePutAccessPointPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putAccessPointPolicyOperation()),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutAccessPointPolicyForObjectLambda = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putAccessPointPolicyForObjectLambdaOperation(),
    ),
  );

/** Creates or replaces the access point scope for a directory bucket. You can use the access point scope to restrict access to specific prefixes, API operations, or a combination of both. Success means AWS accepted the request. */
export const makePutAccessPointScope = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute3)(putAccessPointScopeOperation()),
  );

/** This action puts a lifecycle configuration to an Amazon S3 on Outposts bucket. To put a lifecycle configuration to an S3 bucket, see PutBucketLifecycleConfiguration in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketLifecycleConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putBucketLifecycleConfigurationOperation(),
    ),
  );

/** This action puts a bucket policy to an Amazon S3 on Outposts bucket. To put a policy on an S3 bucket, see PutBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketPolicyOperation()),
  );

/** This action creates an Amazon S3 on Outposts bucket's replication configuration. To create an S3 bucket's replication configuration, see PutBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketReplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketReplicationOperation()),
  );

/** This action puts tags on an Amazon S3 on Outposts bucket. To put tags on an S3 bucket, see PutBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketTaggingOperation()),
  );

/** This operation sets the versioning state for S3 on Outposts buckets only. To set the versioning state for an S3 bucket, see PutBucketVersioning in the Amazon S3 API Reference. Success means AWS accepted the request. */
export const makePutBucketVersioning = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putBucketVersioningOperation()),
  );

/** Sets the supplied tag-set on an S3 Batch Operations job. */
export const makePutJobTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putJobTaggingOperation()),
  );

/** This operation is not supported by directory buckets. */
export const makePutMultiRegionAccessPointPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putMultiRegionAccessPointPolicyOperation(),
    ),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutPublicAccessBlock = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(putPublicAccessBlockOperation()),
  );

/** This operation is not supported by directory buckets. Success means AWS accepted the request. */
export const makePutStorageLensConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putStorageLensConfigurationOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makePutStorageLensConfigurationTagging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      putStorageLensConfigurationTaggingOperation(),
    ),
  );

/** This operation is not supported by directory buckets. */
export const makeSubmitMultiRegionAccessPointRoutes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      submitMultiRegionAccessPointRoutesOperation(),
    ),
  );

/** Creates a new user-defined tag or updates an existing tag. Each tag is a label consisting of a key and value that is applied to your resource. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 Amazon Web Services resource tags for each S3 resource. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(tagResourceOperation()),
  );

/** This operation removes the specified user-defined tags from an S3 resource. You can pass one or more tag keys. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(untagResourceOperation()),
  );

/** Updates the IAM role of a registered location in your S3 Access Grants instance. */
export const makeUpdateAccessGrantsLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      updateAccessGrantsLocationOperation(),
    ),
  );

/** Updates an existing S3 Batch Operations job's priority. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
export const makeUpdateJobPriority = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(updateJobPriorityOperation()),
  );

/** Updates the status for the specified job. Use this operation to confirm that you want to run a job or to cancel an existing job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
export const makeUpdateJobStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(updateJobStatusOperation()),
  );

/** Updates the existing Storage Lens group. Success means AWS accepted the request. */
export const makeUpdateStorageLensGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(s3ControlServiceRoute1)(
      updateStorageLensGroupOperation(),
    ),
  );

/** The makeS3ControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeS3ControlClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(s3ControlService);
    const bindOperationPages = aws.bindOperationPages(s3ControlService);
    const listAccessGrantsOperationDefinition = listAccessGrantsOperation();
    const listAccessGrantsInstancesOperationDefinition =
      listAccessGrantsInstancesOperation();
    const listAccessGrantsLocationsOperationDefinition =
      listAccessGrantsLocationsOperation();
    const listAccessPointsOperationDefinition = listAccessPointsOperation();
    const listAccessPointsForDirectoryBucketsOperationDefinition =
      listAccessPointsForDirectoryBucketsOperation();
    const listAccessPointsForObjectLambdaOperationDefinition =
      listAccessPointsForObjectLambdaOperation();
    const listCallerAccessGrantsOperationDefinition =
      listCallerAccessGrantsOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listMultiRegionAccessPointsOperationDefinition =
      listMultiRegionAccessPointsOperation();
    const listRegionalBucketsOperationDefinition =
      listRegionalBucketsOperation();
    const listStorageLensConfigurationsOperationDefinition =
      listStorageLensConfigurationsOperation();
    const listStorageLensGroupsOperationDefinition =
      listStorageLensGroupsOperation();
    return {
      /** Associate your S3 Access Grants instance with an Amazon Web Services IAM Identity Center instance. Use this action if you want to create access grants for users or groups from your corporate identity directory. First, you must add your corporate identity directory to Amazon Web Services IAM Identity Center. Then, you can associate this IAM Identity Center instance with your S3 Access Grants instance. Success means AWS accepted the request. */
      associateAccessGrantsIdentityCenter: bindOperation(
        associateAccessGrantsIdentityCenterOperation(),
      ),
      /** Creates an access grant that gives a grantee access to your S3 data. The grantee can be an IAM user or role or a directory user, or group. Before you can create a grant, you must have an S3 Access Grants instance in the same Region as the S3 data. You can create an S3 Access Grants instance using the CreateAccessGrantsInstance. You must also have registered at least one S3 data location in your S3 Access Grants instance using CreateAccessGrantsLocation. */
      createAccessGrant: bindOperation(createAccessGrantOperation()),
      /** Creates an S3 Access Grants instance, which serves as a logical grouping for access grants. You can create one S3 Access Grants instance per Region per account. */
      createAccessGrantsInstance: bindOperation(
        createAccessGrantsInstanceOperation(),
      ),
      /** The S3 data location that you would like to register in your S3 Access Grants instance. Your S3 data must be in the same Region as your S3 Access Grants instance. The location can be one of the following: */
      createAccessGrantsLocation: bindOperation(
        createAccessGrantsLocationOperation(),
      ),
      /** Creates an access point and associates it to a specified bucket. For more information, see Managing access to shared datasets with access points or Managing access to shared datasets in directory buckets with access points in the Amazon S3 User Guide. */
      createAccessPoint: bindOperation(createAccessPointOperation()),
      /** This operation is not supported by directory buckets. */
      createAccessPointForObjectLambda: bindOperation(
        createAccessPointForObjectLambdaOperation(),
      ),
      /** This action creates an Amazon S3 on Outposts bucket. To create an S3 bucket, see Create Bucket in the Amazon S3 API Reference. */
      createBucket: bindOperation(createBucketOperation()),
      /** This operation creates an S3 Batch Operations job. */
      createJob: bindOperation(createJobOperation()),
      /** This operation is not supported by directory buckets. */
      createMultiRegionAccessPoint: bindOperation(
        createMultiRegionAccessPointOperation(),
      ),
      /** Creates a new S3 Storage Lens group and associates it with the specified Amazon Web Services account ID. An S3 Storage Lens group is a custom grouping of objects based on prefix, suffix, object tags, object size, object age, or a combination of these filters. For each Storage Lens group that you’ve created, you can also optionally add Amazon Web Services resource tags. For more information about S3 Storage Lens groups, see Working with S3 Storage Lens groups. Success means AWS accepted the request. */
      createStorageLensGroup: bindOperation(createStorageLensGroupOperation()),
      /** Deletes the access grant from the S3 Access Grants instance. You cannot undo an access grant deletion and the grantee will no longer have access to the S3 data. Success means AWS accepted the request. */
      deleteAccessGrant: bindOperation(deleteAccessGrantOperation()),
      /** Deletes your S3 Access Grants instance. You must first delete the access grants and locations before S3 Access Grants can delete the instance. See DeleteAccessGrant and DeleteAccessGrantsLocation. If you have associated an IAM Identity Center instance with your S3 Access Grants instance, you must first dissassociate the Identity Center instance from the S3 Access Grants instance before you can delete the S3 Access Grants instance. See AssociateAccessGrantsIdentityCenter and DissociateAccessGrantsIdentityCenter. Success means AWS accepted the request. */
      deleteAccessGrantsInstance: bindOperation(
        deleteAccessGrantsInstanceOperation(),
      ),
      /** Deletes the resource policy of the S3 Access Grants instance. The resource policy is used to manage cross-account access to your S3 Access Grants instance. By deleting the resource policy, you delete any cross-account permissions to your S3 Access Grants instance. Success means AWS accepted the request. */
      deleteAccessGrantsInstanceResourcePolicy: bindOperation(
        deleteAccessGrantsInstanceResourcePolicyOperation(),
      ),
      /** Deregisters a location from your S3 Access Grants instance. You can only delete a location registration from an S3 Access Grants instance if there are no grants associated with this location. See Delete a grant for information on how to delete grants. You need to have at least one registered location in your S3 Access Grants instance in order to create access grants. Success means AWS accepted the request. */
      deleteAccessGrantsLocation: bindOperation(
        deleteAccessGrantsLocationOperation(),
      ),
      /** Deletes the specified access point. Success means AWS accepted the request. */
      deleteAccessPoint: bindOperation(deleteAccessPointOperation()),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      deleteAccessPointForObjectLambda: bindOperation(
        deleteAccessPointForObjectLambdaOperation(),
      ),
      /** Deletes the access point policy for the specified access point. Success means AWS accepted the request. */
      deleteAccessPointPolicy: bindOperation(
        deleteAccessPointPolicyOperation(),
      ),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      deleteAccessPointPolicyForObjectLambda: bindOperation(
        deleteAccessPointPolicyForObjectLambdaOperation(),
      ),
      /** Deletes an existing access point scope for a directory bucket. Success means AWS accepted the request. */
      deleteAccessPointScope: bindOperation(deleteAccessPointScopeOperation()),
      /** This action deletes an Amazon S3 on Outposts bucket. To delete an S3 bucket, see DeleteBucket in the Amazon S3 API Reference. Success means AWS accepted the request. */
      deleteBucket: bindOperation(deleteBucketOperation()),
      /** This action deletes an Amazon S3 on Outposts bucket's lifecycle configuration. To delete an S3 bucket's lifecycle configuration, see DeleteBucketLifecycle in the Amazon S3 API Reference. Success means AWS accepted the request. */
      deleteBucketLifecycleConfiguration: bindOperation(
        deleteBucketLifecycleConfigurationOperation(),
      ),
      /** This action deletes an Amazon S3 on Outposts bucket policy. To delete an S3 bucket policy, see DeleteBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
      deleteBucketPolicy: bindOperation(deleteBucketPolicyOperation()),
      /** This operation deletes an Amazon S3 on Outposts bucket's replication configuration. To delete an S3 bucket's replication configuration, see DeleteBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
      deleteBucketReplication: bindOperation(
        deleteBucketReplicationOperation(),
      ),
      /** This action deletes an Amazon S3 on Outposts bucket's tags. To delete an S3 bucket tags, see DeleteBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
      deleteBucketTagging: bindOperation(deleteBucketTaggingOperation()),
      /** Removes the entire tag set from the specified S3 Batch Operations job. */
      deleteJobTagging: bindOperation(deleteJobTaggingOperation()),
      /** This operation is not supported by directory buckets. */
      deleteMultiRegionAccessPoint: bindOperation(
        deleteMultiRegionAccessPointOperation(),
      ),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      deletePublicAccessBlock: bindOperation(
        deletePublicAccessBlockOperation(),
      ),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      deleteStorageLensConfiguration: bindOperation(
        deleteStorageLensConfigurationOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      deleteStorageLensConfigurationTagging: bindOperation(
        deleteStorageLensConfigurationTaggingOperation(),
      ),
      /** Deletes an existing S3 Storage Lens group. Success means AWS accepted the request. */
      deleteStorageLensGroup: bindOperation(deleteStorageLensGroupOperation()),
      /** Retrieves the configuration parameters and status for a Batch Operations job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
      describeJob: bindOperation(describeJobOperation()),
      /** This operation is not supported by directory buckets. */
      describeMultiRegionAccessPointOperation: bindOperation(
        describeMultiRegionAccessPointOperationOperation(),
      ),
      /** Dissociates the Amazon Web Services IAM Identity Center instance from the S3 Access Grants instance. Success means AWS accepted the request. */
      dissociateAccessGrantsIdentityCenter: bindOperation(
        dissociateAccessGrantsIdentityCenterOperation(),
      ),
      /** Get the details of an access grant from your S3 Access Grants instance. */
      getAccessGrant: bindOperation(getAccessGrantOperation()),
      /** Retrieves the S3 Access Grants instance for a Region in your account. */
      getAccessGrantsInstance: bindOperation(
        getAccessGrantsInstanceOperation(),
      ),
      /** Retrieve the S3 Access Grants instance that contains a particular prefix. */
      getAccessGrantsInstanceForPrefix: bindOperation(
        getAccessGrantsInstanceForPrefixOperation(),
      ),
      /** Returns the resource policy of the S3 Access Grants instance. */
      getAccessGrantsInstanceResourcePolicy: bindOperation(
        getAccessGrantsInstanceResourcePolicyOperation(),
      ),
      /** Retrieves the details of a particular location registered in your S3 Access Grants instance. */
      getAccessGrantsLocation: bindOperation(
        getAccessGrantsLocationOperation(),
      ),
      /** Returns configuration information about the specified access point. */
      getAccessPoint: bindOperation(getAccessPointOperation()),
      /** This operation is not supported by directory buckets. */
      getAccessPointConfigurationForObjectLambda: bindOperation(
        getAccessPointConfigurationForObjectLambdaOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getAccessPointForObjectLambda: bindOperation(
        getAccessPointForObjectLambdaOperation(),
      ),
      /** Returns the access point policy associated with the specified access point. */
      getAccessPointPolicy: bindOperation(getAccessPointPolicyOperation()),
      /** This operation is not supported by directory buckets. */
      getAccessPointPolicyForObjectLambda: bindOperation(
        getAccessPointPolicyForObjectLambdaOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getAccessPointPolicyStatus: bindOperation(
        getAccessPointPolicyStatusOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getAccessPointPolicyStatusForObjectLambda: bindOperation(
        getAccessPointPolicyStatusForObjectLambdaOperation(),
      ),
      /** Returns the access point scope for a directory bucket. */
      getAccessPointScope: bindOperation(getAccessPointScopeOperation()),
      /** Gets an Amazon S3 on Outposts bucket. For more information, see Using Amazon S3 on Outposts in the Amazon S3 User Guide. */
      getBucket: bindOperation(getBucketOperation()),
      /** This action gets an Amazon S3 on Outposts bucket's lifecycle configuration. To get an S3 bucket's lifecycle configuration, see GetBucketLifecycleConfiguration in the Amazon S3 API Reference. */
      getBucketLifecycleConfiguration: bindOperation(
        getBucketLifecycleConfigurationOperation(),
      ),
      /** This action gets a bucket policy for an Amazon S3 on Outposts bucket. To get a policy for an S3 bucket, see GetBucketPolicy in the Amazon S3 API Reference. */
      getBucketPolicy: bindOperation(getBucketPolicyOperation()),
      /** This operation gets an Amazon S3 on Outposts bucket's replication configuration. To get an S3 bucket's replication configuration, see GetBucketReplication in the Amazon S3 API Reference. */
      getBucketReplication: bindOperation(getBucketReplicationOperation()),
      /** This action gets an Amazon S3 on Outposts bucket's tags. To get an S3 bucket tags, see GetBucketTagging in the Amazon S3 API Reference. */
      getBucketTagging: bindOperation(getBucketTaggingOperation()),
      /** This operation returns the versioning state for S3 on Outposts buckets only. To return the versioning state for an S3 bucket, see GetBucketVersioning in the Amazon S3 API Reference. */
      getBucketVersioning: bindOperation(getBucketVersioningOperation()),
      /** Returns a temporary access credential from S3 Access Grants to the grantee or client application. The temporary credential is an Amazon Web Services STS token that grants them access to the S3 data. */
      getDataAccess: bindOperation(getDataAccessOperation()),
      /** Returns the tags on an S3 Batch Operations job. */
      getJobTagging: bindOperation(getJobTaggingOperation()),
      /** This operation is not supported by directory buckets. */
      getMultiRegionAccessPoint: bindOperation(
        getMultiRegionAccessPointOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getMultiRegionAccessPointPolicy: bindOperation(
        getMultiRegionAccessPointPolicyOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getMultiRegionAccessPointPolicyStatus: bindOperation(
        getMultiRegionAccessPointPolicyStatusOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getMultiRegionAccessPointRoutes: bindOperation(
        getMultiRegionAccessPointRoutesOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getPublicAccessBlock: bindOperation(getPublicAccessBlockOperation()),
      /** This operation is not supported by directory buckets. */
      getStorageLensConfiguration: bindOperation(
        getStorageLensConfigurationOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      getStorageLensConfigurationTagging: bindOperation(
        getStorageLensConfigurationTaggingOperation(),
      ),
      /** Retrieves the Storage Lens group configuration details. */
      getStorageLensGroup: bindOperation(getStorageLensGroupOperation()),
      /** Returns the list of access grants in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsPages to read subsequent pages. */
      listAccessGrants: bindOperation(listAccessGrantsOperationDefinition),
      /** Returns a list of S3 Access Grants instances. An S3 Access Grants instance serves as a logical grouping for your individual access grants. You can only have one S3 Access Grants instance per Region per account. This call returns one page. Use listAccessGrantsInstancesPages to read subsequent pages. */
      listAccessGrantsInstances: bindOperation(
        listAccessGrantsInstancesOperationDefinition,
      ),
      /** Returns a list of the locations registered in your S3 Access Grants instance. This call returns one page. Use listAccessGrantsLocationsPages to read subsequent pages. */
      listAccessGrantsLocations: bindOperation(
        listAccessGrantsLocationsOperationDefinition,
      ),
      /** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsPages to read subsequent pages. */
      listAccessPoints: bindOperation(listAccessPointsOperationDefinition),
      /** Returns a list of the access points that are owned by the Amazon Web Services account and that are associated with the specified directory bucket. This call returns one page. Use listAccessPointsForDirectoryBucketsPages to read subsequent pages. */
      listAccessPointsForDirectoryBuckets: bindOperation(
        listAccessPointsForDirectoryBucketsOperationDefinition,
      ),
      /** This operation is not supported by directory buckets. This call returns one page. Use listAccessPointsForObjectLambdaPages to read subsequent pages. */
      listAccessPointsForObjectLambda: bindOperation(
        listAccessPointsForObjectLambdaOperationDefinition,
      ),
      /** Use this API to list the access grants that grant the caller access to Amazon S3 data through S3 Access Grants. The caller (grantee) can be an Identity and Access Management (IAM) identity or Amazon Web Services Identity Center corporate directory identity. You must pass the Amazon Web Services account of the S3 data owner (grantor) in the request. You can, optionally, narrow the results by GrantScope, using a fragment of the data's S3 path, and S3 Access Grants will return only the grants with a path that contains the path fragment. You can also pass the AllowedByApplication filter in the request, which returns only the grants authorized for applications, whether the application is the caller's Identity Center application or any other application (ALL). For more information, see List the caller's access grants in the Amazon S3 User Guide. This call returns one page. Use listCallerAccessGrantsPages to read subsequent pages. */
      listCallerAccessGrants: bindOperation(
        listCallerAccessGrantsOperationDefinition,
      ),
      /** Lists current S3 Batch Operations jobs as well as the jobs that have ended within the last 90 days for the Amazon Web Services account making the request. For more information, see S3 Batch Operations in the Amazon S3 User Guide. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** This operation is not supported by directory buckets. This call returns one page. Use listMultiRegionAccessPointsPages to read subsequent pages. */
      listMultiRegionAccessPoints: bindOperation(
        listMultiRegionAccessPointsOperationDefinition,
      ),
      /** This operation is not supported by directory buckets. This call returns one page. Use listRegionalBucketsPages to read subsequent pages. */
      listRegionalBuckets: bindOperation(
        listRegionalBucketsOperationDefinition,
      ),
      /** This operation is not supported by directory buckets. This call returns one page. Use listStorageLensConfigurationsPages to read subsequent pages. */
      listStorageLensConfigurations: bindOperation(
        listStorageLensConfigurationsOperationDefinition,
      ),
      /** Lists all the Storage Lens groups in the specified home Region. This call returns one page. Use listStorageLensGroupsPages to read subsequent pages. */
      listStorageLensGroups: bindOperation(
        listStorageLensGroupsOperationDefinition,
      ),
      /** This operation allows you to list all of the tags for a specified resource. Each tag is a label consisting of a key and value. Tags can help you organize, track costs for, and control access to resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Updates the resource policy of the S3 Access Grants instance. */
      putAccessGrantsInstanceResourcePolicy: bindOperation(
        putAccessGrantsInstanceResourcePolicyOperation(),
      ),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      putAccessPointConfigurationForObjectLambda: bindOperation(
        putAccessPointConfigurationForObjectLambdaOperation(),
      ),
      /** Associates an access policy with the specified access point. Each access point can have only one policy, so a request made to this API replaces any existing policy associated with the specified access point. Success means AWS accepted the request. */
      putAccessPointPolicy: bindOperation(putAccessPointPolicyOperation()),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      putAccessPointPolicyForObjectLambda: bindOperation(
        putAccessPointPolicyForObjectLambdaOperation(),
      ),
      /** Creates or replaces the access point scope for a directory bucket. You can use the access point scope to restrict access to specific prefixes, API operations, or a combination of both. Success means AWS accepted the request. */
      putAccessPointScope: bindOperation(putAccessPointScopeOperation()),
      /** This action puts a lifecycle configuration to an Amazon S3 on Outposts bucket. To put a lifecycle configuration to an S3 bucket, see PutBucketLifecycleConfiguration in the Amazon S3 API Reference. Success means AWS accepted the request. */
      putBucketLifecycleConfiguration: bindOperation(
        putBucketLifecycleConfigurationOperation(),
      ),
      /** This action puts a bucket policy to an Amazon S3 on Outposts bucket. To put a policy on an S3 bucket, see PutBucketPolicy in the Amazon S3 API Reference. Success means AWS accepted the request. */
      putBucketPolicy: bindOperation(putBucketPolicyOperation()),
      /** This action creates an Amazon S3 on Outposts bucket's replication configuration. To create an S3 bucket's replication configuration, see PutBucketReplication in the Amazon S3 API Reference. Success means AWS accepted the request. */
      putBucketReplication: bindOperation(putBucketReplicationOperation()),
      /** This action puts tags on an Amazon S3 on Outposts bucket. To put tags on an S3 bucket, see PutBucketTagging in the Amazon S3 API Reference. Success means AWS accepted the request. */
      putBucketTagging: bindOperation(putBucketTaggingOperation()),
      /** This operation sets the versioning state for S3 on Outposts buckets only. To set the versioning state for an S3 bucket, see PutBucketVersioning in the Amazon S3 API Reference. Success means AWS accepted the request. */
      putBucketVersioning: bindOperation(putBucketVersioningOperation()),
      /** Sets the supplied tag-set on an S3 Batch Operations job. */
      putJobTagging: bindOperation(putJobTaggingOperation()),
      /** This operation is not supported by directory buckets. */
      putMultiRegionAccessPointPolicy: bindOperation(
        putMultiRegionAccessPointPolicyOperation(),
      ),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      putPublicAccessBlock: bindOperation(putPublicAccessBlockOperation()),
      /** This operation is not supported by directory buckets. Success means AWS accepted the request. */
      putStorageLensConfiguration: bindOperation(
        putStorageLensConfigurationOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      putStorageLensConfigurationTagging: bindOperation(
        putStorageLensConfigurationTaggingOperation(),
      ),
      /** This operation is not supported by directory buckets. */
      submitMultiRegionAccessPointRoutes: bindOperation(
        submitMultiRegionAccessPointRoutesOperation(),
      ),
      /** Creates a new user-defined tag or updates an existing tag. Each tag is a label consisting of a key and value that is applied to your resource. Tags can help you organize, track costs for, and control access to your resources. You can add up to 50 Amazon Web Services resource tags for each S3 resource. */
      tagResource: bindOperation(tagResourceOperation()),
      /** This operation removes the specified user-defined tags from an S3 resource. You can pass one or more tag keys. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the IAM role of a registered location in your S3 Access Grants instance. */
      updateAccessGrantsLocation: bindOperation(
        updateAccessGrantsLocationOperation(),
      ),
      /** Updates an existing S3 Batch Operations job's priority. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
      updateJobPriority: bindOperation(updateJobPriorityOperation()),
      /** Updates the status for the specified job. Use this operation to confirm that you want to run a job or to cancel an existing job. For more information, see S3 Batch Operations in the Amazon S3 User Guide. */
      updateJobStatus: bindOperation(updateJobStatusOperation()),
      /** Updates the existing Storage Lens group. Success means AWS accepted the request. */
      updateStorageLensGroup: bindOperation(updateStorageLensGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessGrantsPages: bindOperationPages(
        listAccessGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessGrantsInstancesPages: bindOperationPages(
        listAccessGrantsInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessGrantsLocationsPages: bindOperationPages(
        listAccessGrantsLocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPointsPages: bindOperationPages(
        listAccessPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPointsForDirectoryBucketsPages: bindOperationPages(
        listAccessPointsForDirectoryBucketsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPointsForObjectLambdaPages: bindOperationPages(
        listAccessPointsForObjectLambdaOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCallerAccessGrantsPages: bindOperationPages(
        listCallerAccessGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultiRegionAccessPointsPages: bindOperationPages(
        listMultiRegionAccessPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegionalBucketsPages: bindOperationPages(
        listRegionalBucketsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStorageLensConfigurationsPages: bindOperationPages(
        listStorageLensConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStorageLensGroupsPages: bindOperationPages(
        listStorageLensGroupsOperationDefinition,
      ),
    };
  },
);
