import { AwsClient } from "@nomoss/aws";
import { awsRestXmlOutput } from "@nomoss/aws/http-operation";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { XMLBuilder } from "fast-xml-parser";
import {
  AssociateAccessGrantsIdentityCenterRequest,
  BadRequestException,
  BucketAlreadyExists,
  BucketAlreadyOwnedByYou,
  CreateAccessGrantRequest,
  CreateAccessGrantResult,
  CreateAccessGrantsInstanceRequest,
  CreateAccessGrantsInstanceResult,
  CreateAccessGrantsLocationRequest,
  CreateAccessGrantsLocationResult,
  CreateAccessPointForObjectLambdaRequest,
  CreateAccessPointForObjectLambdaResult,
  CreateAccessPointRequest,
  CreateAccessPointResult,
  CreateBucketRequest,
  CreateBucketResult,
  CreateJobRequest,
  CreateJobResult,
  CreateMultiRegionAccessPointRequest,
  CreateMultiRegionAccessPointResult,
  CreateStorageLensGroupRequest,
  DeleteAccessGrantRequest,
  DeleteAccessGrantsInstanceRequest,
  DeleteAccessGrantsInstanceResourcePolicyRequest,
  DeleteAccessGrantsLocationRequest,
  DeleteAccessPointForObjectLambdaRequest,
  DeleteAccessPointPolicyForObjectLambdaRequest,
  DeleteAccessPointPolicyRequest,
  DeleteAccessPointRequest,
  DeleteAccessPointScopeRequest,
  DeleteBucketLifecycleConfigurationRequest,
  DeleteBucketPolicyRequest,
  DeleteBucketReplicationRequest,
  DeleteBucketRequest,
  DeleteBucketTaggingRequest,
  DeleteJobTaggingRequest,
  DeleteMultiRegionAccessPointRequest,
  DeleteMultiRegionAccessPointResult,
  DeletePublicAccessBlockRequest,
  DeleteStorageLensConfigurationRequest,
  DeleteStorageLensConfigurationTaggingRequest,
  DeleteStorageLensGroupRequest,
  DescribeJobRequest,
  DescribeJobResult,
  DescribeMultiRegionAccessPointOperationRequest,
  DescribeMultiRegionAccessPointOperationResult,
  DissociateAccessGrantsIdentityCenterRequest,
  GetAccessGrantRequest,
  GetAccessGrantResult,
  GetAccessGrantsInstanceForPrefixRequest,
  GetAccessGrantsInstanceForPrefixResult,
  GetAccessGrantsInstanceRequest,
  GetAccessGrantsInstanceResourcePolicyRequest,
  GetAccessGrantsInstanceResourcePolicyResult,
  GetAccessGrantsInstanceResult,
  GetAccessGrantsLocationRequest,
  GetAccessGrantsLocationResult,
  GetAccessPointConfigurationForObjectLambdaRequest,
  GetAccessPointConfigurationForObjectLambdaResult,
  GetAccessPointForObjectLambdaRequest,
  GetAccessPointForObjectLambdaResult,
  GetAccessPointPolicyForObjectLambdaRequest,
  GetAccessPointPolicyForObjectLambdaResult,
  GetAccessPointPolicyRequest,
  GetAccessPointPolicyResult,
  GetAccessPointPolicyStatusForObjectLambdaRequest,
  GetAccessPointPolicyStatusForObjectLambdaResult,
  GetAccessPointPolicyStatusRequest,
  GetAccessPointPolicyStatusResult,
  GetAccessPointRequest,
  GetAccessPointResult,
  GetAccessPointScopeRequest,
  GetAccessPointScopeResult,
  GetBucketLifecycleConfigurationRequest,
  GetBucketLifecycleConfigurationResult,
  GetBucketPolicyRequest,
  GetBucketPolicyResult,
  GetBucketReplicationRequest,
  GetBucketReplicationResult,
  GetBucketRequest,
  GetBucketResult,
  GetBucketTaggingRequest,
  GetBucketTaggingResult,
  GetBucketVersioningRequest,
  GetBucketVersioningResult,
  GetDataAccessRequest,
  GetDataAccessResult,
  GetJobTaggingRequest,
  GetJobTaggingResult,
  GetMultiRegionAccessPointPolicyRequest,
  GetMultiRegionAccessPointPolicyResult,
  GetMultiRegionAccessPointPolicyStatusRequest,
  GetMultiRegionAccessPointPolicyStatusResult,
  GetMultiRegionAccessPointRequest,
  GetMultiRegionAccessPointResult,
  GetMultiRegionAccessPointRoutesRequest,
  GetMultiRegionAccessPointRoutesResult,
  GetPublicAccessBlockOutput,
  GetPublicAccessBlockRequest,
  GetStorageLensConfigurationRequest,
  GetStorageLensConfigurationResult,
  GetStorageLensConfigurationTaggingRequest,
  GetStorageLensConfigurationTaggingResult,
  GetStorageLensGroupRequest,
  GetStorageLensGroupResult,
  IdempotencyException,
  InternalServiceException,
  InvalidNextTokenException,
  InvalidRequestException,
  JobStatusException,
  ListAccessGrantsInstancesRequest,
  ListAccessGrantsInstancesResult,
  ListAccessGrantsLocationsRequest,
  ListAccessGrantsLocationsResult,
  ListAccessGrantsRequest,
  ListAccessGrantsResult,
  ListAccessPointsForDirectoryBucketsRequest,
  ListAccessPointsForDirectoryBucketsResult,
  ListAccessPointsForObjectLambdaRequest,
  ListAccessPointsForObjectLambdaResult,
  ListAccessPointsRequest,
  ListAccessPointsResult,
  ListCallerAccessGrantsRequest,
  ListCallerAccessGrantsResult,
  ListJobsRequest,
  ListJobsResult,
  ListMultiRegionAccessPointsRequest,
  ListMultiRegionAccessPointsResult,
  ListRegionalBucketsRequest,
  ListRegionalBucketsResult,
  ListStorageLensConfigurationsRequest,
  ListStorageLensConfigurationsResult,
  ListStorageLensGroupsRequest,
  ListStorageLensGroupsResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResult,
  NoSuchPublicAccessBlockConfiguration,
  NotFoundException,
  PutAccessGrantsInstanceResourcePolicyRequest,
  PutAccessGrantsInstanceResourcePolicyResult,
  PutAccessPointConfigurationForObjectLambdaRequest,
  PutAccessPointPolicyForObjectLambdaRequest,
  PutAccessPointPolicyRequest,
  PutAccessPointScopeRequest,
  PutBucketLifecycleConfigurationRequest,
  PutBucketPolicyRequest,
  PutBucketReplicationRequest,
  PutBucketTaggingRequest,
  PutBucketVersioningRequest,
  PutJobTaggingRequest,
  PutMultiRegionAccessPointPolicyRequest,
  PutMultiRegionAccessPointPolicyResult,
  PutPublicAccessBlockRequest,
  PutStorageLensConfigurationRequest,
  PutStorageLensConfigurationTaggingRequest,
  SubmitMultiRegionAccessPointRoutesRequest,
  TagResourceRequest,
  TooManyRequestsException,
  TooManyTagsException,
  UntagResourceRequest,
  UpdateAccessGrantsLocationRequest,
  UpdateAccessGrantsLocationResult,
  UpdateJobPriorityRequest,
  UpdateJobPriorityResult,
  UpdateJobStatusRequest,
  UpdateJobStatusResult,
  UpdateStorageLensGroupRequest,
} from "./schemas.js";
import { s3ControlService } from "./service.js";

const s3ControlErrors = {
  BucketAlreadyExists: {
    name: "BucketAlreadyExists",
    retryable: null,
    schema: BucketAlreadyExists,
  },
  BucketAlreadyOwnedByYou: {
    name: "BucketAlreadyOwnedByYou",
    retryable: null,
    schema: BucketAlreadyOwnedByYou,
  },
  BadRequestException: {
    name: "BadRequestException",
    retryable: null,
    schema: BadRequestException,
  },
  IdempotencyException: {
    name: "IdempotencyException",
    retryable: null,
    schema: IdempotencyException,
  },
  InternalServiceException: {
    name: "InternalServiceException",
    retryable: null,
    schema: InternalServiceException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    retryable: null,
    schema: TooManyRequestsException,
  },
  NotFoundException: {
    name: "NotFoundException",
    retryable: null,
    schema: NotFoundException,
  },
  NoSuchPublicAccessBlockConfiguration: {
    name: "NoSuchPublicAccessBlockConfiguration",
    retryable: null,
    schema: NoSuchPublicAccessBlockConfiguration,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    retryable: null,
    schema: InvalidNextTokenException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    retryable: null,
    schema: InvalidRequestException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    retryable: null,
    schema: TooManyTagsException,
  },
  JobStatusException: {
    name: "JobStatusException",
    retryable: null,
    schema: JobStatusException,
  },
};

const xmlRequestWriter = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const associateAccessGrantsIdentityCenterOperation = {
  hostPrefix: "{AccountId}.",
  name: "AssociateAccessGrantsIdentityCenter",
  method: "POST",
  path: "/v20180820/accessgrantsinstance/identitycenter",
  requestChecksum: {},
  requestFields: {
    headers: AssociateAccessGrantsIdentityCenterRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: AssociateAccessGrantsIdentityCenterRequest.mapFields(
      Fx.Struct.pick(["IdentityCenterArn"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              AssociateAccessGrantsIdentityCenterRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                IdentityCenterArn: value.IdentityCenterArn,
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: AssociateAccessGrantsIdentityCenterRequest,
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
    headers: CreateAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateAccessGrantRequest.mapFields(
      Fx.Struct.pick([
        "Grantee",
        "AccessGrantsLocationConfiguration",
        "ApplicationArn",
        "Permission",
        "S3PrefixType",
        "Tags",
        "AccessGrantsLocationId",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateAccessGrantRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                AccessGrantsLocationId: value.AccessGrantsLocationId,
                AccessGrantsLocationConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.AccessGrantsLocationConfiguration,
                    ),
                    (_field) => ({
                      S3SubPrefix: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.S3SubPrefix),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                Grantee: {
                  GranteeType: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Grantee.GranteeType),
                      (_field) => _field,
                    ),
                  ),
                  GranteeIdentifier: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Grantee.GranteeIdentifier,
                      ),
                      (_field) => _field,
                    ),
                  ),
                },
                Permission: value.Permission,
                ApplicationArn: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ApplicationArn),
                    (_field) => _field,
                  ),
                ),
                S3PrefixType: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.S3PrefixType),
                    (_field) => _field,
                  ),
                ),
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateAccessGrantRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateAccessGrantResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateAccessGrantResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateAccessGrantResult.mapFields(
          Fx.Struct.evolve({
            Grantee: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
            AccessGrantsLocationConfiguration: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateAccessGrantResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateAccessGrantResult: content }) => content,
          encode: (content) => ({
            CreateAccessGrantResult: content,
          }),
        }),
      ),
    ),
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
    headers: CreateAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["IdentityCenterArn", "Tags"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateAccessGrantsInstanceRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                IdentityCenterArn: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.IdentityCenterArn),
                    (_field) => _field,
                  ),
                ),
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateAccessGrantsInstanceRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateAccessGrantsInstanceResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateAccessGrantsInstanceResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateAccessGrantsInstanceResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateAccessGrantsInstanceResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateAccessGrantsInstanceResult: content }) => content,
          encode: (content) => ({
            CreateAccessGrantsInstanceResult: content,
          }),
        }),
      ),
    ),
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
    headers: CreateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["LocationScope", "IAMRoleArn", "Tags"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateAccessGrantsLocationRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                LocationScope: value.LocationScope,
                IAMRoleArn: value.IAMRoleArn,
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateAccessGrantsLocationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateAccessGrantsLocationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateAccessGrantsLocationResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateAccessGrantsLocationResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateAccessGrantsLocationResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateAccessGrantsLocationResult: content }) => content,
          encode: (content) => ({
            CreateAccessGrantsLocationResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const createAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessPoint",
  method: "PUT",
  path: "/v20180820/accesspoint/:Name",
  requestFields: {
    params: CreateAccessPointRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: CreateAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateAccessPointRequest.mapFields(
      Fx.Struct.pick([
        "PublicAccessBlockConfiguration",
        "Scope",
        "Bucket",
        "BucketAccountId",
        "VpcConfiguration",
        "Tags",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateAccessPointRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Bucket: value.Bucket,
                VpcConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.VpcConfiguration),
                    (_field) => ({
                      VpcId: _field.VpcId,
                    }),
                  ),
                ),
                PublicAccessBlockConfiguration: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration,
                    ),
                    (_field) => ({
                      BlockPublicAcls: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.BlockPublicAcls),
                          (_field) => _field,
                        ),
                      ),
                      IgnorePublicAcls: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.IgnorePublicAcls),
                          (_field) => _field,
                        ),
                      ),
                      BlockPublicPolicy: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.BlockPublicPolicy),
                          (_field) => _field,
                        ),
                      ),
                      RestrictPublicBuckets: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            _field.RestrictPublicBuckets,
                          ),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                BucketAccountId: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.BucketAccountId),
                    (_field) => _field,
                  ),
                ),
                Scope: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Scope),
                    (_field) => ({
                      Prefixes: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Prefixes),
                          (_field) => ({
                            Prefix: Fx.Array.map(_field, (item) => item),
                          }),
                        ),
                      ),
                      Permissions: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Permissions),
                          (_field) => ({
                            Permission: Fx.Array.map(_field, (item) => item),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateAccessPointRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateAccessPointResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateAccessPointResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateAccessPointResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateAccessPointResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateAccessPointResult: content }) => content,
          encode: (content) => ({
            CreateAccessPointResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const createAccessPointForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateAccessPointForObjectLambda",
  method: "PUT",
  path: "/v20180820/accesspointforobjectlambda/:Name",
  requestFields: {
    params: CreateAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: CreateAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Configuration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateAccessPointForObjectLambdaRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Configuration: {
                  SupportingAccessPoint:
                    value.Configuration.SupportingAccessPoint,
                  CloudWatchMetricsEnabled: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Configuration.CloudWatchMetricsEnabled,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  AllowedFeatures: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Configuration.AllowedFeatures,
                      ),
                      (_field) => ({
                        AllowedFeature: Fx.Array.map(_field, (item) => item),
                      }),
                    ),
                  ),
                  TransformationConfigurations: {
                    TransformationConfiguration: Fx.Array.map(
                      value.Configuration.TransformationConfigurations,
                      (item) => ({
                        Actions: {
                          Action: Fx.Array.map(item.Actions, (item) => item),
                        },
                        ContentTransformation: Fx.Match.value(
                          item.ContentTransformation,
                        ).pipe(
                          Fx.Match.when(
                            { AwsLambda: Fx.Match.any },
                            (variant) => ({
                              AwsLambda: {
                                FunctionArn: variant.AwsLambda.FunctionArn,
                                FunctionPayload: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      variant.AwsLambda.FunctionPayload,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              },
                            }),
                          ),
                          Fx.Match.exhaustive,
                        ),
                      }),
                    ),
                  },
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateAccessPointForObjectLambdaRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateAccessPointForObjectLambdaResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateAccessPointForObjectLambdaResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateAccessPointForObjectLambdaResult.mapFields(
          Fx.Struct.evolve({
            Alias: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateAccessPointForObjectLambdaResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateAccessPointForObjectLambdaResult: content }) =>
            content,
          encode: (content) => ({
            CreateAccessPointForObjectLambdaResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const createBucketOperation = {
  name: "CreateBucket",
  method: "PUT",
  path: "/v20180820/bucket/:Bucket",
  requestChecksum: {},
  requestFields: {
    params: CreateBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: CreateBucketRequest.mapFields(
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
      Schema.encodeKeys({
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
    payload: CreateBucketRequest.mapFields(
      Fx.Struct.pick(["CreateBucketConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.CreateBucketConfiguration),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    CreateBucketConfiguration: {
                      "@_xmlns":
                        "http://awss3control.amazonaws.com/doc/2018-08-20/",
                      LocationConstraint: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.LocationConstraint),
                          (_field) => _field,
                        ),
                      ),
                    },
                  }),
              },
            ),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateBucketRequest,
  output: CreateBucketResult.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateBucketResult: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    CreateBucketResult.mapFields(Fx.Struct.pick(["BucketArn"])),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              CreateBucketResult.mapFields(Fx.Struct.pick(["BucketArn"])),
            ]),
          }).pipe(
            Schema.decodeTo(
              CreateBucketResult.mapFields(Fx.Struct.pick(["BucketArn"])),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateBucketResult: content }) => content,
                encode: (content) => ({
                  CreateBucketResult: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateBucketResult.fields.Location,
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
    headers: CreateJobRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateJobRequest.mapFields(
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
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateJobRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                ConfirmationRequired: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ConfirmationRequired),
                    (_field) => _field,
                  ),
                ),
                Operation: {
                  LambdaInvoke: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Operation.LambdaInvoke),
                      (_field) => ({
                        FunctionArn: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.FunctionArn),
                            (_field) => _field,
                          ),
                        ),
                        InvocationSchemaVersion: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.InvocationSchemaVersion,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        UserArguments: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.UserArguments),
                            (_field) => ({
                              entry: Fx.Array.map(
                                Fx.Record.toEntries(_field),
                                (entry) => ({ key: entry[0], value: entry[1] }),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  S3PutObjectCopy: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3PutObjectCopy,
                      ),
                      (_field) => ({
                        TargetResource: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.TargetResource),
                            (_field) => _field,
                          ),
                        ),
                        CannedAccessControlList: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.CannedAccessControlList,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        AccessControlGrants: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.AccessControlGrants,
                            ),
                            (_field) => ({
                              member: Fx.Array.map(_field, (item) => ({
                                Grantee: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(item.Grantee),
                                    (_field) => ({
                                      TypeIdentifier: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.TypeIdentifier,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                      Identifier: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.Identifier,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                      DisplayName: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.DisplayName,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                Permission: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(item.Permission),
                                    (_field) => _field,
                                  ),
                                ),
                              })),
                            }),
                          ),
                        ),
                        MetadataDirective: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.MetadataDirective),
                            (_field) => _field,
                          ),
                        ),
                        AnnotationDirective: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.AnnotationDirective,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        ModifiedSinceConstraint: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.ModifiedSinceConstraint,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        NewObjectMetadata: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.NewObjectMetadata),
                            (_field) => ({
                              CacheControl: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.CacheControl,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              ContentDisposition: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ContentDisposition,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              ContentEncoding: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ContentEncoding,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              ContentLanguage: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ContentLanguage,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              UserMetadata: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.UserMetadata,
                                  ),
                                  (_field) => ({
                                    entry: Fx.Array.map(
                                      Fx.Record.toEntries(_field),
                                      (entry) => ({
                                        key: entry[0],
                                        value: entry[1],
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              ContentLength: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ContentLength,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              ContentMD5: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.ContentMD5),
                                  (_field) => _field,
                                ),
                              ),
                              ContentType: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.ContentType),
                                  (_field) => _field,
                                ),
                              ),
                              HttpExpiresDate: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.HttpExpiresDate,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              RequesterCharged: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.RequesterCharged,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              SSEAlgorithm: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.SSEAlgorithm,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                        NewObjectTagging: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.NewObjectTagging),
                            (_field) => ({
                              member: Fx.Array.map(_field, (item) => ({
                                Key: item.Key,
                                Value: item.Value,
                              })),
                            }),
                          ),
                        ),
                        RedirectLocation: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.RedirectLocation),
                            (_field) => _field,
                          ),
                        ),
                        RequesterPays: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.RequesterPays),
                            (_field) => _field,
                          ),
                        ),
                        StorageClass: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.StorageClass),
                            (_field) => _field,
                          ),
                        ),
                        UnModifiedSinceConstraint: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.UnModifiedSinceConstraint,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        SSEAwsKmsKeyId: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.SSEAwsKmsKeyId),
                            (_field) => _field,
                          ),
                        ),
                        TargetKeyPrefix: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.TargetKeyPrefix),
                            (_field) => _field,
                          ),
                        ),
                        ObjectLockLegalHoldStatus: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.ObjectLockLegalHoldStatus,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        ObjectLockMode: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.ObjectLockMode),
                            (_field) => _field,
                          ),
                        ),
                        ObjectLockRetainUntilDate: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.ObjectLockRetainUntilDate,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        BucketKeyEnabled: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.BucketKeyEnabled),
                            (_field) => _field,
                          ),
                        ),
                        ChecksumAlgorithm: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.ChecksumAlgorithm),
                            (_field) => _field,
                          ),
                        ),
                        ObjectLockEventHold: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.ObjectLockEventHold,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        ObjectLockEventHoldDuration: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.ObjectLockEventHoldDuration,
                            ),
                            (_field) => ({
                              Days: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Days),
                                  (_field) => _field,
                                ),
                              ),
                              Years: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Years),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  S3PutObjectAcl: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Operation.S3PutObjectAcl),
                      (_field) => ({
                        AccessControlPolicy: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.AccessControlPolicy,
                            ),
                            (_field) => ({
                              AccessControlList: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.AccessControlList,
                                  ),
                                  (_field) => ({
                                    Owner: {
                                      ID: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.Owner.ID,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                      DisplayName: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.Owner.DisplayName,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    },
                                    Grants: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.Grants,
                                        ),
                                        (_field) => ({
                                          member: Fx.Array.map(
                                            _field,
                                            (item) => ({
                                              Grantee: Fx.Option.getOrUndefined(
                                                Fx.Option.map(
                                                  Fx.Option.fromUndefinedOr(
                                                    item.Grantee,
                                                  ),
                                                  (_field) => ({
                                                    TypeIdentifier:
                                                      Fx.Option.getOrUndefined(
                                                        Fx.Option.map(
                                                          Fx.Option.fromUndefinedOr(
                                                            _field.TypeIdentifier,
                                                          ),
                                                          (_field) => _field,
                                                        ),
                                                      ),
                                                    Identifier:
                                                      Fx.Option.getOrUndefined(
                                                        Fx.Option.map(
                                                          Fx.Option.fromUndefinedOr(
                                                            _field.Identifier,
                                                          ),
                                                          (_field) => _field,
                                                        ),
                                                      ),
                                                    DisplayName:
                                                      Fx.Option.getOrUndefined(
                                                        Fx.Option.map(
                                                          Fx.Option.fromUndefinedOr(
                                                            _field.DisplayName,
                                                          ),
                                                          (_field) => _field,
                                                        ),
                                                      ),
                                                  }),
                                                ),
                                              ),
                                              Permission:
                                                Fx.Option.getOrUndefined(
                                                  Fx.Option.map(
                                                    Fx.Option.fromUndefinedOr(
                                                      item.Permission,
                                                    ),
                                                    (_field) => _field,
                                                  ),
                                                ),
                                            }),
                                          ),
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              CannedAccessControlList: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.CannedAccessControlList,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  S3PutObjectTagging: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3PutObjectTagging,
                      ),
                      (_field) => ({
                        TagSet: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.TagSet),
                            (_field) => ({
                              member: Fx.Array.map(_field, (item) => ({
                                Key: item.Key,
                                Value: item.Value,
                              })),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  S3DeleteObjectTagging: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3DeleteObjectTagging,
                      ),
                      (_field) => ({}),
                    ),
                  ),
                  S3InitiateRestoreObject: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3InitiateRestoreObject,
                      ),
                      (_field) => ({
                        ExpirationInDays: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.ExpirationInDays),
                            (_field) => _field,
                          ),
                        ),
                        GlacierJobTier: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.GlacierJobTier),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                  S3PutObjectLegalHold: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3PutObjectLegalHold,
                      ),
                      (_field) => ({
                        LegalHold: {
                          Status: _field.LegalHold.Status,
                        },
                      }),
                    ),
                  ),
                  S3PutObjectRetention: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3PutObjectRetention,
                      ),
                      (_field) => ({
                        BypassGovernanceRetention: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.BypassGovernanceRetention,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        Retention: {
                          RetainUntilDate: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.Retention.RetainUntilDate,
                              ),
                              (_field) => _field,
                            ),
                          ),
                          Mode: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.Retention.Mode),
                              (_field) => _field,
                            ),
                          ),
                          EventHold: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.Retention.EventHold,
                              ),
                              (_field) => _field,
                            ),
                          ),
                          EventHoldDuration: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.Retention.EventHoldDuration,
                              ),
                              (_field) => ({
                                Days: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Days),
                                    (_field) => _field,
                                  ),
                                ),
                                Years: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Years),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                        },
                      }),
                    ),
                  ),
                  S3ReplicateObject: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3ReplicateObject,
                      ),
                      (_field) => ({}),
                    ),
                  ),
                  S3ComputeObjectChecksum: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3ComputeObjectChecksum,
                      ),
                      (_field) => ({
                        ChecksumAlgorithm: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.ChecksumAlgorithm),
                            (_field) => _field,
                          ),
                        ),
                        ChecksumType: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.ChecksumType),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                  S3UpdateObjectEncryption: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Operation.S3UpdateObjectEncryption,
                      ),
                      (_field) => ({
                        ObjectEncryption: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.ObjectEncryption),
                            (_field) => ({
                              "SSE-KMS": Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.SSEKMS),
                                  (_field) => ({
                                    KMSKeyArn: _field.KMSKeyArn,
                                    BucketKeyEnabled: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.BucketKeyEnabled,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                },
                Report: {
                  Bucket: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Report.Bucket),
                      (_field) => _field,
                    ),
                  ),
                  Format: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Report.Format),
                      (_field) => _field,
                    ),
                  ),
                  Enabled: value.Report.Enabled,
                  Prefix: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Report.Prefix),
                      (_field) => _field,
                    ),
                  ),
                  ReportScope: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Report.ReportScope),
                      (_field) => _field,
                    ),
                  ),
                  ExpectedBucketOwner: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Report.ExpectedBucketOwner,
                      ),
                      (_field) => _field,
                    ),
                  ),
                },
                ClientRequestToken: value.ClientRequestToken,
                Manifest: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Manifest),
                    (_field) => ({
                      Spec: {
                        Format: _field.Spec.Format,
                        Fields: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Spec.Fields),
                            (_field) => ({
                              member: Fx.Array.map(_field, (item) => item),
                            }),
                          ),
                        ),
                      },
                      Location: {
                        ObjectArn: _field.Location.ObjectArn,
                        ObjectVersionId: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.Location.ObjectVersionId,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        ETag: _field.Location.ETag,
                      },
                    }),
                  ),
                ),
                Description: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Description),
                    (_field) => _field,
                  ),
                ),
                Priority: value.Priority,
                RoleArn: value.RoleArn,
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      member: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
                ManifestGenerator: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ManifestGenerator),
                    (_field) =>
                      Fx.Match.value(_field).pipe(
                        Fx.Match.when(
                          { S3JobManifestGenerator: Fx.Match.any },
                          (variant) => ({
                            S3JobManifestGenerator: {
                              ExpectedBucketOwner: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    variant.S3JobManifestGenerator
                                      .ExpectedBucketOwner,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              SourceBucket:
                                variant.S3JobManifestGenerator.SourceBucket,
                              ManifestOutputLocation: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    variant.S3JobManifestGenerator
                                      .ManifestOutputLocation,
                                  ),
                                  (_field) => ({
                                    ExpectedManifestBucketOwner:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ExpectedManifestBucketOwner,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    Bucket: _field.Bucket,
                                    ManifestPrefix: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.ManifestPrefix,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    ManifestEncryption:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ManifestEncryption,
                                          ),
                                          (_field) => ({
                                            "SSE-S3": Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.SSES3,
                                                ),
                                                (_field) => ({}),
                                              ),
                                            ),
                                            "SSE-KMS": Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.SSEKMS,
                                                ),
                                                (_field) => ({
                                                  KeyId: _field.KeyId,
                                                }),
                                              ),
                                            ),
                                          }),
                                        ),
                                      ),
                                    ManifestFormat: _field.ManifestFormat,
                                  }),
                                ),
                              ),
                              Filter: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    variant.S3JobManifestGenerator.Filter,
                                  ),
                                  (_field) => ({
                                    EligibleForReplication:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.EligibleForReplication,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    CreatedAfter: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.CreatedAfter,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    CreatedBefore: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.CreatedBefore,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    ObjectReplicationStatuses:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectReplicationStatuses,
                                          ),
                                          (_field) => ({
                                            member: Fx.Array.map(
                                              _field,
                                              (item) => item,
                                            ),
                                          }),
                                        ),
                                      ),
                                    KeyNameConstraint: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.KeyNameConstraint,
                                        ),
                                        (_field) => ({
                                          MatchAnyPrefix:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.MatchAnyPrefix,
                                                ),
                                                (_field) => ({
                                                  member: Fx.Array.map(
                                                    _field,
                                                    (item) => item,
                                                  ),
                                                }),
                                              ),
                                            ),
                                          MatchAnySuffix:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.MatchAnySuffix,
                                                ),
                                                (_field) => ({
                                                  member: Fx.Array.map(
                                                    _field,
                                                    (item) => item,
                                                  ),
                                                }),
                                              ),
                                            ),
                                          MatchAnySubstring:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.MatchAnySubstring,
                                                ),
                                                (_field) => ({
                                                  member: Fx.Array.map(
                                                    _field,
                                                    (item) => item,
                                                  ),
                                                }),
                                              ),
                                            ),
                                        }),
                                      ),
                                    ),
                                    ObjectSizeGreaterThanBytes:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectSizeGreaterThanBytes,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    ObjectSizeLessThanBytes:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectSizeLessThanBytes,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    MatchAnyStorageClass:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.MatchAnyStorageClass,
                                          ),
                                          (_field) => ({
                                            member: Fx.Array.map(
                                              _field,
                                              (item) => item,
                                            ),
                                          }),
                                        ),
                                      ),
                                    MatchAnyObjectEncryption:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.MatchAnyObjectEncryption,
                                          ),
                                          (_field) => ({
                                            ObjectEncryption: Fx.Array.map(
                                              _field,
                                              (item) =>
                                                Fx.Match.value(item).pipe(
                                                  Fx.Match.when(
                                                    { SSES3: Fx.Match.any },
                                                    () => ({
                                                      "SSE-S3": {},
                                                    }),
                                                  ),
                                                  Fx.Match.when(
                                                    { SSEKMS: Fx.Match.any },
                                                    (variant) => ({
                                                      "SSE-KMS": {
                                                        KmsKeyArn:
                                                          Fx.Option.getOrUndefined(
                                                            Fx.Option.map(
                                                              Fx.Option.fromUndefinedOr(
                                                                variant.SSEKMS
                                                                  .KmsKeyArn,
                                                              ),
                                                              (_field) =>
                                                                _field,
                                                            ),
                                                          ),
                                                        BucketKeyEnabled:
                                                          Fx.Option.getOrUndefined(
                                                            Fx.Option.map(
                                                              Fx.Option.fromUndefinedOr(
                                                                variant.SSEKMS
                                                                  .BucketKeyEnabled,
                                                              ),
                                                              (_field) =>
                                                                _field,
                                                            ),
                                                          ),
                                                      },
                                                    }),
                                                  ),
                                                  Fx.Match.when(
                                                    { DSSEKMS: Fx.Match.any },
                                                    (variant) => ({
                                                      "DSSE-KMS": {
                                                        KmsKeyArn:
                                                          Fx.Option.getOrUndefined(
                                                            Fx.Option.map(
                                                              Fx.Option.fromUndefinedOr(
                                                                variant.DSSEKMS
                                                                  .KmsKeyArn,
                                                              ),
                                                              (_field) =>
                                                                _field,
                                                            ),
                                                          ),
                                                      },
                                                    }),
                                                  ),
                                                  Fx.Match.when(
                                                    { SSEC: Fx.Match.any },
                                                    () => ({
                                                      "SSE-C": {},
                                                    }),
                                                  ),
                                                  Fx.Match.when(
                                                    { NOTSSE: Fx.Match.any },
                                                    () => ({
                                                      "NOT-SSE": {},
                                                    }),
                                                  ),
                                                  Fx.Match.exhaustive,
                                                ),
                                            ),
                                          }),
                                        ),
                                      ),
                                  }),
                                ),
                              ),
                              EnableManifestOutput:
                                variant.S3JobManifestGenerator
                                  .EnableManifestOutput,
                            },
                          }),
                        ),
                        Fx.Match.exhaustive,
                      ),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateJobRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateJobResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateJobResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateJobResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateJobResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateJobResult: content }) => content,
          encode: (content) => ({
            CreateJobResult: content,
          }),
        }),
      ),
    ),
  ),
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
    headers: CreateMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["Details", "ClientToken"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateMultiRegionAccessPointRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                ClientToken: value.ClientToken,
                Details: {
                  Name: value.Details.Name,
                  PublicAccessBlock: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Details.PublicAccessBlock,
                      ),
                      (_field) => ({
                        BlockPublicAcls: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.BlockPublicAcls),
                            (_field) => _field,
                          ),
                        ),
                        IgnorePublicAcls: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.IgnorePublicAcls),
                            (_field) => _field,
                          ),
                        ),
                        BlockPublicPolicy: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.BlockPublicPolicy),
                            (_field) => _field,
                          ),
                        ),
                        RestrictPublicBuckets: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.RestrictPublicBuckets,
                            ),
                            (_field) => _field,
                          ),
                        ),
                      }),
                    ),
                  ),
                  Regions: {
                    Region: Fx.Array.map(value.Details.Regions, (item) => ({
                      Bucket: item.Bucket,
                      BucketAccountId: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.BucketAccountId),
                          (_field) => _field,
                        ),
                      ),
                    })),
                  },
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: CreateMultiRegionAccessPointRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateMultiRegionAccessPointResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(CreateMultiRegionAccessPointResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        CreateMultiRegionAccessPointResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        CreateMultiRegionAccessPointResult,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateMultiRegionAccessPointResult: content }) => content,
          encode: (content) => ({
            CreateMultiRegionAccessPointResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const createStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "CreateStorageLensGroup",
  method: "POST",
  path: "/v20180820/storagelensgroup",
  requestFields: {
    headers: CreateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: CreateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["StorageLensGroup", "Tags"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateStorageLensGroupRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                StorageLensGroup: {
                  Name: value.StorageLensGroup.Name,
                  Filter: {
                    MatchAnyPrefix: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchAnyPrefix,
                        ),
                        (_field) => ({
                          Prefix: Fx.Array.map(_field, (item) => item),
                        }),
                      ),
                    ),
                    MatchAnySuffix: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchAnySuffix,
                        ),
                        (_field) => ({
                          Suffix: Fx.Array.map(_field, (item) => item),
                        }),
                      ),
                    ),
                    MatchAnyTag: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchAnyTag,
                        ),
                        (_field) => ({
                          Tag: Fx.Array.map(_field, (item) => ({
                            Key: item.Key,
                            Value: item.Value,
                          })),
                        }),
                      ),
                    ),
                    MatchObjectAge: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchObjectAge,
                        ),
                        (_field) => ({
                          DaysGreaterThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.DaysGreaterThan),
                              (_field) => _field,
                            ),
                          ),
                          DaysLessThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.DaysLessThan),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    MatchObjectSize: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchObjectSize,
                        ),
                        (_field) => ({
                          BytesGreaterThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.BytesGreaterThan,
                              ),
                              (_field) => _field,
                            ),
                          ),
                          BytesLessThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.BytesLessThan),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    And: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.And,
                        ),
                        (_field) => ({
                          MatchAnyPrefix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyPrefix),
                              (_field) => ({
                                Prefix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnySuffix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnySuffix),
                              (_field) => ({
                                Suffix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnyTag: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyTag),
                              (_field) => ({
                                Tag: Fx.Array.map(_field, (item) => ({
                                  Key: item.Key,
                                  Value: item.Value,
                                })),
                              }),
                            ),
                          ),
                          MatchObjectAge: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectAge),
                              (_field) => ({
                                DaysGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                DaysLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          MatchObjectSize: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectSize),
                              (_field) => ({
                                BytesGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                BytesLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    Or: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.Or,
                        ),
                        (_field) => ({
                          MatchAnyPrefix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyPrefix),
                              (_field) => ({
                                Prefix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnySuffix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnySuffix),
                              (_field) => ({
                                Suffix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnyTag: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyTag),
                              (_field) => ({
                                Tag: Fx.Array.map(_field, (item) => ({
                                  Key: item.Key,
                                  Value: item.Value,
                                })),
                              }),
                            ),
                          ),
                          MatchObjectAge: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectAge),
                              (_field) => ({
                                DaysGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                DaysLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          MatchObjectSize: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectSize),
                              (_field) => ({
                                BytesGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                BytesLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                  StorageLensGroupArn: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensGroup.StorageLensGroupArn,
                      ),
                      (_field) => _field,
                    ),
                  ),
                },
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: CreateStorageLensGroupRequest,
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
    params: DeleteAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccessGrantId"]),
    ),
    headers: DeleteAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessGrantRequest,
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
    headers: DeleteAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessGrantsInstanceRequest,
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
    headers: DeleteAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessGrantsInstanceResourcePolicyRequest,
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
    params: DeleteAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccessGrantsLocationId"]),
    ),
    headers: DeleteAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessGrantsLocationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPoint",
  method: "DELETE",
  path: "/v20180820/accesspoint/:Name",
  requestFields: {
    params: DeleteAccessPointRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: DeleteAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessPointRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPointForObjectLambda",
  method: "DELETE",
  path: "/v20180820/accesspointforobjectlambda/:Name",
  requestFields: {
    params: DeleteAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: DeleteAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessPointForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPointPolicy",
  method: "DELETE",
  path: "/v20180820/accesspoint/:Name/policy",
  requestFields: {
    params: DeleteAccessPointPolicyRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: DeleteAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessPointPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointPolicyForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteAccessPointPolicyForObjectLambda",
  method: "DELETE",
  path: "/v20180820/accesspointforobjectlambda/:Name/policy",
  requestFields: {
    params: DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: DeleteAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessPointPolicyForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteAccessPointScopeOperation = {
  name: "DeleteAccessPointScope",
  method: "DELETE",
  path: "/v20180820/accesspoint/:Name/scope",
  requestFields: {
    params: DeleteAccessPointScopeRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: DeleteAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteAccessPointScopeRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucket",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket",
  requestFields: {
    params: DeleteBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteBucketRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketLifecycleConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketLifecycleConfiguration",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
  requestFields: {
    params: DeleteBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeleteBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteBucketLifecycleConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketPolicy",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/policy",
  requestFields: {
    params: DeleteBucketPolicyRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteBucketPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketReplicationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketReplication",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/replication",
  requestFields: {
    params: DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: DeleteBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteBucketReplicationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteBucketTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteBucketTagging",
  method: "DELETE",
  path: "/v20180820/bucket/:Bucket/tagging",
  requestFields: {
    params: DeleteBucketTaggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: DeleteBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: DeleteBucketTaggingRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const deleteJobTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteJobTagging",
  method: "DELETE",
  path: "/v20180820/jobs/:JobId/tagging",
  requestFields: {
    params: DeleteJobTaggingRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: DeleteJobTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteJobTaggingRequest,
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
    headers: DeleteMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: DeleteMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["Details", "ClientToken"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              DeleteMultiRegionAccessPointRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                ClientToken: value.ClientToken,
                Details: {
                  Name: value.Details.Name,
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: DeleteMultiRegionAccessPointRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DeleteMultiRegionAccessPointResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(DeleteMultiRegionAccessPointResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        DeleteMultiRegionAccessPointResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        DeleteMultiRegionAccessPointResult,
        Fx.SchemaTransformation.transform({
          decode: ({ DeleteMultiRegionAccessPointResult: content }) => content,
          encode: (content) => ({
            DeleteMultiRegionAccessPointResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const deletePublicAccessBlockOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeletePublicAccessBlock",
  method: "DELETE",
  path: "/v20180820/configuration/publicAccessBlock",
  requestFields: {
    headers: DeletePublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeletePublicAccessBlockRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteStorageLensConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteStorageLensConfiguration",
  method: "DELETE",
  path: "/v20180820/storagelens/:ConfigId",
  requestFields: {
    params: DeleteStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: DeleteStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteStorageLensConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteStorageLensConfigurationTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteStorageLensConfigurationTagging",
  method: "DELETE",
  path: "/v20180820/storagelens/:ConfigId/tagging",
  requestFields: {
    params: DeleteStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: DeleteStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DeleteStorageLensConfigurationTaggingRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const deleteStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "DeleteStorageLensGroup",
  method: "DELETE",
  path: "/v20180820/storagelensgroup/:Name",
  requestFields: {
    params: DeleteStorageLensGroupRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: DeleteStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: DeleteStorageLensGroupRequest,
  output: HttpApiSchema.Empty(204),
  errors: [],
} as const;

const describeJobOperation = {
  hostPrefix: "{AccountId}.",
  name: "DescribeJob",
  method: "GET",
  path: "/v20180820/jobs/:JobId",
  requestFields: {
    params: DescribeJobRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: DescribeJobRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: DescribeJobRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DescribeJobResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(DescribeJobResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        DescribeJobResult.mapFields(
          Fx.Struct.evolve({
            Job: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      ConfirmationRequired: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Manifest: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Spec: (field) =>
                                field.mapFields(
                                  Fx.Struct.evolve({
                                    Fields: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Struct({
                                            member: Schema.ArrayEnsure(
                                              field.schema.value,
                                            ),
                                          }).pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: ({
                                                    member: content,
                                                  }) => content,
                                                  encode: (content) => ({
                                                    member: content,
                                                  }),
                                                },
                                              ),
                                            ),
                                          ),
                                          Schema.Trim.check(
                                            Schema.isMaxLength(0),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Tuple([]),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => [] as const,
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                        ]),
                                      ),
                                  }),
                                ),
                            }),
                          ),
                        ),
                      Operation: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                LambdaInvoke: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          UserArguments: (field) =>
                                            Schema.optionalKey(
                                              Schema.Struct({
                                                entry: Schema.ArrayEnsure(
                                                  Schema.Struct({
                                                    key: field.schema.key,
                                                    value: field.schema.value,
                                                  }),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: (rows) =>
                                                          Fx.Record.fromEntries(
                                                            Fx.Array.map(
                                                              rows,
                                                              (row) =>
                                                                Fx.Tuple.make(
                                                                  row.key,
                                                                  row.value,
                                                                ),
                                                            ),
                                                          ),
                                                        encode: (value) =>
                                                          Fx.Array.map(
                                                            Fx.Record.toEntries(
                                                              value,
                                                            ),
                                                            (pair) => ({
                                                              key: pair[0],
                                                              value: pair[1],
                                                            }),
                                                          ),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              }).pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: ({
                                                        entry: content,
                                                      }) => content,
                                                      encode: (content) => ({
                                                        entry: content,
                                                      }),
                                                    },
                                                  ),
                                                ),
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                S3PutObjectCopy: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          AccessControlGrants: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema.value,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.value.mapFields(
                                                        Fx.Struct.evolve({
                                                          Grantee: (field) =>
                                                            Schema.optionalKey(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field.schema,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema,
                                                              ]),
                                                            ),
                                                        }),
                                                      ),
                                                    ]),
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          NewObjectMetadata: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    UserMetadata: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Struct({
                                                          entry:
                                                            Schema.ArrayEnsure(
                                                              Schema.Struct({
                                                                key: field
                                                                  .schema.key,
                                                                value:
                                                                  field.schema
                                                                    .value,
                                                              }),
                                                            ).pipe(
                                                              Schema.decodeTo(
                                                                Schema.toType(
                                                                  field.schema,
                                                                ),
                                                                Fx.SchemaTransformation.transform(
                                                                  {
                                                                    decode: (
                                                                      rows,
                                                                    ) =>
                                                                      Fx.Record.fromEntries(
                                                                        Fx.Array.map(
                                                                          rows,
                                                                          (
                                                                            row,
                                                                          ) =>
                                                                            Fx.Tuple.make(
                                                                              row.key,
                                                                              row.value,
                                                                            ),
                                                                        ),
                                                                      ),
                                                                    encode: (
                                                                      value,
                                                                    ) =>
                                                                      Fx.Array.map(
                                                                        Fx.Record.toEntries(
                                                                          value,
                                                                        ),
                                                                        (
                                                                          pair,
                                                                        ) => ({
                                                                          key: pair[0],
                                                                          value:
                                                                            pair[1],
                                                                        }),
                                                                      ),
                                                                  },
                                                                ),
                                                              ),
                                                            ),
                                                        }).pipe(
                                                          Schema.decodeTo(
                                                            Schema.toType(
                                                              field.schema,
                                                            ),
                                                            Fx.SchemaTransformation.transform(
                                                              {
                                                                decode: ({
                                                                  entry:
                                                                    content,
                                                                }) => content,
                                                                encode: (
                                                                  content,
                                                                ) => ({
                                                                  entry:
                                                                    content,
                                                                }),
                                                              },
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    ContentLength: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.toCodecStringTree(
                                                          field.schema,
                                                        ),
                                                      ),
                                                    RequesterCharged: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.toCodecStringTree(
                                                          field.schema,
                                                        ),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                          NewObjectTagging: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          RequesterPays: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          BucketKeyEnabled: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                          ObjectLockEventHoldDuration: (
                                            field,
                                          ) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Days: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.toCodecStringTree(
                                                          field.schema,
                                                        ),
                                                      ),
                                                    Years: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.toCodecStringTree(
                                                          field.schema,
                                                        ),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                S3PutObjectAcl: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          AccessControlPolicy: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    AccessControlList: (
                                                      field,
                                                    ) =>
                                                      Schema.optionalKey(
                                                        field.schema.mapFields(
                                                          Fx.Struct.evolve({
                                                            Owner: (field) =>
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field,
                                                              ]),
                                                            Grants: (field) =>
                                                              Schema.optionalKey(
                                                                Schema.Union([
                                                                  Schema.Struct(
                                                                    {
                                                                      member:
                                                                        Schema.ArrayEnsure(
                                                                          Schema.Union(
                                                                            [
                                                                              Schema.Literal(
                                                                                "",
                                                                              ).pipe(
                                                                                Schema.decodeTo(
                                                                                  Schema.toType(
                                                                                    field
                                                                                      .schema
                                                                                      .value,
                                                                                  ),
                                                                                  Fx.SchemaTransformation.transform(
                                                                                    {
                                                                                      decode:
                                                                                        () => ({}),
                                                                                      encode:
                                                                                        () =>
                                                                                          "",
                                                                                    },
                                                                                  ),
                                                                                ),
                                                                              ),
                                                                              field.schema.value.mapFields(
                                                                                Fx.Struct.evolve(
                                                                                  {
                                                                                    Grantee:
                                                                                      (
                                                                                        field,
                                                                                      ) =>
                                                                                        Schema.optionalKey(
                                                                                          Schema.Union(
                                                                                            [
                                                                                              Schema.Literal(
                                                                                                "",
                                                                                              ).pipe(
                                                                                                Schema.decodeTo(
                                                                                                  Schema.toType(
                                                                                                    field.schema,
                                                                                                  ),
                                                                                                  Fx.SchemaTransformation.transform(
                                                                                                    {
                                                                                                      decode:
                                                                                                        () => ({}),
                                                                                                      encode:
                                                                                                        () =>
                                                                                                          "",
                                                                                                    },
                                                                                                  ),
                                                                                                ),
                                                                                              ),
                                                                                              field.schema,
                                                                                            ],
                                                                                          ),
                                                                                        ),
                                                                                  },
                                                                                ),
                                                                              ),
                                                                            ],
                                                                          ),
                                                                        ),
                                                                    },
                                                                  ).pipe(
                                                                    Schema.decodeTo(
                                                                      Schema.toType(
                                                                        field.schema,
                                                                      ),
                                                                      Fx.SchemaTransformation.transform(
                                                                        {
                                                                          decode:
                                                                            ({
                                                                              member:
                                                                                content,
                                                                            }) =>
                                                                              content,
                                                                          encode:
                                                                            (
                                                                              content,
                                                                            ) => ({
                                                                              member:
                                                                                content,
                                                                            }),
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  Schema.Trim.check(
                                                                    Schema.isMaxLength(
                                                                      0,
                                                                    ),
                                                                  ).pipe(
                                                                    Schema.decodeTo(
                                                                      Schema.Tuple(
                                                                        [],
                                                                      ),
                                                                      Fx.SchemaTransformation.transform(
                                                                        {
                                                                          decode:
                                                                            () =>
                                                                              [] as const,
                                                                          encode:
                                                                            () =>
                                                                              "",
                                                                        },
                                                                      ),
                                                                    ),
                                                                  ),
                                                                ]),
                                                              ),
                                                          }),
                                                        ),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                S3PutObjectTagging: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          TagSet: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  member: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          member: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          member: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                S3DeleteObjectTagging: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                S3InitiateRestoreObject: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          ExpirationInDays: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                S3PutObjectRetention: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        BypassGovernanceRetention: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                        Retention: (field) =>
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.mapFields(
                                              Fx.Struct.evolve({
                                                EventHoldDuration: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.mapFields(
                                                        Fx.Struct.evolve({
                                                          Days: (field) =>
                                                            Schema.optionalKey(
                                                              Schema.toCodecStringTree(
                                                                field.schema,
                                                              ),
                                                            ),
                                                          Years: (field) =>
                                                            Schema.optionalKey(
                                                              Schema.toCodecStringTree(
                                                                field.schema,
                                                              ),
                                                            ),
                                                        }),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                      }),
                                    ),
                                  ),
                                S3ReplicateObject: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                S3ComputeObjectChecksum: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                S3UpdateObjectEncryption: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          ObjectEncryption: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema
                                                  .mapFields(
                                                    Fx.Struct.evolve({
                                                      SSEKMS: (field) =>
                                                        Schema.optionalKey(
                                                          field.schema.mapFields(
                                                            Fx.Struct.evolve({
                                                              BucketKeyEnabled:
                                                                (field) =>
                                                                  Schema.optionalKey(
                                                                    Schema.toCodecStringTree(
                                                                      field.schema,
                                                                    ),
                                                                  ),
                                                            }),
                                                          ),
                                                        ),
                                                    }),
                                                  )
                                                  .pipe(
                                                    Schema.encodeKeys({
                                                      SSEKMS: "SSE-KMS",
                                                    }),
                                                  ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      Priority: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      ProgressSummary: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                TotalNumberOfTasks: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                NumberOfTasksSucceeded: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                NumberOfTasksFailed: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                Timers: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          ElapsedTimeInActiveSeconds: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      FailureReasons: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              member: Schema.ArrayEnsure(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema.value),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema.value,
                                ]),
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ member: content }) => content,
                                  encode: (content) => ({
                                    member: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                      Report: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              Enabled: (field) =>
                                Schema.toCodecStringTree(field),
                            }),
                          ),
                        ),
                      ManifestGenerator: (field) =>
                        Schema.optionalKey(
                          field.schema.mapMembers((members) => [
                            members[0].mapFields(
                              Fx.Struct.evolve({
                                S3JobManifestGenerator: (field) =>
                                  field.mapFields(
                                    Fx.Struct.evolve({
                                      ManifestOutputLocation: (field) =>
                                        Schema.optionalKey(
                                          field.schema.mapFields(
                                            Fx.Struct.evolve({
                                              ManifestEncryption: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema
                                                      .mapFields(
                                                        Fx.Struct.evolve({
                                                          SSES3: (field) =>
                                                            Schema.optionalKey(
                                                              Schema.Union([
                                                                Schema.Literal(
                                                                  "",
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field.schema,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () => ({}),
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                field.schema,
                                                              ]),
                                                            ),
                                                        }),
                                                      )
                                                      .pipe(
                                                        Schema.encodeKeys({
                                                          SSES3: "SSE-S3",
                                                          SSEKMS: "SSE-KMS",
                                                        }),
                                                      ),
                                                  ]),
                                                ),
                                            }),
                                          ),
                                        ),
                                      Filter: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                EligibleForReplication: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                ObjectReplicationStatuses: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value,
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                KeyNameConstraint: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.mapFields(
                                                        Fx.Struct.evolve({
                                                          MatchAnyPrefix: (
                                                            field,
                                                          ) =>
                                                            Schema.optionalKey(
                                                              Schema.Union([
                                                                Schema.Struct({
                                                                  member:
                                                                    Schema.ArrayEnsure(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                }).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field.schema,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          ({
                                                                            member:
                                                                              content,
                                                                          }) =>
                                                                            content,
                                                                        encode:
                                                                          (
                                                                            content,
                                                                          ) => ({
                                                                            member:
                                                                              content,
                                                                          }),
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                Schema.Trim.check(
                                                                  Schema.isMaxLength(
                                                                    0,
                                                                  ),
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.Tuple(
                                                                      [],
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () =>
                                                                            [] as const,
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                          MatchAnySuffix: (
                                                            field,
                                                          ) =>
                                                            Schema.optionalKey(
                                                              Schema.Union([
                                                                Schema.Struct({
                                                                  member:
                                                                    Schema.ArrayEnsure(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                }).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field.schema,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          ({
                                                                            member:
                                                                              content,
                                                                          }) =>
                                                                            content,
                                                                        encode:
                                                                          (
                                                                            content,
                                                                          ) => ({
                                                                            member:
                                                                              content,
                                                                          }),
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                Schema.Trim.check(
                                                                  Schema.isMaxLength(
                                                                    0,
                                                                  ),
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.Tuple(
                                                                      [],
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () =>
                                                                            [] as const,
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                          MatchAnySubstring: (
                                                            field,
                                                          ) =>
                                                            Schema.optionalKey(
                                                              Schema.Union([
                                                                Schema.Struct({
                                                                  member:
                                                                    Schema.ArrayEnsure(
                                                                      field
                                                                        .schema
                                                                        .value,
                                                                    ),
                                                                }).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.toType(
                                                                      field.schema,
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          ({
                                                                            member:
                                                                              content,
                                                                          }) =>
                                                                            content,
                                                                        encode:
                                                                          (
                                                                            content,
                                                                          ) => ({
                                                                            member:
                                                                              content,
                                                                          }),
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                                Schema.Trim.check(
                                                                  Schema.isMaxLength(
                                                                    0,
                                                                  ),
                                                                ).pipe(
                                                                  Schema.decodeTo(
                                                                    Schema.Tuple(
                                                                      [],
                                                                    ),
                                                                    Fx.SchemaTransformation.transform(
                                                                      {
                                                                        decode:
                                                                          () =>
                                                                            [] as const,
                                                                        encode:
                                                                          () =>
                                                                            "",
                                                                      },
                                                                    ),
                                                                  ),
                                                                ),
                                                              ]),
                                                            ),
                                                        }),
                                                      ),
                                                    ]),
                                                  ),
                                                ObjectSizeGreaterThanBytes: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                ObjectSizeLessThanBytes: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                                MatchAnyStorageClass: (field) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        member:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value,
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                member: content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                member: content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                                MatchAnyObjectEncryption: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.Union([
                                                      Schema.Struct({
                                                        ObjectEncryption:
                                                          Schema.ArrayEnsure(
                                                            field.schema.value.mapMembers(
                                                              (members) => [
                                                                members[0]
                                                                  .mapFields(
                                                                    Fx.Struct.evolve(
                                                                      {
                                                                        SSES3: (
                                                                          field,
                                                                        ) =>
                                                                          Schema.Union(
                                                                            [
                                                                              Schema.Literal(
                                                                                "",
                                                                              ).pipe(
                                                                                Schema.decodeTo(
                                                                                  Schema.toType(
                                                                                    field,
                                                                                  ),
                                                                                  Fx.SchemaTransformation.transform(
                                                                                    {
                                                                                      decode:
                                                                                        () => ({}),
                                                                                      encode:
                                                                                        () =>
                                                                                          "",
                                                                                    },
                                                                                  ),
                                                                                ),
                                                                              ),
                                                                              field,
                                                                            ],
                                                                          ),
                                                                      },
                                                                    ),
                                                                  )
                                                                  .pipe(
                                                                    Schema.encodeKeys(
                                                                      {
                                                                        SSES3:
                                                                          "SSE-S3",
                                                                      },
                                                                    ),
                                                                  ),
                                                                members[1]
                                                                  .mapFields(
                                                                    Fx.Struct.evolve(
                                                                      {
                                                                        SSEKMS:
                                                                          (
                                                                            field,
                                                                          ) =>
                                                                            Schema.Union(
                                                                              [
                                                                                Schema.Literal(
                                                                                  "",
                                                                                ).pipe(
                                                                                  Schema.decodeTo(
                                                                                    Schema.toType(
                                                                                      field,
                                                                                    ),
                                                                                    Fx.SchemaTransformation.transform(
                                                                                      {
                                                                                        decode:
                                                                                          () => ({}),
                                                                                        encode:
                                                                                          () =>
                                                                                            "",
                                                                                      },
                                                                                    ),
                                                                                  ),
                                                                                ),
                                                                                field.mapFields(
                                                                                  Fx.Struct.evolve(
                                                                                    {
                                                                                      BucketKeyEnabled:
                                                                                        (
                                                                                          field,
                                                                                        ) =>
                                                                                          Schema.optionalKey(
                                                                                            Schema.toCodecStringTree(
                                                                                              field.schema,
                                                                                            ),
                                                                                          ),
                                                                                    },
                                                                                  ),
                                                                                ),
                                                                              ],
                                                                            ),
                                                                      },
                                                                    ),
                                                                  )
                                                                  .pipe(
                                                                    Schema.encodeKeys(
                                                                      {
                                                                        SSEKMS:
                                                                          "SSE-KMS",
                                                                      },
                                                                    ),
                                                                  ),
                                                                members[2]
                                                                  .mapFields(
                                                                    Fx.Struct.evolve(
                                                                      {
                                                                        DSSEKMS:
                                                                          (
                                                                            field,
                                                                          ) =>
                                                                            Schema.Union(
                                                                              [
                                                                                Schema.Literal(
                                                                                  "",
                                                                                ).pipe(
                                                                                  Schema.decodeTo(
                                                                                    Schema.toType(
                                                                                      field,
                                                                                    ),
                                                                                    Fx.SchemaTransformation.transform(
                                                                                      {
                                                                                        decode:
                                                                                          () => ({}),
                                                                                        encode:
                                                                                          () =>
                                                                                            "",
                                                                                      },
                                                                                    ),
                                                                                  ),
                                                                                ),
                                                                                field,
                                                                              ],
                                                                            ),
                                                                      },
                                                                    ),
                                                                  )
                                                                  .pipe(
                                                                    Schema.encodeKeys(
                                                                      {
                                                                        DSSEKMS:
                                                                          "DSSE-KMS",
                                                                      },
                                                                    ),
                                                                  ),
                                                                members[3]
                                                                  .mapFields(
                                                                    Fx.Struct.evolve(
                                                                      {
                                                                        SSEC: (
                                                                          field,
                                                                        ) =>
                                                                          Schema.Union(
                                                                            [
                                                                              Schema.Literal(
                                                                                "",
                                                                              ).pipe(
                                                                                Schema.decodeTo(
                                                                                  Schema.toType(
                                                                                    field,
                                                                                  ),
                                                                                  Fx.SchemaTransformation.transform(
                                                                                    {
                                                                                      decode:
                                                                                        () => ({}),
                                                                                      encode:
                                                                                        () =>
                                                                                          "",
                                                                                    },
                                                                                  ),
                                                                                ),
                                                                              ),
                                                                              field,
                                                                            ],
                                                                          ),
                                                                      },
                                                                    ),
                                                                  )
                                                                  .pipe(
                                                                    Schema.encodeKeys(
                                                                      {
                                                                        SSEC: "SSE-C",
                                                                      },
                                                                    ),
                                                                  ),
                                                                members[4]
                                                                  .mapFields(
                                                                    Fx.Struct.evolve(
                                                                      {
                                                                        NOTSSE:
                                                                          (
                                                                            field,
                                                                          ) =>
                                                                            Schema.Union(
                                                                              [
                                                                                Schema.Literal(
                                                                                  "",
                                                                                ).pipe(
                                                                                  Schema.decodeTo(
                                                                                    Schema.toType(
                                                                                      field,
                                                                                    ),
                                                                                    Fx.SchemaTransformation.transform(
                                                                                      {
                                                                                        decode:
                                                                                          () => ({}),
                                                                                        encode:
                                                                                          () =>
                                                                                            "",
                                                                                      },
                                                                                    ),
                                                                                  ),
                                                                                ),
                                                                                field,
                                                                              ],
                                                                            ),
                                                                      },
                                                                    ),
                                                                  )
                                                                  .pipe(
                                                                    Schema.encodeKeys(
                                                                      {
                                                                        NOTSSE:
                                                                          "NOT-SSE",
                                                                      },
                                                                    ),
                                                                  ),
                                                              ],
                                                            ),
                                                          ),
                                                      }).pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: ({
                                                                ObjectEncryption:
                                                                  content,
                                                              }) => content,
                                                              encode: (
                                                                content,
                                                              ) => ({
                                                                ObjectEncryption:
                                                                  content,
                                                              }),
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      Schema.Trim.check(
                                                        Schema.isMaxLength(0),
                                                      ).pipe(
                                                        Schema.decodeTo(
                                                          Schema.Tuple([]),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode: () =>
                                                                [] as const,
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                    ]),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                      EnableManifestOutput: (field) =>
                                        Schema.toCodecStringTree(field),
                                    }),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      GeneratedManifestDescriptor: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema,
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        DescribeJobResult,
        Fx.SchemaTransformation.transform({
          decode: ({ DescribeJobResult: content }) => content,
          encode: (content) => ({
            DescribeJobResult: content,
          }),
        }),
      ),
    ),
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
    params: DescribeMultiRegionAccessPointOperationRequest.mapFields(
      Fx.Struct.pick(["RequestTokenARN"]),
    ),
    headers: DescribeMultiRegionAccessPointOperationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: DescribeMultiRegionAccessPointOperationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DescribeMultiRegionAccessPointOperationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(DescribeMultiRegionAccessPointOperationResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        DescribeMultiRegionAccessPointOperationResult.mapFields(
          Fx.Struct.evolve({
            AsyncOperation: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      RequestParameters: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                CreateMultiRegionAccessPointRequest: (field) =>
                                  Schema.optionalKey(
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        PublicAccessBlock: (field) =>
                                          Schema.optionalKey(
                                            Schema.Union([
                                              Schema.Literal("").pipe(
                                                Schema.decodeTo(
                                                  Schema.toType(field.schema),
                                                  Fx.SchemaTransformation.transform(
                                                    {
                                                      decode: () => ({}),
                                                      encode: () => "",
                                                    },
                                                  ),
                                                ),
                                              ),
                                              field.schema.mapFields(
                                                Fx.Struct.evolve({
                                                  BlockPublicAcls: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  IgnorePublicAcls: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  BlockPublicPolicy: (field) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                  RestrictPublicBuckets: (
                                                    field,
                                                  ) =>
                                                    Schema.optionalKey(
                                                      Schema.toCodecStringTree(
                                                        field.schema,
                                                      ),
                                                    ),
                                                }),
                                              ),
                                            ]),
                                          ),
                                        Regions: (field) =>
                                          Schema.Union([
                                            Schema.Struct({
                                              Region: Schema.ArrayEnsure(
                                                field.value,
                                              ),
                                            }).pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: ({
                                                      Region: content,
                                                    }) => content,
                                                    encode: (content) => ({
                                                      Region: content,
                                                    }),
                                                  },
                                                ),
                                              ),
                                            ),
                                            Schema.Trim.check(
                                              Schema.isMaxLength(0),
                                            ).pipe(
                                              Schema.decodeTo(
                                                Schema.Tuple([]),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => [] as const,
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                          ]),
                                      }),
                                    ),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ResponseDetails: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                MultiRegionAccessPointDetails: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          Regions: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  Region: Schema.ArrayEnsure(
                                                    Schema.Union([
                                                      Schema.Literal("").pipe(
                                                        Schema.decodeTo(
                                                          Schema.toType(
                                                            field.schema.value,
                                                          ),
                                                          Fx.SchemaTransformation.transform(
                                                            {
                                                              decode:
                                                                () => ({}),
                                                              encode: () => "",
                                                            },
                                                          ),
                                                        ),
                                                      ),
                                                      field.schema.value,
                                                    ]),
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          Region: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          Region: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                ErrorDetails: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        DescribeMultiRegionAccessPointOperationResult,
        Fx.SchemaTransformation.transform({
          decode: ({
            DescribeMultiRegionAccessPointOperationResult: content,
          }) => content,
          encode: (content) => ({
            DescribeMultiRegionAccessPointOperationResult: content,
          }),
        }),
      ),
    ),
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
    headers: DissociateAccessGrantsIdentityCenterRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: DissociateAccessGrantsIdentityCenterRequest,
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
    params: GetAccessGrantRequest.mapFields(Fx.Struct.pick(["AccessGrantId"])),
    headers: GetAccessGrantRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessGrantRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessGrantResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessGrantResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessGrantResult.mapFields(
          Fx.Struct.evolve({
            Grantee: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
            AccessGrantsLocationConfiguration: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessGrantResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessGrantResult: content }) => content,
          encode: (content) => ({
            GetAccessGrantResult: content,
          }),
        }),
      ),
    ),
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
    headers: GetAccessGrantsInstanceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessGrantsInstanceRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessGrantsInstanceResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessGrantsInstanceResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessGrantsInstanceResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessGrantsInstanceResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessGrantsInstanceResult: content }) => content,
          encode: (content) => ({
            GetAccessGrantsInstanceResult: content,
          }),
        }),
      ),
    ),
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
    query: GetAccessGrantsInstanceForPrefixRequest.mapFields(
      Fx.Struct.pick(["S3Prefix"]),
    ).pipe(
      Schema.encodeKeys({
        S3Prefix: "s3prefix",
      }),
    ),
    headers: GetAccessGrantsInstanceForPrefixRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessGrantsInstanceForPrefixRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessGrantsInstanceForPrefixResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessGrantsInstanceForPrefixResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessGrantsInstanceForPrefixResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessGrantsInstanceForPrefixResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessGrantsInstanceForPrefixResult: content }) =>
            content,
          encode: (content) => ({
            GetAccessGrantsInstanceForPrefixResult: content,
          }),
        }),
      ),
    ),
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
    headers: GetAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessGrantsInstanceResourcePolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessGrantsInstanceResourcePolicyResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessGrantsInstanceResourcePolicyResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessGrantsInstanceResourcePolicyResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessGrantsInstanceResourcePolicyResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessGrantsInstanceResourcePolicyResult: content }) =>
            content,
          encode: (content) => ({
            GetAccessGrantsInstanceResourcePolicyResult: content,
          }),
        }),
      ),
    ),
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
    params: GetAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccessGrantsLocationId"]),
    ),
    headers: GetAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessGrantsLocationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessGrantsLocationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessGrantsLocationResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessGrantsLocationResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessGrantsLocationResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessGrantsLocationResult: content }) => content,
          encode: (content) => ({
            GetAccessGrantsLocationResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPoint",
  method: "GET",
  path: "/v20180820/accesspoint/:Name",
  requestFields: {
    params: GetAccessPointRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: GetAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointResult.mapFields(
          Fx.Struct.evolve({
            PublicAccessBlockConfiguration: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      BlockPublicAcls: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      IgnorePublicAcls: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      BlockPublicPolicy: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      RestrictPublicBuckets: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ]),
              ),
            Endpoints: (field) =>
              Schema.optionalKey(
                Schema.Struct({
                  entry: Schema.ArrayEnsure(
                    Schema.Struct({
                      key: field.schema.key,
                      value: field.schema.value,
                    }),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: (rows) =>
                          Fx.Record.fromEntries(
                            Fx.Array.map(rows, (row) =>
                              Fx.Tuple.make(row.key, row.value),
                            ),
                          ),
                        encode: (value) =>
                          Fx.Array.map(Fx.Record.toEntries(value), (pair) => ({
                            key: pair[0],
                            value: pair[1],
                          })),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field.schema),
                    Fx.SchemaTransformation.transform({
                      decode: ({ entry: content }) => content,
                      encode: (content) => ({
                        entry: content,
                      }),
                    }),
                  ),
                ),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessPointResult: content }) => content,
          encode: (content) => ({
            GetAccessPointResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointConfigurationForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointConfigurationForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
  requestFields: {
    params: GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointConfigurationForObjectLambdaRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointConfigurationForObjectLambdaResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointConfigurationForObjectLambdaResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointConfigurationForObjectLambdaResult.mapFields(
          Fx.Struct.evolve({
            Configuration: (field) =>
              Schema.optionalKey(
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    CloudWatchMetricsEnabled: (field) =>
                      Schema.optionalKey(
                        Schema.toCodecStringTree(field.schema),
                      ),
                    AllowedFeatures: (field) =>
                      Schema.optionalKey(
                        Schema.Union([
                          Schema.Struct({
                            AllowedFeature: Schema.ArrayEnsure(
                              field.schema.value,
                            ),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field.schema),
                              Fx.SchemaTransformation.transform({
                                decode: ({ AllowedFeature: content }) =>
                                  content,
                                encode: (content) => ({
                                  AllowedFeature: content,
                                }),
                              }),
                            ),
                          ),
                          Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                            Schema.decodeTo(
                              Schema.Tuple([]),
                              Fx.SchemaTransformation.transform({
                                decode: () => [] as const,
                                encode: () => "",
                              }),
                            ),
                          ),
                        ]),
                      ),
                    TransformationConfigurations: (field) =>
                      Schema.Union([
                        Schema.Struct({
                          TransformationConfiguration: Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                Actions: (field) =>
                                  Schema.Union([
                                    Schema.Struct({
                                      Action: Schema.ArrayEnsure(field.value),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ Action: content }) =>
                                            content,
                                          encode: (content) => ({
                                            Action: content,
                                          }),
                                        }),
                                      ),
                                    ),
                                    Schema.Trim.check(
                                      Schema.isMaxLength(0),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Tuple([]),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => [] as const,
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                  ]),
                                ContentTransformation: (field) =>
                                  field.mapMembers((members) => [members[0]]),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field),
                            Fx.SchemaTransformation.transform({
                              decode: ({
                                TransformationConfiguration: content,
                              }) => content,
                              encode: (content) => ({
                                TransformationConfiguration: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                  }),
                ),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointConfigurationForObjectLambdaResult,
        Fx.SchemaTransformation.transform({
          decode: ({
            GetAccessPointConfigurationForObjectLambdaResult: content,
          }) => content,
          encode: (content) => ({
            GetAccessPointConfigurationForObjectLambdaResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name",
  requestFields: {
    params: GetAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetAccessPointForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointForObjectLambdaRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointForObjectLambdaResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointForObjectLambdaResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointForObjectLambdaResult.mapFields(
          Fx.Struct.evolve({
            PublicAccessBlockConfiguration: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      BlockPublicAcls: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      IgnorePublicAcls: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      BlockPublicPolicy: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      RestrictPublicBuckets: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ]),
              ),
            Alias: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointForObjectLambdaResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessPointForObjectLambdaResult: content }) => content,
          encode: (content) => ({
            GetAccessPointForObjectLambdaResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicy",
  method: "GET",
  path: "/v20180820/accesspoint/:Name/policy",
  requestFields: {
    params: GetAccessPointPolicyRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: GetAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointPolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointPolicyResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointPolicyResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointPolicyResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointPolicyResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessPointPolicyResult: content }) => content,
          encode: (content) => ({
            GetAccessPointPolicyResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointPolicyForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicyForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name/policy",
  requestFields: {
    params: GetAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointPolicyForObjectLambdaRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointPolicyForObjectLambdaResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointPolicyForObjectLambdaResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointPolicyForObjectLambdaResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointPolicyForObjectLambdaResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessPointPolicyForObjectLambdaResult: content }) =>
            content,
          encode: (content) => ({
            GetAccessPointPolicyForObjectLambdaResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointPolicyStatusOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicyStatus",
  method: "GET",
  path: "/v20180820/accesspoint/:Name/policyStatus",
  requestFields: {
    params: GetAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointPolicyStatusRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointPolicyStatusResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointPolicyStatusResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointPolicyStatusResult.mapFields(
          Fx.Struct.evolve({
            PolicyStatus: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      IsPublic: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointPolicyStatusResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessPointPolicyStatusResult: content }) => content,
          encode: (content) => ({
            GetAccessPointPolicyStatusResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointPolicyStatusForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetAccessPointPolicyStatusForObjectLambda",
  method: "GET",
  path: "/v20180820/accesspointforobjectlambda/:Name/policyStatus",
  requestFields: {
    params: GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetAccessPointPolicyStatusForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointPolicyStatusForObjectLambdaRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointPolicyStatusForObjectLambdaResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointPolicyStatusForObjectLambdaResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointPolicyStatusForObjectLambdaResult.mapFields(
          Fx.Struct.evolve({
            PolicyStatus: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      IsPublic: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointPolicyStatusForObjectLambdaResult,
        Fx.SchemaTransformation.transform({
          decode: ({
            GetAccessPointPolicyStatusForObjectLambdaResult: content,
          }) => content,
          encode: (content) => ({
            GetAccessPointPolicyStatusForObjectLambdaResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getAccessPointScopeOperation = {
  name: "GetAccessPointScope",
  method: "GET",
  path: "/v20180820/accesspoint/:Name/scope",
  requestFields: {
    params: GetAccessPointScopeRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: GetAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetAccessPointScopeRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccessPointScopeResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetAccessPointScopeResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetAccessPointScopeResult.mapFields(
          Fx.Struct.evolve({
            Scope: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      Prefixes: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              Prefix: Schema.ArrayEnsure(field.schema.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ Prefix: content }) => content,
                                  encode: (content) => ({
                                    Prefix: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                      Permissions: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              Permission: Schema.ArrayEnsure(
                                field.schema.value,
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ Permission: content }) => content,
                                  encode: (content) => ({
                                    Permission: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetAccessPointScopeResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccessPointScopeResult: content }) => content,
          encode: (content) => ({
            GetAccessPointScopeResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucket",
  method: "GET",
  path: "/v20180820/bucket/:Bucket",
  requestFields: {
    params: GetBucketRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetBucketRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetBucketResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketResult.mapFields(
          Fx.Struct.evolve({
            PublicAccessBlockEnabled: (field) =>
              Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetBucketResult: content }) => content,
          encode: (content) => ({
            GetBucketResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketLifecycleConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketLifecycleConfiguration",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/lifecycleconfiguration",
  requestFields: {
    params: GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: GetBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetBucketLifecycleConfigurationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetBucketLifecycleConfigurationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketLifecycleConfigurationResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketLifecycleConfigurationResult.mapFields(
          Fx.Struct.evolve({
            Rules: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Rule: Schema.ArrayEnsure(
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Expiration: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    Days: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    ExpiredObjectDeleteMarker: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          Filter: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    And: (field) =>
                                      Schema.optionalKey(
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field.schema),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.schema.mapFields(
                                            Fx.Struct.evolve({
                                              Tags: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Struct({
                                                      member:
                                                        Schema.ArrayEnsure(
                                                          field.schema.value,
                                                        ),
                                                    }).pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: ({
                                                              member: content,
                                                            }) => content,
                                                            encode: (
                                                              content,
                                                            ) => ({
                                                              member: content,
                                                            }),
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    Schema.Trim.check(
                                                      Schema.isMaxLength(0),
                                                    ).pipe(
                                                      Schema.decodeTo(
                                                        Schema.Tuple([]),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () =>
                                                              [] as const,
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                  ]),
                                                ),
                                              ObjectSizeGreaterThan: (field) =>
                                                Schema.optionalKey(
                                                  Schema.toCodecStringTree(
                                                    field.schema,
                                                  ),
                                                ),
                                              ObjectSizeLessThan: (field) =>
                                                Schema.optionalKey(
                                                  Schema.toCodecStringTree(
                                                    field.schema,
                                                  ),
                                                ),
                                            }),
                                          ),
                                        ]),
                                      ),
                                    ObjectSizeGreaterThan: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    ObjectSizeLessThan: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          Transitions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  Transition: Schema.ArrayEnsure(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema.value),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.value.mapFields(
                                        Fx.Struct.evolve({
                                          Days: (field) =>
                                            Schema.optionalKey(
                                              Schema.toCodecStringTree(
                                                field.schema,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ Transition: content }) =>
                                        content,
                                      encode: (content) => ({
                                        Transition: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          NoncurrentVersionTransitions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  NoncurrentVersionTransition:
                                    Schema.ArrayEnsure(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema.value),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.value.mapFields(
                                          Fx.Struct.evolve({
                                            NoncurrentDays: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({
                                        NoncurrentVersionTransition: content,
                                      }) => content,
                                      encode: (content) => ({
                                        NoncurrentVersionTransition: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          NoncurrentVersionExpiration: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    NoncurrentDays: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                    NewerNoncurrentVersions: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                          AbortIncompleteMultipartUpload: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema.mapFields(
                                  Fx.Struct.evolve({
                                    DaysAfterInitiation: (field) =>
                                      Schema.optionalKey(
                                        Schema.toCodecStringTree(field.schema),
                                      ),
                                  }),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Rule: content }) => content,
                        encode: (content) => ({
                          Rule: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketLifecycleConfigurationResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetBucketLifecycleConfigurationResult: content }) =>
            content,
          encode: (content) => ({
            GetBucketLifecycleConfigurationResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketPolicy",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/policy",
  requestFields: {
    params: GetBucketPolicyRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetBucketPolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetBucketPolicyResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketPolicyResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketPolicyResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketPolicyResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetBucketPolicyResult: content }) => content,
          encode: (content) => ({
            GetBucketPolicyResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketReplicationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketReplication",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/replication",
  requestFields: {
    params: GetBucketReplicationRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetBucketReplicationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetBucketReplicationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketReplicationResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketReplicationResult.mapFields(
          Fx.Struct.evolve({
            ReplicationConfiguration: (field) =>
              Schema.optionalKey(
                field.schema.mapFields(
                  Fx.Struct.evolve({
                    Rules: (field) =>
                      Schema.Union([
                        Schema.Struct({
                          Rule: Schema.ArrayEnsure(
                            field.value.mapFields(
                              Fx.Struct.evolve({
                                Priority: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                Filter: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          And: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Literal("").pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () => ({}),
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                field.schema.mapFields(
                                                  Fx.Struct.evolve({
                                                    Tags: (field) =>
                                                      Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Struct({
                                                            member:
                                                              Schema.ArrayEnsure(
                                                                field.schema
                                                                  .value,
                                                              ),
                                                          }).pipe(
                                                            Schema.decodeTo(
                                                              Schema.toType(
                                                                field.schema,
                                                              ),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: ({
                                                                    member:
                                                                      content,
                                                                  }) => content,
                                                                  encode: (
                                                                    content,
                                                                  ) => ({
                                                                    member:
                                                                      content,
                                                                  }),
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                          Schema.Trim.check(
                                                            Schema.isMaxLength(
                                                              0,
                                                            ),
                                                          ).pipe(
                                                            Schema.decodeTo(
                                                              Schema.Tuple([]),
                                                              Fx.SchemaTransformation.transform(
                                                                {
                                                                  decode: () =>
                                                                    [] as const,
                                                                  encode: () =>
                                                                    "",
                                                                },
                                                              ),
                                                            ),
                                                          ),
                                                        ]),
                                                      ),
                                                  }),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                                SourceSelectionCriteria: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema,
                                    ]),
                                  ),
                                Destination: (field) =>
                                  field.mapFields(
                                    Fx.Struct.evolve({
                                      ReplicationTime: (field) =>
                                        Schema.optionalKey(
                                          field.schema.mapFields(
                                            Fx.Struct.evolve({
                                              Time: (field) =>
                                                Schema.Union([
                                                  Schema.Literal("").pipe(
                                                    Schema.decodeTo(
                                                      Schema.toType(field),
                                                      Fx.SchemaTransformation.transform(
                                                        {
                                                          decode: () => ({}),
                                                          encode: () => "",
                                                        },
                                                      ),
                                                    ),
                                                  ),
                                                  field.mapFields(
                                                    Fx.Struct.evolve({
                                                      Minutes: (field) =>
                                                        Schema.optionalKey(
                                                          Schema.toCodecStringTree(
                                                            field.schema,
                                                          ),
                                                        ),
                                                    }),
                                                  ),
                                                ]),
                                            }),
                                          ),
                                        ),
                                      EncryptionConfiguration: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema,
                                          ]),
                                        ),
                                      Metrics: (field) =>
                                        Schema.optionalKey(
                                          field.schema.mapFields(
                                            Fx.Struct.evolve({
                                              EventThreshold: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema.mapFields(
                                                      Fx.Struct.evolve({
                                                        Minutes: (field) =>
                                                          Schema.optionalKey(
                                                            Schema.toCodecStringTree(
                                                              field.schema,
                                                            ),
                                                          ),
                                                      }),
                                                    ),
                                                  ]),
                                                ),
                                            }),
                                          ),
                                        ),
                                    }),
                                  ),
                              }),
                            ),
                          ),
                        }).pipe(
                          Schema.decodeTo(
                            Schema.toType(field),
                            Fx.SchemaTransformation.transform({
                              decode: ({ Rule: content }) => content,
                              encode: (content) => ({
                                Rule: content,
                              }),
                            }),
                          ),
                        ),
                        Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                          Schema.decodeTo(
                            Schema.Tuple([]),
                            Fx.SchemaTransformation.transform({
                              decode: () => [] as const,
                              encode: () => "",
                            }),
                          ),
                        ),
                      ]),
                  }),
                ),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketReplicationResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetBucketReplicationResult: content }) => content,
          encode: (content) => ({
            GetBucketReplicationResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketTagging",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/tagging",
  requestFields: {
    params: GetBucketTaggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetBucketTaggingRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetBucketTaggingResult: GetBucketTaggingResult.mapFields(
        Fx.Struct.evolve({
          TagSet: (field) =>
            Schema.Union([
              Schema.Struct({
                member: Schema.ArrayEnsure(field.value),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ member: content }) => content,
                    encode: (content) => ({
                      member: content,
                    }),
                  }),
                ),
              ),
              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                Schema.decodeTo(
                  Schema.Tuple([]),
                  Fx.SchemaTransformation.transform({
                    decode: () => [] as const,
                    encode: () => "",
                  }),
                ),
              ),
            ]),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetBucketTaggingResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetBucketTaggingResult: content }) => content,
          encode: (content) => ({
            GetBucketTaggingResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getBucketVersioningOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetBucketVersioning",
  method: "GET",
  path: "/v20180820/bucket/:Bucket/versioning",
  requestFields: {
    params: GetBucketVersioningRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: GetBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetBucketVersioningRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetBucketVersioningResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetBucketVersioningResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetBucketVersioningResult.pipe(
          Schema.encodeKeys({
            MFADelete: "MfaDelete",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetBucketVersioningResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetBucketVersioningResult: content }) => content,
          encode: (content) => ({
            GetBucketVersioningResult: content,
          }),
        }),
      ),
    ),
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
    query: GetDataAccessRequest.mapFields(
      Fx.Struct.pick([
        "Target",
        "Permission",
        "TargetType",
        "DurationSeconds",
        "Privilege",
        "AuditContext",
      ]),
    ).pipe(
      Schema.encodeKeys({
        Target: "target",
        Permission: "permission",
        TargetType: "targetType",
        DurationSeconds: "durationSeconds",
        Privilege: "privilege",
        AuditContext: "auditContext",
      }),
    ),
    headers: GetDataAccessRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetDataAccessRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetDataAccessResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetDataAccessResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetDataAccessResult.mapFields(
          Fx.Struct.evolve({
            Credentials: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
            Grantee: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema,
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetDataAccessResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetDataAccessResult: content }) => content,
          encode: (content) => ({
            GetDataAccessResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getJobTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetJobTagging",
  method: "GET",
  path: "/v20180820/jobs/:JobId/tagging",
  requestFields: {
    params: GetJobTaggingRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: GetJobTaggingRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetJobTaggingRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetJobTaggingResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetJobTaggingResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetJobTaggingResult.mapFields(
          Fx.Struct.evolve({
            Tags: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    member: Schema.ArrayEnsure(field.schema.value),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ member: content }) => content,
                        encode: (content) => ({
                          member: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetJobTaggingResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetJobTaggingResult: content }) => content,
          encode: (content) => ({
            GetJobTaggingResult: content,
          }),
        }),
      ),
    ),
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
    params: GetMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetMultiRegionAccessPointRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetMultiRegionAccessPointRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetMultiRegionAccessPointResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetMultiRegionAccessPointResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetMultiRegionAccessPointResult.mapFields(
          Fx.Struct.evolve({
            AccessPoint: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      PublicAccessBlock: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                BlockPublicAcls: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                IgnorePublicAcls: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                BlockPublicPolicy: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                                RestrictPublicBuckets: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      Regions: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              Region: Schema.ArrayEnsure(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema.value),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema.value,
                                ]),
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ Region: content }) => content,
                                  encode: (content) => ({
                                    Region: content,
                                  }),
                                }),
                              ),
                            ),
                            Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                              Schema.decodeTo(
                                Schema.Tuple([]),
                                Fx.SchemaTransformation.transform({
                                  decode: () => [] as const,
                                  encode: () => "",
                                }),
                              ),
                            ),
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetMultiRegionAccessPointResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetMultiRegionAccessPointResult: content }) => content,
          encode: (content) => ({
            GetMultiRegionAccessPointResult: content,
          }),
        }),
      ),
    ),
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
    params: GetMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetMultiRegionAccessPointPolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetMultiRegionAccessPointPolicyResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetMultiRegionAccessPointPolicyResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetMultiRegionAccessPointPolicyResult.mapFields(
          Fx.Struct.evolve({
            Policy: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      Established: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema,
                          ]),
                        ),
                      Proposed: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema,
                          ]),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetMultiRegionAccessPointPolicyResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetMultiRegionAccessPointPolicyResult: content }) =>
            content,
          encode: (content) => ({
            GetMultiRegionAccessPointPolicyResult: content,
          }),
        }),
      ),
    ),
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
    params: GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: GetMultiRegionAccessPointPolicyStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetMultiRegionAccessPointPolicyStatusRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetMultiRegionAccessPointPolicyStatusResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetMultiRegionAccessPointPolicyStatusResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetMultiRegionAccessPointPolicyStatusResult.mapFields(
          Fx.Struct.evolve({
            Established: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Literal("").pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: () => ({}),
                        encode: () => "",
                      }),
                    ),
                  ),
                  field.schema.mapFields(
                    Fx.Struct.evolve({
                      IsPublic: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetMultiRegionAccessPointPolicyStatusResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetMultiRegionAccessPointPolicyStatusResult: content }) =>
            content,
          encode: (content) => ({
            GetMultiRegionAccessPointPolicyStatusResult: content,
          }),
        }),
      ),
    ),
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
    params: GetMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["Mrap"]),
    ),
    headers: GetMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetMultiRegionAccessPointRoutesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetMultiRegionAccessPointRoutesResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetMultiRegionAccessPointRoutesResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetMultiRegionAccessPointRoutesResult.mapFields(
          Fx.Struct.evolve({
            Routes: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Route: Schema.ArrayEnsure(
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          TrafficDialPercentage: (field) =>
                            Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Route: content }) => content,
                        encode: (content) => ({
                          Route: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetMultiRegionAccessPointRoutesResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetMultiRegionAccessPointRoutesResult: content }) =>
            content,
          encode: (content) => ({
            GetMultiRegionAccessPointRoutesResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getPublicAccessBlockOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetPublicAccessBlock",
  method: "GET",
  path: "/v20180820/configuration/publicAccessBlock",
  requestFields: {
    headers: GetPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetPublicAccessBlockRequest,
  output: awsRestXmlOutput(
    GetPublicAccessBlockOutput.mapFields(
      Fx.Struct.evolve({
        PublicAccessBlockConfiguration: (field) =>
          Schema.optionalKey(
            Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(field.schema),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              field.schema.mapFields(
                Fx.Struct.evolve({
                  BlockPublicAcls: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  IgnorePublicAcls: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  BlockPublicPolicy: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  RestrictPublicBuckets: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                }),
              ),
            ]),
          ),
      }),
    ),
  ),
  errors: [s3ControlErrors.NoSuchPublicAccessBlockConfiguration],
} as const;

const getStorageLensConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetStorageLensConfiguration",
  method: "GET",
  path: "/v20180820/storagelens/:ConfigId",
  requestFields: {
    params: GetStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: GetStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetStorageLensConfigurationRequest,
  output: awsRestXmlOutput(
    GetStorageLensConfigurationResult.mapFields(
      Fx.Struct.evolve({
        StorageLensConfiguration: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                AccountLevel: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      ActivityMetrics: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                IsEnabled: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      BucketLevel: (field) =>
                        Schema.Union([
                          Schema.Literal("").pipe(
                            Schema.decodeTo(
                              Schema.toType(field),
                              Fx.SchemaTransformation.transform({
                                decode: () => ({}),
                                encode: () => "",
                              }),
                            ),
                          ),
                          field.mapFields(
                            Fx.Struct.evolve({
                              ActivityMetrics: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsEnabled: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              PrefixLevel: (field) =>
                                Schema.optionalKey(
                                  field.schema.mapFields(
                                    Fx.Struct.evolve({
                                      StorageMetrics: (field) =>
                                        Schema.Union([
                                          Schema.Literal("").pipe(
                                            Schema.decodeTo(
                                              Schema.toType(field),
                                              Fx.SchemaTransformation.transform(
                                                {
                                                  decode: () => ({}),
                                                  encode: () => "",
                                                },
                                              ),
                                            ),
                                          ),
                                          field.mapFields(
                                            Fx.Struct.evolve({
                                              IsEnabled: (field) =>
                                                Schema.optionalKey(
                                                  Schema.toCodecStringTree(
                                                    field.schema,
                                                  ),
                                                ),
                                              SelectionCriteria: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema.mapFields(
                                                      Fx.Struct.evolve({
                                                        MaxDepth: (field) =>
                                                          Schema.optionalKey(
                                                            Schema.toCodecStringTree(
                                                              field.schema,
                                                            ),
                                                          ),
                                                        MinStorageBytesPercentage:
                                                          (field) =>
                                                            Schema.optionalKey(
                                                              Schema.toCodecStringTree(
                                                                field.schema,
                                                              ),
                                                            ),
                                                      }),
                                                    ),
                                                  ]),
                                                ),
                                            }),
                                          ),
                                        ]),
                                    }),
                                  ),
                                ),
                              AdvancedCostOptimizationMetrics: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsEnabled: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              AdvancedDataProtectionMetrics: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsEnabled: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              DetailedStatusCodesMetrics: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsEnabled: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                              AdvancedPerformanceMetrics: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Literal("").pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: () => ({}),
                                          encode: () => "",
                                        }),
                                      ),
                                    ),
                                    field.schema.mapFields(
                                      Fx.Struct.evolve({
                                        IsEnabled: (field) =>
                                          Schema.optionalKey(
                                            Schema.toCodecStringTree(
                                              field.schema,
                                            ),
                                          ),
                                      }),
                                    ),
                                  ]),
                                ),
                            }),
                          ),
                        ]),
                      AdvancedCostOptimizationMetrics: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                IsEnabled: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      AdvancedDataProtectionMetrics: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                IsEnabled: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      DetailedStatusCodesMetrics: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                IsEnabled: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      AdvancedPerformanceMetrics: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                IsEnabled: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      StorageLensGroupLevel: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal("").pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: () => ({}),
                                  encode: () => "",
                                }),
                              ),
                            ),
                            field.schema.mapFields(
                              Fx.Struct.evolve({
                                SelectionCriteria: (field) =>
                                  Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal("").pipe(
                                        Schema.decodeTo(
                                          Schema.toType(field.schema),
                                          Fx.SchemaTransformation.transform({
                                            decode: () => ({}),
                                            encode: () => "",
                                          }),
                                        ),
                                      ),
                                      field.schema.mapFields(
                                        Fx.Struct.evolve({
                                          Include: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  Arn: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          Arn: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          Arn: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                          Exclude: (field) =>
                                            Schema.optionalKey(
                                              Schema.Union([
                                                Schema.Struct({
                                                  Arn: Schema.ArrayEnsure(
                                                    field.schema.value,
                                                  ),
                                                }).pipe(
                                                  Schema.decodeTo(
                                                    Schema.toType(field.schema),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: ({
                                                          Arn: content,
                                                        }) => content,
                                                        encode: (content) => ({
                                                          Arn: content,
                                                        }),
                                                      },
                                                    ),
                                                  ),
                                                ),
                                                Schema.Trim.check(
                                                  Schema.isMaxLength(0),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Tuple([]),
                                                    Fx.SchemaTransformation.transform(
                                                      {
                                                        decode: () =>
                                                          [] as const,
                                                        encode: () => "",
                                                      },
                                                    ),
                                                  ),
                                                ),
                                              ]),
                                            ),
                                        }),
                                      ),
                                    ]),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                    }),
                  ),
                Include: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          Buckets: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  Arn: Schema.ArrayEnsure(field.schema.value),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ Arn: content }) => content,
                                      encode: (content) => ({
                                        Arn: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Regions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  Region: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ Region: content }) => content,
                                      encode: (content) => ({
                                        Region: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                Exclude: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          Buckets: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  Arn: Schema.ArrayEnsure(field.schema.value),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ Arn: content }) => content,
                                      encode: (content) => ({
                                        Arn: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                          Regions: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Struct({
                                  Region: Schema.ArrayEnsure(
                                    field.schema.value,
                                  ),
                                }).pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: ({ Region: content }) => content,
                                      encode: (content) => ({
                                        Region: content,
                                      }),
                                    }),
                                  ),
                                ),
                                Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                  Schema.decodeTo(
                                    Schema.Tuple([]),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => [] as const,
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                              ]),
                            ),
                        }),
                      ),
                    ]),
                  ),
                DataExport: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          S3BucketDestination: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  Encryption: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema
                                          .mapFields(
                                            Fx.Struct.evolve({
                                              SSES3: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema,
                                                  ]),
                                                ),
                                            }),
                                          )
                                          .pipe(
                                            Schema.encodeKeys({
                                              SSES3: "SSE-S3",
                                              SSEKMS: "SSE-KMS",
                                            }),
                                          ),
                                      ]),
                                    ),
                                }),
                              ),
                            ),
                          CloudWatchMetrics: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  IsEnabled: (field) =>
                                    Schema.toCodecStringTree(field),
                                }),
                              ),
                            ),
                          StorageLensTableDestination: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  IsEnabled: (field) =>
                                    Schema.toCodecStringTree(field),
                                  Encryption: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema
                                          .mapFields(
                                            Fx.Struct.evolve({
                                              SSES3: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema,
                                                  ]),
                                                ),
                                            }),
                                          )
                                          .pipe(
                                            Schema.encodeKeys({
                                              SSES3: "SSE-S3",
                                              SSEKMS: "SSE-KMS",
                                            }),
                                          ),
                                      ]),
                                    ),
                                }),
                              ),
                            ),
                        }),
                      ),
                    ]),
                  ),
                ExpandedPrefixesDataExport: (field) =>
                  Schema.optionalKey(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.schema),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.schema.mapFields(
                        Fx.Struct.evolve({
                          S3BucketDestination: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  Encryption: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema
                                          .mapFields(
                                            Fx.Struct.evolve({
                                              SSES3: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema,
                                                  ]),
                                                ),
                                            }),
                                          )
                                          .pipe(
                                            Schema.encodeKeys({
                                              SSES3: "SSE-S3",
                                              SSEKMS: "SSE-KMS",
                                            }),
                                          ),
                                      ]),
                                    ),
                                }),
                              ),
                            ),
                          StorageLensTableDestination: (field) =>
                            Schema.optionalKey(
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  IsEnabled: (field) =>
                                    Schema.toCodecStringTree(field),
                                  Encryption: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema
                                          .mapFields(
                                            Fx.Struct.evolve({
                                              SSES3: (field) =>
                                                Schema.optionalKey(
                                                  Schema.Union([
                                                    Schema.Literal("").pipe(
                                                      Schema.decodeTo(
                                                        Schema.toType(
                                                          field.schema,
                                                        ),
                                                        Fx.SchemaTransformation.transform(
                                                          {
                                                            decode: () => ({}),
                                                            encode: () => "",
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    field.schema,
                                                  ]),
                                                ),
                                            }),
                                          )
                                          .pipe(
                                            Schema.encodeKeys({
                                              SSES3: "SSE-S3",
                                              SSEKMS: "SSE-KMS",
                                            }),
                                          ),
                                      ]),
                                    ),
                                }),
                              ),
                            ),
                        }),
                      ),
                    ]),
                  ),
                IsEnabled: (field) => Schema.toCodecStringTree(field),
              }),
            ),
          ),
      }),
    ),
  ),
  errors: [],
} as const;

const getStorageLensConfigurationTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetStorageLensConfigurationTagging",
  method: "GET",
  path: "/v20180820/storagelens/:ConfigId/tagging",
  requestFields: {
    params: GetStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: GetStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetStorageLensConfigurationTaggingRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetStorageLensConfigurationTaggingResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(GetStorageLensConfigurationTaggingResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        GetStorageLensConfigurationTaggingResult.mapFields(
          Fx.Struct.evolve({
            Tags: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Tag: Schema.ArrayEnsure(field.schema.value),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Tag: content }) => content,
                        encode: (content) => ({
                          Tag: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        GetStorageLensConfigurationTaggingResult,
        Fx.SchemaTransformation.transform({
          decode: ({ GetStorageLensConfigurationTaggingResult: content }) =>
            content,
          encode: (content) => ({
            GetStorageLensConfigurationTaggingResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getStorageLensGroupOperation = {
  hostPrefix: "{AccountId}.",
  name: "GetStorageLensGroup",
  method: "GET",
  path: "/v20180820/storagelensgroup/:Name",
  requestFields: {
    params: GetStorageLensGroupRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: GetStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: GetStorageLensGroupRequest,
  output: awsRestXmlOutput(
    GetStorageLensGroupResult.mapFields(
      Fx.Struct.evolve({
        StorageLensGroup: (field) =>
          Schema.optionalKey(
            field.schema.mapFields(
              Fx.Struct.evolve({
                Filter: (field) =>
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.mapFields(
                      Fx.Struct.evolve({
                        MatchAnyPrefix: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                Prefix: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ Prefix: content }) => content,
                                    encode: (content) => ({
                                      Prefix: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MatchAnySuffix: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                Suffix: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ Suffix: content }) => content,
                                    encode: (content) => ({
                                      Suffix: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MatchAnyTag: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                Tag: Schema.ArrayEnsure(field.schema.value),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ Tag: content }) => content,
                                    encode: (content) => ({
                                      Tag: content,
                                    }),
                                  }),
                                ),
                              ),
                              Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                Schema.decodeTo(
                                  Schema.Tuple([]),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => [] as const,
                                    encode: () => "",
                                  }),
                                ),
                              ),
                            ]),
                          ),
                        MatchObjectAge: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  DaysGreaterThan: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                  DaysLessThan: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        MatchObjectSize: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  BytesGreaterThan: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                  BytesLessThan: (field) =>
                                    Schema.optionalKey(
                                      Schema.toCodecStringTree(field.schema),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        And: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  MatchAnyPrefix: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          Prefix: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ Prefix: content }) =>
                                                content,
                                              encode: (content) => ({
                                                Prefix: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MatchAnySuffix: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          Suffix: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ Suffix: content }) =>
                                                content,
                                              encode: (content) => ({
                                                Suffix: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MatchAnyTag: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          Tag: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ Tag: content }) =>
                                                content,
                                              encode: (content) => ({
                                                Tag: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MatchObjectAge: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.mapFields(
                                          Fx.Struct.evolve({
                                            DaysGreaterThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                            DaysLessThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  MatchObjectSize: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.mapFields(
                                          Fx.Struct.evolve({
                                            BytesGreaterThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                            BytesLessThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                        Or: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Literal("").pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: () => ({}),
                                    encode: () => "",
                                  }),
                                ),
                              ),
                              field.schema.mapFields(
                                Fx.Struct.evolve({
                                  MatchAnyPrefix: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          Prefix: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ Prefix: content }) =>
                                                content,
                                              encode: (content) => ({
                                                Prefix: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MatchAnySuffix: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          Suffix: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ Suffix: content }) =>
                                                content,
                                              encode: (content) => ({
                                                Suffix: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MatchAnyTag: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Struct({
                                          Tag: Schema.ArrayEnsure(
                                            field.schema.value,
                                          ),
                                        }).pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: ({ Tag: content }) =>
                                                content,
                                              encode: (content) => ({
                                                Tag: content,
                                              }),
                                            }),
                                          ),
                                        ),
                                        Schema.Trim.check(
                                          Schema.isMaxLength(0),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Tuple([]),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => [] as const,
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                      ]),
                                    ),
                                  MatchObjectAge: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.mapFields(
                                          Fx.Struct.evolve({
                                            DaysGreaterThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                            DaysLessThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                  MatchObjectSize: (field) =>
                                    Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.mapFields(
                                          Fx.Struct.evolve({
                                            BytesGreaterThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                            BytesLessThan: (field) =>
                                              Schema.optionalKey(
                                                Schema.toCodecStringTree(
                                                  field.schema,
                                                ),
                                              ),
                                          }),
                                        ),
                                      ]),
                                    ),
                                }),
                              ),
                            ]),
                          ),
                      }),
                    ),
                  ]),
              }),
            ),
          ),
      }),
    ),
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
    query: ListAccessGrantsRequest.mapFields(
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
      Schema.encodeKeys({
        GrantScope: "grantscope",
        GranteeType: "granteetype",
        ApplicationArn: "application_arn",
        NextToken: "nextToken",
        MaxResults: "maxResults",
        Permission: "permission",
        GranteeIdentifier: "granteeidentifier",
      }),
    ),
    headers: ListAccessGrantsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListAccessGrantsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAccessGrantsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListAccessGrantsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListAccessGrantsResult.mapFields(
          Fx.Struct.evolve({
            AccessGrantsList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessGrant: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value.mapFields(
                          Fx.Struct.evolve({
                            Grantee: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema,
                                ]),
                              ),
                            AccessGrantsLocationConfiguration: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema,
                                ]),
                              ),
                          }),
                        ),
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessGrant: content }) => content,
                        encode: (content) => ({
                          AccessGrant: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListAccessGrantsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAccessGrantsResult: content }) => content,
          encode: (content) => ({
            ListAccessGrantsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListAccessGrantsInstancesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: ListAccessGrantsInstancesRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListAccessGrantsInstancesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAccessGrantsInstancesResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListAccessGrantsInstancesResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListAccessGrantsInstancesResult.mapFields(
          Fx.Struct.evolve({
            AccessGrantsInstancesList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessGrantsInstance: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value,
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessGrantsInstance: content }) => content,
                        encode: (content) => ({
                          AccessGrantsInstance: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListAccessGrantsInstancesResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAccessGrantsInstancesResult: content }) => content,
          encode: (content) => ({
            ListAccessGrantsInstancesResult: content,
          }),
        }),
      ),
    ),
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
    query: ListAccessGrantsLocationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "LocationScope"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        LocationScope: "locationscope",
      }),
    ),
    headers: ListAccessGrantsLocationsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListAccessGrantsLocationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAccessGrantsLocationsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListAccessGrantsLocationsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListAccessGrantsLocationsResult.mapFields(
          Fx.Struct.evolve({
            AccessGrantsLocationsList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessGrantsLocation: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value,
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessGrantsLocation: content }) => content,
                        encode: (content) => ({
                          AccessGrantsLocation: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListAccessGrantsLocationsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAccessGrantsLocationsResult: content }) => content,
          encode: (content) => ({
            ListAccessGrantsLocationsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListAccessPointsRequest.mapFields(
      Fx.Struct.pick([
        "NextToken",
        "Bucket",
        "MaxResults",
        "DataSourceType",
        "DataSourceId",
      ]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        Bucket: "bucket",
        MaxResults: "maxResults",
        DataSourceType: "dataSourceType",
        DataSourceId: "dataSourceId",
      }),
    ),
    headers: ListAccessPointsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListAccessPointsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAccessPointsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListAccessPointsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListAccessPointsResult.mapFields(
          Fx.Struct.evolve({
            AccessPointList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessPoint: Schema.ArrayEnsure(field.schema.value),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessPoint: content }) => content,
                        encode: (content) => ({
                          AccessPoint: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListAccessPointsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAccessPointsResult: content }) => content,
          encode: (content) => ({
            ListAccessPointsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListAccessPointsForDirectoryBucketsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "DirectoryBucket"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        DirectoryBucket: "directoryBucket",
      }),
    ),
    headers: ListAccessPointsForDirectoryBucketsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListAccessPointsForDirectoryBucketsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAccessPointsForDirectoryBucketsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListAccessPointsForDirectoryBucketsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListAccessPointsForDirectoryBucketsResult.mapFields(
          Fx.Struct.evolve({
            AccessPointList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessPoint: Schema.ArrayEnsure(field.schema.value),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessPoint: content }) => content,
                        encode: (content) => ({
                          AccessPoint: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListAccessPointsForDirectoryBucketsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAccessPointsForDirectoryBucketsResult: content }) =>
            content,
          encode: (content) => ({
            ListAccessPointsForDirectoryBucketsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListAccessPointsForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: ListAccessPointsForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListAccessPointsForObjectLambdaRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListAccessPointsForObjectLambdaResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListAccessPointsForObjectLambdaResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListAccessPointsForObjectLambdaResult.mapFields(
          Fx.Struct.evolve({
            ObjectLambdaAccessPointList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    ObjectLambdaAccessPoint: Schema.ArrayEnsure(
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          Alias: (field) =>
                            Schema.optionalKey(
                              Schema.Union([
                                Schema.Literal("").pipe(
                                  Schema.decodeTo(
                                    Schema.toType(field.schema),
                                    Fx.SchemaTransformation.transform({
                                      decode: () => ({}),
                                      encode: () => "",
                                    }),
                                  ),
                                ),
                                field.schema,
                              ]),
                            ),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ ObjectLambdaAccessPoint: content }) =>
                          content,
                        encode: (content) => ({
                          ObjectLambdaAccessPoint: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListAccessPointsForObjectLambdaResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListAccessPointsForObjectLambdaResult: content }) =>
            content,
          encode: (content) => ({
            ListAccessPointsForObjectLambdaResult: content,
          }),
        }),
      ),
    ),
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
    query: ListCallerAccessGrantsRequest.mapFields(
      Fx.Struct.pick([
        "GrantScope",
        "NextToken",
        "MaxResults",
        "AllowedByApplication",
      ]),
    ).pipe(
      Schema.encodeKeys({
        GrantScope: "grantscope",
        NextToken: "nextToken",
        MaxResults: "maxResults",
        AllowedByApplication: "allowedByApplication",
      }),
    ),
    headers: ListCallerAccessGrantsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListCallerAccessGrantsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListCallerAccessGrantsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListCallerAccessGrantsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListCallerAccessGrantsResult.mapFields(
          Fx.Struct.evolve({
            CallerAccessGrantsList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessGrant: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value,
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessGrant: content }) => content,
                        encode: (content) => ({
                          AccessGrant: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListCallerAccessGrantsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListCallerAccessGrantsResult: content }) => content,
          encode: (content) => ({
            ListCallerAccessGrantsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListJobsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "JobStatuses", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        JobStatuses: "jobStatuses",
        MaxResults: "maxResults",
      }),
    ),
    headers: ListJobsRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListJobsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListJobsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListJobsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListJobsResult.mapFields(
          Fx.Struct.evolve({
            Jobs: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    member: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value.mapFields(
                          Fx.Struct.evolve({
                            Priority: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            ProgressSummary: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema.mapFields(
                                    Fx.Struct.evolve({
                                      TotalNumberOfTasks: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      NumberOfTasksSucceeded: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      NumberOfTasksFailed: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      Timers: (field) =>
                                        Schema.optionalKey(
                                          Schema.Union([
                                            Schema.Literal("").pipe(
                                              Schema.decodeTo(
                                                Schema.toType(field.schema),
                                                Fx.SchemaTransformation.transform(
                                                  {
                                                    decode: () => ({}),
                                                    encode: () => "",
                                                  },
                                                ),
                                              ),
                                            ),
                                            field.schema.mapFields(
                                              Fx.Struct.evolve({
                                                ElapsedTimeInActiveSeconds: (
                                                  field,
                                                ) =>
                                                  Schema.optionalKey(
                                                    Schema.toCodecStringTree(
                                                      field.schema,
                                                    ),
                                                  ),
                                              }),
                                            ),
                                          ]),
                                        ),
                                    }),
                                  ),
                                ]),
                              ),
                          }),
                        ),
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ member: content }) => content,
                        encode: (content) => ({
                          member: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListJobsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListJobsResult: content }) => content,
          encode: (content) => ({
            ListJobsResult: content,
          }),
        }),
      ),
    ),
  ),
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
    query: ListMultiRegionAccessPointsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: ListMultiRegionAccessPointsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListMultiRegionAccessPointsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListMultiRegionAccessPointsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListMultiRegionAccessPointsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListMultiRegionAccessPointsResult.mapFields(
          Fx.Struct.evolve({
            AccessPoints: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    AccessPoint: Schema.ArrayEnsure(
                      Schema.Union([
                        Schema.Literal("").pipe(
                          Schema.decodeTo(
                            Schema.toType(field.schema.value),
                            Fx.SchemaTransformation.transform({
                              decode: () => ({}),
                              encode: () => "",
                            }),
                          ),
                        ),
                        field.schema.value.mapFields(
                          Fx.Struct.evolve({
                            PublicAccessBlock: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Literal("").pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => ({}),
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                  field.schema.mapFields(
                                    Fx.Struct.evolve({
                                      BlockPublicAcls: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      IgnorePublicAcls: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      BlockPublicPolicy: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                      RestrictPublicBuckets: (field) =>
                                        Schema.optionalKey(
                                          Schema.toCodecStringTree(
                                            field.schema,
                                          ),
                                        ),
                                    }),
                                  ),
                                ]),
                              ),
                            Regions: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Struct({
                                    Region: Schema.ArrayEnsure(
                                      Schema.Union([
                                        Schema.Literal("").pipe(
                                          Schema.decodeTo(
                                            Schema.toType(field.schema.value),
                                            Fx.SchemaTransformation.transform({
                                              decode: () => ({}),
                                              encode: () => "",
                                            }),
                                          ),
                                        ),
                                        field.schema.value,
                                      ]),
                                    ),
                                  }).pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: ({ Region: content }) =>
                                          content,
                                        encode: (content) => ({
                                          Region: content,
                                        }),
                                      }),
                                    ),
                                  ),
                                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                                    Schema.decodeTo(
                                      Schema.Tuple([]),
                                      Fx.SchemaTransformation.transform({
                                        decode: () => [] as const,
                                        encode: () => "",
                                      }),
                                    ),
                                  ),
                                ]),
                              ),
                          }),
                        ),
                      ]),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ AccessPoint: content }) => content,
                        encode: (content) => ({
                          AccessPoint: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListMultiRegionAccessPointsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListMultiRegionAccessPointsResult: content }) => content,
          encode: (content) => ({
            ListMultiRegionAccessPointsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListRegionalBucketsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
    headers: ListRegionalBucketsRequest.mapFields(
      Fx.Struct.pick(["OutpostId", "AccountId"]),
    ).pipe(
      Schema.encodeKeys({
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
  input: ListRegionalBucketsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListRegionalBucketsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListRegionalBucketsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListRegionalBucketsResult.mapFields(
          Fx.Struct.evolve({
            RegionalBucketList: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    RegionalBucket: Schema.ArrayEnsure(
                      field.schema.value.mapFields(
                        Fx.Struct.evolve({
                          PublicAccessBlockEnabled: (field) =>
                            Schema.toCodecStringTree(field),
                        }),
                      ),
                    ),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ RegionalBucket: content }) => content,
                        encode: (content) => ({
                          RegionalBucket: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListRegionalBucketsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListRegionalBucketsResult: content }) => content,
          encode: (content) => ({
            ListRegionalBucketsResult: content,
          }),
        }),
      ),
    ),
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
    query: ListStorageLensConfigurationsRequest.mapFields(
      Fx.Struct.pick(["NextToken"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
      }),
    ),
    headers: ListStorageLensConfigurationsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListStorageLensConfigurationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListStorageLensConfigurationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListStorageLensConfigurationsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListStorageLensConfigurationsResult.mapFields(
          Fx.Struct.evolve({
            StorageLensConfigurationList: (field) =>
              Schema.optionalKey(
                Schema.ArrayEnsure(
                  field.schema.value.mapFields(
                    Fx.Struct.evolve({
                      IsEnabled: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                    }),
                  ),
                ),
              ),
          }),
        ).pipe(
          Schema.encodeKeys({
            StorageLensConfigurationList: "StorageLensConfiguration",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListStorageLensConfigurationsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListStorageLensConfigurationResult: content }) => content,
          encode: (content) => ({
            ListStorageLensConfigurationResult: content,
          }),
        }),
      ),
    ),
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
    query: ListStorageLensGroupsRequest.mapFields(
      Fx.Struct.pick(["NextToken"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nextToken",
      }),
    ),
    headers: ListStorageLensGroupsRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListStorageLensGroupsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListStorageLensGroupsResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListStorageLensGroupsResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListStorageLensGroupsResult.mapFields(
          Fx.Struct.evolve({
            StorageLensGroupList: (field) =>
              Schema.optionalKey(Schema.ArrayEnsure(field.schema.value)),
          }),
        ).pipe(
          Schema.encodeKeys({
            StorageLensGroupList: "StorageLensGroup",
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListStorageLensGroupsResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListStorageLensGroupsResult: content }) => content,
          encode: (content) => ({
            ListStorageLensGroupsResult: content,
          }),
        }),
      ),
    ),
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
    params: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    headers: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: ListTagsForResourceRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTagsForResourceResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListTagsForResourceResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListTagsForResourceResult.mapFields(
          Fx.Struct.evolve({
            Tags: (field) =>
              Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    Tag: Schema.ArrayEnsure(field.schema.value),
                  }).pipe(
                    Schema.decodeTo(
                      Schema.toType(field.schema),
                      Fx.SchemaTransformation.transform({
                        decode: ({ Tag: content }) => content,
                        encode: (content) => ({
                          Tag: content,
                        }),
                      }),
                    ),
                  ),
                  Schema.Trim.check(Schema.isMaxLength(0)).pipe(
                    Schema.decodeTo(
                      Schema.Tuple([]),
                      Fx.SchemaTransformation.transform({
                        decode: () => [] as const,
                        encode: () => "",
                      }),
                    ),
                  ),
                ]),
              ),
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListTagsForResourceResult,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTagsForResourceResult: content }) => content,
          encode: (content) => ({
            ListTagsForResourceResult: content,
          }),
        }),
      ),
    ),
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
    headers: PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutAccessGrantsInstanceResourcePolicyRequest.mapFields(
      Fx.Struct.pick(["Policy", "Organization"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutAccessGrantsInstanceResourcePolicyRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Policy: value.Policy,
                Organization: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Organization),
                    (_field) => _field,
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: PutAccessGrantsInstanceResourcePolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      PutAccessGrantsInstanceResourcePolicyResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(PutAccessGrantsInstanceResourcePolicyResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        PutAccessGrantsInstanceResourcePolicyResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        PutAccessGrantsInstanceResourcePolicyResult,
        Fx.SchemaTransformation.transform({
          decode: ({ PutAccessGrantsInstanceResourcePolicyResult: content }) =>
            content,
          encode: (content) => ({
            PutAccessGrantsInstanceResourcePolicyResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const putAccessPointConfigurationForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessPointConfigurationForObjectLambda",
  method: "PUT",
  path: "/v20180820/accesspointforobjectlambda/:Name/configuration",
  requestFields: {
    params: PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutAccessPointConfigurationForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Configuration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutAccessPointConfigurationForObjectLambdaRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Configuration: {
                  SupportingAccessPoint:
                    value.Configuration.SupportingAccessPoint,
                  CloudWatchMetricsEnabled: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Configuration.CloudWatchMetricsEnabled,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  AllowedFeatures: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.Configuration.AllowedFeatures,
                      ),
                      (_field) => ({
                        AllowedFeature: Fx.Array.map(_field, (item) => item),
                      }),
                    ),
                  ),
                  TransformationConfigurations: {
                    TransformationConfiguration: Fx.Array.map(
                      value.Configuration.TransformationConfigurations,
                      (item) => ({
                        Actions: {
                          Action: Fx.Array.map(item.Actions, (item) => item),
                        },
                        ContentTransformation: Fx.Match.value(
                          item.ContentTransformation,
                        ).pipe(
                          Fx.Match.when(
                            { AwsLambda: Fx.Match.any },
                            (variant) => ({
                              AwsLambda: {
                                FunctionArn: variant.AwsLambda.FunctionArn,
                                FunctionPayload: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      variant.AwsLambda.FunctionPayload,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              },
                            }),
                          ),
                          Fx.Match.exhaustive,
                        ),
                      }),
                    ),
                  },
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutAccessPointConfigurationForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putAccessPointPolicyOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessPointPolicy",
  method: "PUT",
  path: "/v20180820/accesspoint/:Name/policy",
  requestFields: {
    params: PutAccessPointPolicyRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: PutAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutAccessPointPolicyRequest.mapFields(Fx.Struct.pick(["Policy"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutAccessPointPolicyRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Policy: value.Policy,
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutAccessPointPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putAccessPointPolicyForObjectLambdaOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutAccessPointPolicyForObjectLambda",
  method: "PUT",
  path: "/v20180820/accesspointforobjectlambda/:Name/policy",
  requestFields: {
    params: PutAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Name"]),
    ),
    headers: PutAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutAccessPointPolicyForObjectLambdaRequest.mapFields(
      Fx.Struct.pick(["Policy"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutAccessPointPolicyForObjectLambdaRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Policy: value.Policy,
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutAccessPointPolicyForObjectLambdaRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putAccessPointScopeOperation = {
  name: "PutAccessPointScope",
  method: "PUT",
  path: "/v20180820/accesspoint/:Name/scope",
  requestFields: {
    params: PutAccessPointScopeRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: PutAccessPointScopeRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutAccessPointScopeRequest.mapFields(Fx.Struct.pick(["Scope"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutAccessPointScopeRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Scope: {
                  Prefixes: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Scope.Prefixes),
                      (_field) => ({
                        Prefix: Fx.Array.map(_field, (item) => item),
                      }),
                    ),
                  ),
                  Permissions: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.Scope.Permissions),
                      (_field) => ({
                        Permission: Fx.Array.map(_field, (item) => item),
                      }),
                    ),
                  ),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutAccessPointScopeRequest,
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
    params: PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["Bucket"]),
    ),
    headers: PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutBucketLifecycleConfigurationRequest.mapFields(
      Fx.Struct.pick(["LifecycleConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            Fx.Option.match(
              Fx.Option.fromUndefinedOr(value.LifecycleConfiguration),
              {
                onNone: () => "",
                onSome: (payload) =>
                  xmlRequestWriter.build({
                    LifecycleConfiguration: {
                      "@_xmlns":
                        "http://awss3control.amazonaws.com/doc/2018-08-20/",
                      Rules: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(payload.Rules),
                          (_field) => ({
                            Rule: Fx.Array.map(_field, (item) => ({
                              Expiration: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Expiration),
                                  (_field) => ({
                                    Date: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.Date),
                                        (_field) => _field,
                                      ),
                                    ),
                                    Days: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.Days),
                                        (_field) => _field,
                                      ),
                                    ),
                                    ExpiredObjectDeleteMarker:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ExpiredObjectDeleteMarker,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                  }),
                                ),
                              ),
                              ID: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.ID),
                                  (_field) => _field,
                                ),
                              ),
                              Filter: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Filter),
                                  (_field) => ({
                                    Prefix: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.Prefix,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    Tag: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.Tag),
                                        (_field) => ({
                                          Key: _field.Key,
                                          Value: _field.Value,
                                        }),
                                      ),
                                    ),
                                    And: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.And),
                                        (_field) => ({
                                          Prefix: Fx.Option.getOrUndefined(
                                            Fx.Option.map(
                                              Fx.Option.fromUndefinedOr(
                                                _field.Prefix,
                                              ),
                                              (_field) => _field,
                                            ),
                                          ),
                                          Tags: Fx.Option.getOrUndefined(
                                            Fx.Option.map(
                                              Fx.Option.fromUndefinedOr(
                                                _field.Tags,
                                              ),
                                              (_field) => ({
                                                member: Fx.Array.map(
                                                  _field,
                                                  (item) => ({
                                                    Key: item.Key,
                                                    Value: item.Value,
                                                  }),
                                                ),
                                              }),
                                            ),
                                          ),
                                          ObjectSizeGreaterThan:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.ObjectSizeGreaterThan,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                          ObjectSizeLessThan:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  _field.ObjectSizeLessThan,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                        }),
                                      ),
                                    ),
                                    ObjectSizeGreaterThan:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectSizeGreaterThan,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                    ObjectSizeLessThan:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.ObjectSizeLessThan,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                  }),
                                ),
                              ),
                              Status: item.Status,
                              Transitions: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(item.Transitions),
                                  (_field) => ({
                                    Transition: Fx.Array.map(
                                      _field,
                                      (item) => ({
                                        Date: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              item.Date,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                        Days: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              item.Days,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                        StorageClass: Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              item.StorageClass,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                      }),
                                    ),
                                  }),
                                ),
                              ),
                              NoncurrentVersionTransitions:
                                Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      item.NoncurrentVersionTransitions,
                                    ),
                                    (_field) => ({
                                      NoncurrentVersionTransition: Fx.Array.map(
                                        _field,
                                        (item) => ({
                                          NoncurrentDays:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.NoncurrentDays,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                          StorageClass:
                                            Fx.Option.getOrUndefined(
                                              Fx.Option.map(
                                                Fx.Option.fromUndefinedOr(
                                                  item.StorageClass,
                                                ),
                                                (_field) => _field,
                                              ),
                                            ),
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              NoncurrentVersionExpiration:
                                Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      item.NoncurrentVersionExpiration,
                                    ),
                                    (_field) => ({
                                      NoncurrentDays: Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.NoncurrentDays,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                      NewerNoncurrentVersions:
                                        Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _field.NewerNoncurrentVersions,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                    }),
                                  ),
                                ),
                              AbortIncompleteMultipartUpload:
                                Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      item.AbortIncompleteMultipartUpload,
                                    ),
                                    (_field) => ({
                                      DaysAfterInitiation:
                                        Fx.Option.getOrUndefined(
                                          Fx.Option.map(
                                            Fx.Option.fromUndefinedOr(
                                              _field.DaysAfterInitiation,
                                            ),
                                            (_field) => _field,
                                          ),
                                        ),
                                    }),
                                  ),
                                ),
                            })),
                          }),
                        ),
                      ),
                    },
                  }),
              },
            ),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutBucketLifecycleConfigurationRequest,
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
    params: PutBucketPolicyRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketPolicyRequest.mapFields(
      Fx.Struct.pick(["ConfirmRemoveSelfBucketAccess", "AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        ConfirmRemoveSelfBucketAccess:
          "x-amz-confirm-remove-self-bucket-access",
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutBucketPolicyRequest.mapFields(Fx.Struct.pick(["Policy"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutBucketPolicyRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Policy: value.Policy,
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutBucketPolicyRequest,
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
    params: PutBucketReplicationRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutBucketReplicationRequest.mapFields(
      Fx.Struct.pick(["ReplicationConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ReplicationConfiguration: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Role: value.ReplicationConfiguration.Role,
                Rules: {
                  Rule: Fx.Array.map(
                    value.ReplicationConfiguration.Rules,
                    (item) => ({
                      ID: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.ID),
                          (_field) => _field,
                        ),
                      ),
                      Priority: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.Priority),
                          (_field) => _field,
                        ),
                      ),
                      Prefix: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.Prefix),
                          (_field) => _field,
                        ),
                      ),
                      Filter: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(item.Filter),
                          (_field) => ({
                            Prefix: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Prefix),
                                (_field) => _field,
                              ),
                            ),
                            Tag: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.Tag),
                                (_field) => ({
                                  Key: _field.Key,
                                  Value: _field.Value,
                                }),
                              ),
                            ),
                            And: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.And),
                                (_field) => ({
                                  Prefix: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Prefix),
                                      (_field) => _field,
                                    ),
                                  ),
                                  Tags: Fx.Option.getOrUndefined(
                                    Fx.Option.map(
                                      Fx.Option.fromUndefinedOr(_field.Tags),
                                      (_field) => ({
                                        member: Fx.Array.map(
                                          _field,
                                          (item) => ({
                                            Key: item.Key,
                                            Value: item.Value,
                                          }),
                                        ),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                      Status: item.Status,
                      SourceSelectionCriteria: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.SourceSelectionCriteria,
                          ),
                          (_field) => ({
                            SseKmsEncryptedObjects: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.SseKmsEncryptedObjects,
                                ),
                                (_field) => ({
                                  Status: _field.Status,
                                }),
                              ),
                            ),
                            ReplicaModifications: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(
                                  _field.ReplicaModifications,
                                ),
                                (_field) => ({
                                  Status: _field.Status,
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                      ExistingObjectReplication: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.ExistingObjectReplication,
                          ),
                          (_field) => ({
                            Status: _field.Status,
                          }),
                        ),
                      ),
                      Destination: {
                        Account: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Destination.Account),
                            (_field) => _field,
                          ),
                        ),
                        Bucket: item.Destination.Bucket,
                        ReplicationTime: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.Destination.ReplicationTime,
                            ),
                            (_field) => ({
                              Status: _field.Status,
                              Time: {
                                Minutes: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.Time.Minutes,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              },
                            }),
                          ),
                        ),
                        AccessControlTranslation: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.Destination.AccessControlTranslation,
                            ),
                            (_field) => ({
                              Owner: _field.Owner,
                            }),
                          ),
                        ),
                        EncryptionConfiguration: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.Destination.EncryptionConfiguration,
                            ),
                            (_field) => ({
                              ReplicaKmsKeyID: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ReplicaKmsKeyID,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                        Metrics: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Destination.Metrics),
                            (_field) => ({
                              Status: _field.Status,
                              EventThreshold: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.EventThreshold,
                                  ),
                                  (_field) => ({
                                    Minutes: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.Minutes,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                        StorageClass: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.Destination.StorageClass,
                            ),
                            (_field) => _field,
                          ),
                        ),
                      },
                      DeleteMarkerReplication: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            item.DeleteMarkerReplication,
                          ),
                          (_field) => ({
                            Status: _field.Status,
                          }),
                        ),
                      ),
                      Bucket: item.Bucket,
                    }),
                  ),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutBucketReplicationRequest,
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
    params: PutBucketTaggingRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutBucketTaggingRequest.mapFields(Fx.Struct.pick(["Tagging"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              Tagging: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                TagSet: {
                  member: Fx.Array.map(value.Tagging.TagSet, (item) => ({
                    Key: item.Key,
                    Value: item.Value,
                  })),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutBucketTaggingRequest,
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
    params: PutBucketVersioningRequest.mapFields(Fx.Struct.pick(["Bucket"])),
    headers: PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["AccountId", "MFA"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
        MFA: "x-amz-mfa",
      }),
    ),
    payload: PutBucketVersioningRequest.mapFields(
      Fx.Struct.pick(["VersioningConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              VersioningConfiguration: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                MfaDelete: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.VersioningConfiguration.MFADelete,
                    ),
                    (_field) => _field,
                  ),
                ),
                Status: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.VersioningConfiguration.Status,
                    ),
                    (_field) => _field,
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutBucketVersioningRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putJobTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutJobTagging",
  method: "PUT",
  path: "/v20180820/jobs/:JobId/tagging",
  requestFields: {
    params: PutJobTaggingRequest.mapFields(Fx.Struct.pick(["JobId"])),
    headers: PutJobTaggingRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutJobTaggingRequest.mapFields(Fx.Struct.pick(["Tags"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutJobTaggingRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Tags: {
                  member: Fx.Array.map(value.Tags, (item) => ({
                    Key: item.Key,
                    Value: item.Value,
                  })),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutJobTaggingRequest,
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
    headers: PutMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutMultiRegionAccessPointPolicyRequest.mapFields(
      Fx.Struct.pick(["Details", "ClientToken"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutMultiRegionAccessPointPolicyRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                ClientToken: value.ClientToken,
                Details: {
                  Name: value.Details.Name,
                  Policy: value.Details.Policy,
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: PutMultiRegionAccessPointPolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      PutMultiRegionAccessPointPolicyResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(PutMultiRegionAccessPointPolicyResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        PutMultiRegionAccessPointPolicyResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        PutMultiRegionAccessPointPolicyResult,
        Fx.SchemaTransformation.transform({
          decode: ({ PutMultiRegionAccessPointPolicyResult: content }) =>
            content,
          encode: (content) => ({
            PutMultiRegionAccessPointPolicyResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const putPublicAccessBlockOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutPublicAccessBlock",
  method: "PUT",
  path: "/v20180820/configuration/publicAccessBlock",
  requestFields: {
    headers: PutPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutPublicAccessBlockRequest.mapFields(
      Fx.Struct.pick(["PublicAccessBlockConfiguration"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PublicAccessBlockConfiguration: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                BlockPublicAcls: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration.BlockPublicAcls,
                    ),
                    (_field) => _field,
                  ),
                ),
                IgnorePublicAcls: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration.IgnorePublicAcls,
                    ),
                    (_field) => _field,
                  ),
                ),
                BlockPublicPolicy: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration.BlockPublicPolicy,
                    ),
                    (_field) => _field,
                  ),
                ),
                RestrictPublicBuckets: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.PublicAccessBlockConfiguration
                        .RestrictPublicBuckets,
                    ),
                    (_field) => _field,
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutPublicAccessBlockRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putStorageLensConfigurationOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutStorageLensConfiguration",
  method: "PUT",
  path: "/v20180820/storagelens/:ConfigId",
  requestFields: {
    params: PutStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: PutStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutStorageLensConfigurationRequest.mapFields(
      Fx.Struct.pick(["StorageLensConfiguration", "Tags"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutStorageLensConfigurationRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                StorageLensConfiguration: {
                  Id: value.StorageLensConfiguration.Id,
                  AccountLevel: {
                    ActivityMetrics: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensConfiguration.AccountLevel
                            .ActivityMetrics,
                        ),
                        (_field) => ({
                          IsEnabled: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.IsEnabled),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    BucketLevel: {
                      ActivityMetrics: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            value.StorageLensConfiguration.AccountLevel
                              .BucketLevel.ActivityMetrics,
                          ),
                          (_field) => ({
                            IsEnabled: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.IsEnabled),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      PrefixLevel: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            value.StorageLensConfiguration.AccountLevel
                              .BucketLevel.PrefixLevel,
                          ),
                          (_field) => ({
                            StorageMetrics: {
                              IsEnabled: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.StorageMetrics.IsEnabled,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              SelectionCriteria: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.StorageMetrics.SelectionCriteria,
                                  ),
                                  (_field) => ({
                                    Delimiter: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.Delimiter,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    MaxDepth: Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.MaxDepth,
                                        ),
                                        (_field) => _field,
                                      ),
                                    ),
                                    MinStorageBytesPercentage:
                                      Fx.Option.getOrUndefined(
                                        Fx.Option.map(
                                          Fx.Option.fromUndefinedOr(
                                            _field.MinStorageBytesPercentage,
                                          ),
                                          (_field) => _field,
                                        ),
                                      ),
                                  }),
                                ),
                              ),
                            },
                          }),
                        ),
                      ),
                      AdvancedCostOptimizationMetrics: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            value.StorageLensConfiguration.AccountLevel
                              .BucketLevel.AdvancedCostOptimizationMetrics,
                          ),
                          (_field) => ({
                            IsEnabled: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.IsEnabled),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      AdvancedDataProtectionMetrics: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            value.StorageLensConfiguration.AccountLevel
                              .BucketLevel.AdvancedDataProtectionMetrics,
                          ),
                          (_field) => ({
                            IsEnabled: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.IsEnabled),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      DetailedStatusCodesMetrics: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            value.StorageLensConfiguration.AccountLevel
                              .BucketLevel.DetailedStatusCodesMetrics,
                          ),
                          (_field) => ({
                            IsEnabled: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.IsEnabled),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                      AdvancedPerformanceMetrics: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(
                            value.StorageLensConfiguration.AccountLevel
                              .BucketLevel.AdvancedPerformanceMetrics,
                          ),
                          (_field) => ({
                            IsEnabled: Fx.Option.getOrUndefined(
                              Fx.Option.map(
                                Fx.Option.fromUndefinedOr(_field.IsEnabled),
                                (_field) => _field,
                              ),
                            ),
                          }),
                        ),
                      ),
                    },
                    AdvancedCostOptimizationMetrics: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensConfiguration.AccountLevel
                            .AdvancedCostOptimizationMetrics,
                        ),
                        (_field) => ({
                          IsEnabled: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.IsEnabled),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    AdvancedDataProtectionMetrics: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensConfiguration.AccountLevel
                            .AdvancedDataProtectionMetrics,
                        ),
                        (_field) => ({
                          IsEnabled: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.IsEnabled),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    DetailedStatusCodesMetrics: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensConfiguration.AccountLevel
                            .DetailedStatusCodesMetrics,
                        ),
                        (_field) => ({
                          IsEnabled: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.IsEnabled),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    AdvancedPerformanceMetrics: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensConfiguration.AccountLevel
                            .AdvancedPerformanceMetrics,
                        ),
                        (_field) => ({
                          IsEnabled: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.IsEnabled),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    StorageLensGroupLevel: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensConfiguration.AccountLevel
                            .StorageLensGroupLevel,
                        ),
                        (_field) => ({
                          SelectionCriteria: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.SelectionCriteria,
                              ),
                              (_field) => ({
                                Include: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Include),
                                    (_field) => ({
                                      Arn: Fx.Array.map(_field, (item) => item),
                                    }),
                                  ),
                                ),
                                Exclude: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(_field.Exclude),
                                    (_field) => ({
                                      Arn: Fx.Array.map(_field, (item) => item),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                  Include: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration.Include,
                      ),
                      (_field) => ({
                        Buckets: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Buckets),
                            (_field) => ({
                              Arn: Fx.Array.map(_field, (item) => item),
                            }),
                          ),
                        ),
                        Regions: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Regions),
                            (_field) => ({
                              Region: Fx.Array.map(_field, (item) => item),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  Exclude: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration.Exclude,
                      ),
                      (_field) => ({
                        Buckets: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Buckets),
                            (_field) => ({
                              Arn: Fx.Array.map(_field, (item) => item),
                            }),
                          ),
                        ),
                        Regions: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.Regions),
                            (_field) => ({
                              Region: Fx.Array.map(_field, (item) => item),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  DataExport: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration.DataExport,
                      ),
                      (_field) => ({
                        S3BucketDestination: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.S3BucketDestination,
                            ),
                            (_field) => ({
                              Format: _field.Format,
                              OutputSchemaVersion: _field.OutputSchemaVersion,
                              AccountId: _field.AccountId,
                              Arn: _field.Arn,
                              Prefix: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Prefix),
                                  (_field) => _field,
                                ),
                              ),
                              Encryption: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Encryption),
                                  (_field) => ({
                                    "SSE-S3": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.SSES3),
                                        (_field) => ({}),
                                      ),
                                    ),
                                    "SSE-KMS": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.SSEKMS,
                                        ),
                                        (_field) => ({
                                          KeyId: _field.KeyId,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                        CloudWatchMetrics: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(_field.CloudWatchMetrics),
                            (_field) => ({
                              IsEnabled: _field.IsEnabled,
                            }),
                          ),
                        ),
                        StorageLensTableDestination: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.StorageLensTableDestination,
                            ),
                            (_field) => ({
                              IsEnabled: _field.IsEnabled,
                              Encryption: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Encryption),
                                  (_field) => ({
                                    "SSE-S3": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.SSES3),
                                        (_field) => ({}),
                                      ),
                                    ),
                                    "SSE-KMS": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.SSEKMS,
                                        ),
                                        (_field) => ({
                                          KeyId: _field.KeyId,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  ExpandedPrefixesDataExport: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration
                          .ExpandedPrefixesDataExport,
                      ),
                      (_field) => ({
                        S3BucketDestination: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.S3BucketDestination,
                            ),
                            (_field) => ({
                              Format: _field.Format,
                              OutputSchemaVersion: _field.OutputSchemaVersion,
                              AccountId: _field.AccountId,
                              Arn: _field.Arn,
                              Prefix: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Prefix),
                                  (_field) => _field,
                                ),
                              ),
                              Encryption: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Encryption),
                                  (_field) => ({
                                    "SSE-S3": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.SSES3),
                                        (_field) => ({}),
                                      ),
                                    ),
                                    "SSE-KMS": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.SSEKMS,
                                        ),
                                        (_field) => ({
                                          KeyId: _field.KeyId,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                        StorageLensTableDestination: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              _field.StorageLensTableDestination,
                            ),
                            (_field) => ({
                              IsEnabled: _field.IsEnabled,
                              Encryption: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Encryption),
                                  (_field) => ({
                                    "SSE-S3": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(_field.SSES3),
                                        (_field) => ({}),
                                      ),
                                    ),
                                    "SSE-KMS": Fx.Option.getOrUndefined(
                                      Fx.Option.map(
                                        Fx.Option.fromUndefinedOr(
                                          _field.SSEKMS,
                                        ),
                                        (_field) => ({
                                          KeyId: _field.KeyId,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                      }),
                    ),
                  ),
                  IsEnabled: value.StorageLensConfiguration.IsEnabled,
                  AwsOrg: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration.AwsOrg,
                      ),
                      (_field) => ({
                        Arn: _field.Arn,
                      }),
                    ),
                  ),
                  StorageLensArn: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration.StorageLensArn,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  PrefixDelimiter: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensConfiguration.PrefixDelimiter,
                      ),
                      (_field) => _field,
                    ),
                  ),
                },
                Tags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Tags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: item.Key,
                        Value: item.Value,
                      })),
                    }),
                  ),
                ),
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutStorageLensConfigurationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [],
} as const;

const putStorageLensConfigurationTaggingOperation = {
  hostPrefix: "{AccountId}.",
  name: "PutStorageLensConfigurationTagging",
  method: "PUT",
  path: "/v20180820/storagelens/:ConfigId/tagging",
  requestFields: {
    params: PutStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["ConfigId"]),
    ),
    headers: PutStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: PutStorageLensConfigurationTaggingRequest.mapFields(
      Fx.Struct.pick(["Tags"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              PutStorageLensConfigurationTaggingRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Tags: {
                  Tag: Fx.Array.map(value.Tags, (item) => ({
                    Key: item.Key,
                    Value: item.Value,
                  })),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: PutStorageLensConfigurationTaggingRequest,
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
    params: SubmitMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["Mrap"]),
    ),
    headers: SubmitMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: SubmitMultiRegionAccessPointRoutesRequest.mapFields(
      Fx.Struct.pick(["RouteUpdates"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              SubmitMultiRegionAccessPointRoutesRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                RouteUpdates: {
                  Route: Fx.Array.map(value.RouteUpdates, (item) => ({
                    Bucket: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.Bucket),
                        (_field) => _field,
                      ),
                    ),
                    Region: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(item.Region),
                        (_field) => _field,
                      ),
                    ),
                    TrafficDialPercentage: item.TrafficDialPercentage,
                  })),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
  },
  input: SubmitMultiRegionAccessPointRoutesRequest,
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
    params: TagResourceRequest.mapFields(Fx.Struct.pick(["ResourceArn"])),
    headers: TagResourceRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: TagResourceRequest.mapFields(Fx.Struct.pick(["Tags"]))
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              TagResourceRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                Tags: {
                  Tag: Fx.Array.map(value.Tags, (item) => ({
                    Key: item.Key,
                    Value: item.Value,
                  })),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: TagResourceRequest,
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
    params: UntagResourceRequest.mapFields(Fx.Struct.pick(["ResourceArn"])),
    query: UntagResourceRequest.mapFields(Fx.Struct.pick(["TagKeys"])).pipe(
      Schema.encodeKeys({
        TagKeys: "tagKeys",
      }),
    ),
    headers: UntagResourceRequest.mapFields(Fx.Struct.pick(["AccountId"])).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: UntagResourceRequest,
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
    params: UpdateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccessGrantsLocationId"]),
    ),
    headers: UpdateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: UpdateAccessGrantsLocationRequest.mapFields(
      Fx.Struct.pick(["IAMRoleArn"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateAccessGrantsLocationRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                IAMRoleArn: value.IAMRoleArn,
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: UpdateAccessGrantsLocationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateAccessGrantsLocationResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(UpdateAccessGrantsLocationResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        UpdateAccessGrantsLocationResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        UpdateAccessGrantsLocationResult,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateAccessGrantsLocationResult: content }) => content,
          encode: (content) => ({
            UpdateAccessGrantsLocationResult: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const updateJobPriorityOperation = {
  hostPrefix: "{AccountId}.",
  name: "UpdateJobPriority",
  method: "POST",
  path: "/v20180820/jobs/:JobId/priority",
  requestFields: {
    params: UpdateJobPriorityRequest.mapFields(Fx.Struct.pick(["JobId"])),
    query: UpdateJobPriorityRequest.mapFields(
      Fx.Struct.pick(["Priority"]),
    ).pipe(
      Schema.encodeKeys({
        Priority: "priority",
      }),
    ),
    headers: UpdateJobPriorityRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: UpdateJobPriorityRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateJobPriorityResult: UpdateJobPriorityResult.mapFields(
        Fx.Struct.evolve({
          Priority: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        UpdateJobPriorityResult,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateJobPriorityResult: content }) => content,
          encode: (content) => ({
            UpdateJobPriorityResult: content,
          }),
        }),
      ),
    ),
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
    params: UpdateJobStatusRequest.mapFields(Fx.Struct.pick(["JobId"])),
    query: UpdateJobStatusRequest.mapFields(
      Fx.Struct.pick(["StatusUpdateReason", "RequestedJobStatus"]),
    ).pipe(
      Schema.encodeKeys({
        StatusUpdateReason: "statusUpdateReason",
        RequestedJobStatus: "requestedJobStatus",
      }),
    ),
    headers: UpdateJobStatusRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
  },
  input: UpdateJobStatusRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateJobStatusResult: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(UpdateJobStatusResult),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        UpdateJobStatusResult,
      ]),
    }).pipe(
      Schema.decodeTo(
        UpdateJobStatusResult,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateJobStatusResult: content }) => content,
          encode: (content) => ({
            UpdateJobStatusResult: content,
          }),
        }),
      ),
    ),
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
    params: UpdateStorageLensGroupRequest.mapFields(Fx.Struct.pick(["Name"])),
    headers: UpdateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["AccountId"]),
    ).pipe(
      Schema.encodeKeys({
        AccountId: "x-amz-account-id",
      }),
    ),
    payload: UpdateStorageLensGroupRequest.mapFields(
      Fx.Struct.pick(["StorageLensGroup"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateStorageLensGroupRequest: {
                "@_xmlns": "http://awss3control.amazonaws.com/doc/2018-08-20/",
                StorageLensGroup: {
                  Name: value.StorageLensGroup.Name,
                  Filter: {
                    MatchAnyPrefix: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchAnyPrefix,
                        ),
                        (_field) => ({
                          Prefix: Fx.Array.map(_field, (item) => item),
                        }),
                      ),
                    ),
                    MatchAnySuffix: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchAnySuffix,
                        ),
                        (_field) => ({
                          Suffix: Fx.Array.map(_field, (item) => item),
                        }),
                      ),
                    ),
                    MatchAnyTag: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchAnyTag,
                        ),
                        (_field) => ({
                          Tag: Fx.Array.map(_field, (item) => ({
                            Key: item.Key,
                            Value: item.Value,
                          })),
                        }),
                      ),
                    ),
                    MatchObjectAge: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchObjectAge,
                        ),
                        (_field) => ({
                          DaysGreaterThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.DaysGreaterThan),
                              (_field) => _field,
                            ),
                          ),
                          DaysLessThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.DaysLessThan),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    MatchObjectSize: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.MatchObjectSize,
                        ),
                        (_field) => ({
                          BytesGreaterThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(
                                _field.BytesGreaterThan,
                              ),
                              (_field) => _field,
                            ),
                          ),
                          BytesLessThan: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.BytesLessThan),
                              (_field) => _field,
                            ),
                          ),
                        }),
                      ),
                    ),
                    And: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.And,
                        ),
                        (_field) => ({
                          MatchAnyPrefix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyPrefix),
                              (_field) => ({
                                Prefix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnySuffix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnySuffix),
                              (_field) => ({
                                Suffix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnyTag: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyTag),
                              (_field) => ({
                                Tag: Fx.Array.map(_field, (item) => ({
                                  Key: item.Key,
                                  Value: item.Value,
                                })),
                              }),
                            ),
                          ),
                          MatchObjectAge: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectAge),
                              (_field) => ({
                                DaysGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                DaysLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          MatchObjectSize: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectSize),
                              (_field) => ({
                                BytesGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                BytesLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                    Or: Fx.Option.getOrUndefined(
                      Fx.Option.map(
                        Fx.Option.fromUndefinedOr(
                          value.StorageLensGroup.Filter.Or,
                        ),
                        (_field) => ({
                          MatchAnyPrefix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyPrefix),
                              (_field) => ({
                                Prefix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnySuffix: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnySuffix),
                              (_field) => ({
                                Suffix: Fx.Array.map(_field, (item) => item),
                              }),
                            ),
                          ),
                          MatchAnyTag: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchAnyTag),
                              (_field) => ({
                                Tag: Fx.Array.map(_field, (item) => ({
                                  Key: item.Key,
                                  Value: item.Value,
                                })),
                              }),
                            ),
                          ),
                          MatchObjectAge: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectAge),
                              (_field) => ({
                                DaysGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                DaysLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.DaysLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                          MatchObjectSize: Fx.Option.getOrUndefined(
                            Fx.Option.map(
                              Fx.Option.fromUndefinedOr(_field.MatchObjectSize),
                              (_field) => ({
                                BytesGreaterThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesGreaterThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                                BytesLessThan: Fx.Option.getOrUndefined(
                                  Fx.Option.map(
                                    Fx.Option.fromUndefinedOr(
                                      _field.BytesLessThan,
                                    ),
                                    (_field) => _field,
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  },
                  StorageLensGroupArn: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.StorageLensGroup.StorageLensGroupArn,
                      ),
                      (_field) => _field,
                    ),
                  ),
                },
              },
            }),
          ),
          decode: Fx.SchemaGetter.forbidden(() => "Request encoder only"),
        }),
      )
      .pipe(
        HttpApiSchema.asText({
          contentType: "application/xml",
        }),
      ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 204,
  },
  input: UpdateStorageLensGroupRequest,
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
