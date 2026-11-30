import { AwsClient } from "@nomoss/aws";
import { awsRestXmlOutput } from "@nomoss/aws/http-operation";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";
import { XMLBuilder } from "fast-xml-parser";
import {
  ActivateKeySigningKeyRequest,
  ActivateKeySigningKeyResponse,
  AssociateVPCWithHostedZoneRequest,
  AssociateVPCWithHostedZoneResponse,
  ChangeCidrCollectionRequest,
  ChangeCidrCollectionResponse,
  ChangeResourceRecordSetsRequest,
  ChangeResourceRecordSetsResponse,
  ChangeTagsForResourceRequest,
  CidrBlockInUseException,
  CidrCollectionAlreadyExistsException,
  CidrCollectionInUseException,
  CidrCollectionVersionMismatchException,
  ConcurrentModification,
  ConflictingDomainExists,
  ConflictingTypes,
  CreateCidrCollectionRequest,
  CreateCidrCollectionResponse,
  CreateHealthCheckRequest,
  CreateHealthCheckResponse,
  CreateHostedZoneRequest,
  CreateHostedZoneResponse,
  CreateKeySigningKeyRequest,
  CreateKeySigningKeyResponse,
  CreateQueryLoggingConfigRequest,
  CreateQueryLoggingConfigResponse,
  CreateReusableDelegationSetRequest,
  CreateReusableDelegationSetResponse,
  CreateTrafficPolicyInstanceRequest,
  CreateTrafficPolicyInstanceResponse,
  CreateTrafficPolicyRequest,
  CreateTrafficPolicyResponse,
  CreateTrafficPolicyVersionRequest,
  CreateTrafficPolicyVersionResponse,
  CreateVPCAssociationAuthorizationRequest,
  CreateVPCAssociationAuthorizationResponse,
  DeactivateKeySigningKeyRequest,
  DeactivateKeySigningKeyResponse,
  DelegationSetAlreadyCreated,
  DelegationSetAlreadyReusable,
  DelegationSetInUse,
  DelegationSetNotAvailable,
  DelegationSetNotReusable,
  DeleteCidrCollectionRequest,
  DeleteHealthCheckRequest,
  DeleteHostedZoneRequest,
  DeleteHostedZoneResponse,
  DeleteKeySigningKeyRequest,
  DeleteKeySigningKeyResponse,
  DeleteQueryLoggingConfigRequest,
  DeleteReusableDelegationSetRequest,
  DeleteTrafficPolicyInstanceRequest,
  DeleteTrafficPolicyRequest,
  DeleteVPCAssociationAuthorizationRequest,
  DisableHostedZoneDNSSECRequest,
  DisableHostedZoneDNSSECResponse,
  DisassociateVPCFromHostedZoneRequest,
  DisassociateVPCFromHostedZoneResponse,
  DNSSECNotFound,
  EnableHostedZoneDNSSECRequest,
  EnableHostedZoneDNSSECResponse,
  GetAccountLimitRequest,
  GetAccountLimitResponse,
  GetChangeRequest,
  GetChangeResponse,
  GetCheckerIpRangesRequest,
  GetCheckerIpRangesResponse,
  GetDNSSECRequest,
  GetDNSSECResponse,
  GetGeoLocationRequest,
  GetGeoLocationResponse,
  GetHealthCheckCountRequest,
  GetHealthCheckCountResponse,
  GetHealthCheckLastFailureReasonRequest,
  GetHealthCheckLastFailureReasonResponse,
  GetHealthCheckRequest,
  GetHealthCheckResponse,
  GetHealthCheckStatusRequest,
  GetHealthCheckStatusResponse,
  GetHostedZoneCountRequest,
  GetHostedZoneCountResponse,
  GetHostedZoneLimitRequest,
  GetHostedZoneLimitResponse,
  GetHostedZoneRequest,
  GetHostedZoneResponse,
  GetQueryLoggingConfigRequest,
  GetQueryLoggingConfigResponse,
  GetReusableDelegationSetLimitRequest,
  GetReusableDelegationSetLimitResponse,
  GetReusableDelegationSetRequest,
  GetReusableDelegationSetResponse,
  GetTrafficPolicyInstanceCountRequest,
  GetTrafficPolicyInstanceCountResponse,
  GetTrafficPolicyInstanceRequest,
  GetTrafficPolicyInstanceResponse,
  GetTrafficPolicyRequest,
  GetTrafficPolicyResponse,
  HealthCheckAlreadyExists,
  HealthCheckInUse,
  HealthCheckVersionMismatch,
  HostedZoneAlreadyExists,
  HostedZoneNotEmpty,
  HostedZoneNotFound,
  HostedZoneNotPrivate,
  HostedZonePartiallyDelegated,
  IncompatibleVersion,
  InsufficientCloudWatchLogsResourcePolicy,
  InvalidArgument,
  InvalidChangeBatch,
  InvalidDomainName,
  InvalidInput,
  InvalidKeySigningKeyName,
  InvalidKeySigningKeyStatus,
  InvalidKMSArn,
  InvalidPaginationToken,
  InvalidSigningStatus,
  InvalidTrafficPolicyDocument,
  InvalidVPCId,
  KeySigningKeyAlreadyExists,
  KeySigningKeyInParentDSRecord,
  KeySigningKeyInUse,
  KeySigningKeyWithActiveStatusNotFound,
  LastVPCAssociation,
  LimitsExceeded,
  ListCidrBlocksRequest,
  ListCidrBlocksResponse,
  ListCidrCollectionsRequest,
  ListCidrCollectionsResponse,
  ListCidrLocationsRequest,
  ListCidrLocationsResponse,
  ListGeoLocationsRequest,
  ListGeoLocationsResponse,
  ListHealthChecksRequest,
  ListHealthChecksResponse,
  ListHostedZonesByNameRequest,
  ListHostedZonesByNameResponse,
  ListHostedZonesByVPCRequest,
  ListHostedZonesByVPCResponse,
  ListHostedZonesRequest,
  ListHostedZonesResponse,
  ListQueryLoggingConfigsRequest,
  ListQueryLoggingConfigsResponse,
  ListResourceRecordSetsRequest,
  ListResourceRecordSetsResponse,
  ListReusableDelegationSetsRequest,
  ListReusableDelegationSetsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTagsForResourcesRequest,
  ListTagsForResourcesResponse,
  ListTrafficPoliciesRequest,
  ListTrafficPoliciesResponse,
  ListTrafficPolicyInstancesByHostedZoneRequest,
  ListTrafficPolicyInstancesByHostedZoneResponse,
  ListTrafficPolicyInstancesByPolicyRequest,
  ListTrafficPolicyInstancesByPolicyResponse,
  ListTrafficPolicyInstancesRequest,
  ListTrafficPolicyInstancesResponse,
  ListTrafficPolicyVersionsRequest,
  ListTrafficPolicyVersionsResponse,
  ListVPCAssociationAuthorizationsRequest,
  ListVPCAssociationAuthorizationsResponse,
  NoSuchChange,
  NoSuchCidrCollectionException,
  NoSuchCidrLocationException,
  NoSuchCloudWatchLogsLogGroup,
  NoSuchDelegationSet,
  NoSuchGeoLocation,
  NoSuchHealthCheck,
  NoSuchHostedZone,
  NoSuchKeySigningKey,
  NoSuchQueryLoggingConfig,
  NoSuchTrafficPolicy,
  NoSuchTrafficPolicyInstance,
  NotAuthorizedException,
  PriorRequestNotComplete,
  PublicZoneVPCAssociation,
  QueryLoggingConfigAlreadyExists,
  TestDNSAnswerRequest,
  TestDNSAnswerResponse,
  ThrottlingException,
  TooManyHealthChecks,
  TooManyHostedZones,
  TooManyKeySigningKeys,
  TooManyTrafficPolicies,
  TooManyTrafficPolicyInstances,
  TooManyTrafficPolicyVersionsForCurrentPolicy,
  TooManyVPCAssociationAuthorizations,
  TrafficPolicyAlreadyExists,
  TrafficPolicyInstanceAlreadyExists,
  TrafficPolicyInUse,
  UpdateHealthCheckRequest,
  UpdateHealthCheckResponse,
  UpdateHostedZoneCommentRequest,
  UpdateHostedZoneCommentResponse,
  UpdateHostedZoneFeaturesRequest,
  UpdateTrafficPolicyCommentRequest,
  UpdateTrafficPolicyCommentResponse,
  UpdateTrafficPolicyInstanceRequest,
  UpdateTrafficPolicyInstanceResponse,
  VPCAssociationAuthorizationNotFound,
  VPCAssociationNotFound,
} from "./schemas.js";
import { route53Service } from "./service.js";

const route53Errors = {
  ConcurrentModification: {
    name: "ConcurrentModification",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentModification,
  },
  InvalidInput: {
    name: "InvalidInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInput,
  },
  InvalidKeySigningKeyStatus: {
    name: "InvalidKeySigningKeyStatus",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidKeySigningKeyStatus,
  },
  InvalidKMSArn: {
    name: "InvalidKMSArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidKMSArn,
  },
  InvalidSigningStatus: {
    name: "InvalidSigningStatus",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSigningStatus,
  },
  NoSuchKeySigningKey: {
    name: "NoSuchKeySigningKey",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchKeySigningKey,
  },
  ConflictingDomainExists: {
    name: "ConflictingDomainExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConflictingDomainExists,
  },
  InvalidVPCId: {
    name: "InvalidVPCId",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidVPCId,
  },
  LimitsExceeded: {
    name: "LimitsExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitsExceeded,
  },
  NoSuchHostedZone: {
    name: "NoSuchHostedZone",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchHostedZone,
  },
  NotAuthorizedException: {
    name: "NotAuthorizedException",
    fault: "client",
    httpStatus: 401,
    retryable: null,
    schema: NotAuthorizedException,
  },
  PriorRequestNotComplete: {
    name: "PriorRequestNotComplete",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PriorRequestNotComplete,
  },
  PublicZoneVPCAssociation: {
    name: "PublicZoneVPCAssociation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PublicZoneVPCAssociation,
  },
  CidrBlockInUseException: {
    name: "CidrBlockInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CidrBlockInUseException,
  },
  CidrCollectionVersionMismatchException: {
    name: "CidrCollectionVersionMismatchException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: CidrCollectionVersionMismatchException,
  },
  NoSuchCidrCollectionException: {
    name: "NoSuchCidrCollectionException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchCidrCollectionException,
  },
  InvalidChangeBatch: {
    name: "InvalidChangeBatch",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidChangeBatch,
  },
  NoSuchHealthCheck: {
    name: "NoSuchHealthCheck",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchHealthCheck,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ThrottlingException,
  },
  CidrCollectionAlreadyExistsException: {
    name: "CidrCollectionAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CidrCollectionAlreadyExistsException,
  },
  HealthCheckAlreadyExists: {
    name: "HealthCheckAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: HealthCheckAlreadyExists,
  },
  TooManyHealthChecks: {
    name: "TooManyHealthChecks",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyHealthChecks,
  },
  DelegationSetNotAvailable: {
    name: "DelegationSetNotAvailable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DelegationSetNotAvailable,
  },
  DelegationSetNotReusable: {
    name: "DelegationSetNotReusable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DelegationSetNotReusable,
  },
  HostedZoneAlreadyExists: {
    name: "HostedZoneAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: HostedZoneAlreadyExists,
  },
  InvalidDomainName: {
    name: "InvalidDomainName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDomainName,
  },
  NoSuchDelegationSet: {
    name: "NoSuchDelegationSet",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NoSuchDelegationSet,
  },
  TooManyHostedZones: {
    name: "TooManyHostedZones",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyHostedZones,
  },
  InvalidArgument: {
    name: "InvalidArgument",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArgument,
  },
  InvalidKeySigningKeyName: {
    name: "InvalidKeySigningKeyName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidKeySigningKeyName,
  },
  KeySigningKeyAlreadyExists: {
    name: "KeySigningKeyAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: KeySigningKeyAlreadyExists,
  },
  TooManyKeySigningKeys: {
    name: "TooManyKeySigningKeys",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyKeySigningKeys,
  },
  InsufficientCloudWatchLogsResourcePolicy: {
    name: "InsufficientCloudWatchLogsResourcePolicy",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientCloudWatchLogsResourcePolicy,
  },
  NoSuchCloudWatchLogsLogGroup: {
    name: "NoSuchCloudWatchLogsLogGroup",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchCloudWatchLogsLogGroup,
  },
  QueryLoggingConfigAlreadyExists: {
    name: "QueryLoggingConfigAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: QueryLoggingConfigAlreadyExists,
  },
  DelegationSetAlreadyCreated: {
    name: "DelegationSetAlreadyCreated",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DelegationSetAlreadyCreated,
  },
  DelegationSetAlreadyReusable: {
    name: "DelegationSetAlreadyReusable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DelegationSetAlreadyReusable,
  },
  HostedZoneNotFound: {
    name: "HostedZoneNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: HostedZoneNotFound,
  },
  InvalidTrafficPolicyDocument: {
    name: "InvalidTrafficPolicyDocument",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTrafficPolicyDocument,
  },
  TooManyTrafficPolicies: {
    name: "TooManyTrafficPolicies",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTrafficPolicies,
  },
  TrafficPolicyAlreadyExists: {
    name: "TrafficPolicyAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: TrafficPolicyAlreadyExists,
  },
  NoSuchTrafficPolicy: {
    name: "NoSuchTrafficPolicy",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchTrafficPolicy,
  },
  TooManyTrafficPolicyInstances: {
    name: "TooManyTrafficPolicyInstances",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTrafficPolicyInstances,
  },
  TrafficPolicyInstanceAlreadyExists: {
    name: "TrafficPolicyInstanceAlreadyExists",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: TrafficPolicyInstanceAlreadyExists,
  },
  TooManyTrafficPolicyVersionsForCurrentPolicy: {
    name: "TooManyTrafficPolicyVersionsForCurrentPolicy",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTrafficPolicyVersionsForCurrentPolicy,
  },
  TooManyVPCAssociationAuthorizations: {
    name: "TooManyVPCAssociationAuthorizations",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyVPCAssociationAuthorizations,
  },
  KeySigningKeyInParentDSRecord: {
    name: "KeySigningKeyInParentDSRecord",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KeySigningKeyInParentDSRecord,
  },
  KeySigningKeyInUse: {
    name: "KeySigningKeyInUse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KeySigningKeyInUse,
  },
  CidrCollectionInUseException: {
    name: "CidrCollectionInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CidrCollectionInUseException,
  },
  HealthCheckInUse: {
    name: "HealthCheckInUse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: HealthCheckInUse,
  },
  HostedZoneNotEmpty: {
    name: "HostedZoneNotEmpty",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: HostedZoneNotEmpty,
  },
  NoSuchQueryLoggingConfig: {
    name: "NoSuchQueryLoggingConfig",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchQueryLoggingConfig,
  },
  DelegationSetInUse: {
    name: "DelegationSetInUse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DelegationSetInUse,
  },
  TrafficPolicyInUse: {
    name: "TrafficPolicyInUse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TrafficPolicyInUse,
  },
  NoSuchTrafficPolicyInstance: {
    name: "NoSuchTrafficPolicyInstance",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchTrafficPolicyInstance,
  },
  VPCAssociationAuthorizationNotFound: {
    name: "VPCAssociationAuthorizationNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: VPCAssociationAuthorizationNotFound,
  },
  DNSSECNotFound: {
    name: "DNSSECNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DNSSECNotFound,
  },
  LastVPCAssociation: {
    name: "LastVPCAssociation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LastVPCAssociation,
  },
  VPCAssociationNotFound: {
    name: "VPCAssociationNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: VPCAssociationNotFound,
  },
  HostedZonePartiallyDelegated: {
    name: "HostedZonePartiallyDelegated",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: HostedZonePartiallyDelegated,
  },
  KeySigningKeyWithActiveStatusNotFound: {
    name: "KeySigningKeyWithActiveStatusNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KeySigningKeyWithActiveStatusNotFound,
  },
  NoSuchChange: {
    name: "NoSuchChange",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchChange,
  },
  NoSuchGeoLocation: {
    name: "NoSuchGeoLocation",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchGeoLocation,
  },
  IncompatibleVersion: {
    name: "IncompatibleVersion",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IncompatibleVersion,
  },
  HostedZoneNotPrivate: {
    name: "HostedZoneNotPrivate",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: HostedZoneNotPrivate,
  },
  NoSuchCidrLocationException: {
    name: "NoSuchCidrLocationException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NoSuchCidrLocationException,
  },
  InvalidPaginationToken: {
    name: "InvalidPaginationToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidPaginationToken,
  },
  HealthCheckVersionMismatch: {
    name: "HealthCheckVersionMismatch",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: HealthCheckVersionMismatch,
  },
  ConflictingTypes: {
    name: "ConflictingTypes",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConflictingTypes,
  },
};

const xmlRequestWriter = new XMLBuilder({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

const activateKeySigningKeyOperation = {
  name: "ActivateKeySigningKey",
  method: "POST",
  path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/activate",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ActivateKeySigningKeyRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "Name"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ActivateKeySigningKeyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ActivateKeySigningKeyResponse: ActivateKeySigningKeyResponse,
    }).pipe(
      Schema.decodeTo(
        ActivateKeySigningKeyResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ActivateKeySigningKeyResponse: content }) => content,
          encode: (content) => ({
            ActivateKeySigningKeyResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.InvalidKeySigningKeyStatus,
    route53Errors.InvalidKMSArn,
    route53Errors.InvalidSigningStatus,
    route53Errors.NoSuchKeySigningKey,
  ],
} as const;

const associateVPCWithHostedZoneOperation = {
  name: "AssociateVPCWithHostedZone",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/associatevpc",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: AssociateVPCWithHostedZoneRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AssociateVPCWithHostedZoneRequest.mapFields(
      Fx.Struct.pick(["Comment", "VPC"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              AssociateVPCWithHostedZoneRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                VPC: {
                  VPCRegion: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCRegion),
                      (_field) => _field,
                    ),
                  ),
                  VPCId: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCId),
                      (_field) => _field,
                    ),
                  ),
                },
                Comment: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Comment),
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
    body: true,
  },
  input: AssociateVPCWithHostedZoneRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      AssociateVPCWithHostedZoneResponse: AssociateVPCWithHostedZoneResponse,
    }).pipe(
      Schema.decodeTo(
        AssociateVPCWithHostedZoneResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ AssociateVPCWithHostedZoneResponse: content }) => content,
          encode: (content) => ({
            AssociateVPCWithHostedZoneResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConflictingDomainExists,
    route53Errors.InvalidInput,
    route53Errors.InvalidVPCId,
    route53Errors.LimitsExceeded,
    route53Errors.NoSuchHostedZone,
    route53Errors.NotAuthorizedException,
    route53Errors.PriorRequestNotComplete,
    route53Errors.PublicZoneVPCAssociation,
  ],
} as const;

const changeCidrCollectionOperation = {
  name: "ChangeCidrCollection",
  method: "POST",
  path: "/2013-04-01/cidrcollection/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ChangeCidrCollectionRequest.mapFields(Fx.Struct.pick(["Id"])),
    payload: ChangeCidrCollectionRequest.mapFields(
      Fx.Struct.pick(["Changes", "CollectionVersion"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ChangeCidrCollectionRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                CollectionVersion: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.CollectionVersion),
                    (_field) => _field,
                  ),
                ),
                Changes: {
                  member: Fx.Array.map(value.Changes, (item) => ({
                    LocationName: item.LocationName,
                    Action: item.Action,
                    CidrList: {
                      Cidr: Fx.Array.map(item.CidrList, (item) => item),
                    },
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
    successBody: "application/xml",
    status: 200,
    body: true,
  },
  input: ChangeCidrCollectionRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ChangeCidrCollectionResponse: ChangeCidrCollectionResponse,
    }).pipe(
      Schema.decodeTo(
        ChangeCidrCollectionResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ChangeCidrCollectionResponse: content }) => content,
          encode: (content) => ({
            ChangeCidrCollectionResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.CidrBlockInUseException,
    route53Errors.CidrCollectionVersionMismatchException,
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.LimitsExceeded,
    route53Errors.NoSuchCidrCollectionException,
  ],
} as const;

const changeResourceRecordSetsOperation = {
  name: "ChangeResourceRecordSets",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ChangeResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: ChangeResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick(["ChangeBatch"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ChangeResourceRecordSetsRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                ChangeBatch: {
                  Comment: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.ChangeBatch.Comment),
                      (_field) => _field,
                    ),
                  ),
                  Changes: {
                    Change: Fx.Array.map(value.ChangeBatch.Changes, (item) => ({
                      Action: item.Action,
                      ResourceRecordSet: {
                        Name: item.ResourceRecordSet.Name,
                        Type: item.ResourceRecordSet.Type,
                        SetIdentifier: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.SetIdentifier,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        Weight: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.Weight,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        Region: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.Region,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        GeoLocation: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.GeoLocation,
                            ),
                            (_field) => ({
                              ContinentCode: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.ContinentCode,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              CountryCode: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.CountryCode),
                                  (_field) => _field,
                                ),
                              ),
                              SubdivisionCode: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.SubdivisionCode,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                        Failover: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.Failover,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        MultiValueAnswer: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.MultiValueAnswer,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        TTL: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.TTL,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        ResourceRecords: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.ResourceRecords,
                            ),
                            (_field) => ({
                              ResourceRecord: Fx.Array.map(_field, (item) => ({
                                Value: item.Value,
                              })),
                            }),
                          ),
                        ),
                        AliasTarget: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.AliasTarget,
                            ),
                            (_field) => ({
                              HostedZoneId: _field.HostedZoneId,
                              DNSName: _field.DNSName,
                              EvaluateTargetHealth: _field.EvaluateTargetHealth,
                            }),
                          ),
                        ),
                        HealthCheckId: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.HealthCheckId,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        TrafficPolicyInstanceId: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.TrafficPolicyInstanceId,
                            ),
                            (_field) => _field,
                          ),
                        ),
                        CidrRoutingConfig: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.CidrRoutingConfig,
                            ),
                            (_field) => ({
                              CollectionId: _field.CollectionId,
                              LocationName: _field.LocationName,
                            }),
                          ),
                        ),
                        GeoProximityLocation: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(
                              item.ResourceRecordSet.GeoProximityLocation,
                            ),
                            (_field) => ({
                              AWSRegion: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.AWSRegion),
                                  (_field) => _field,
                                ),
                              ),
                              LocalZoneGroup: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(
                                    _field.LocalZoneGroup,
                                  ),
                                  (_field) => _field,
                                ),
                              ),
                              Coordinates: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Coordinates),
                                  (_field) => ({
                                    Latitude: _field.Latitude,
                                    Longitude: _field.Longitude,
                                  }),
                                ),
                              ),
                              Bias: Fx.Option.getOrUndefined(
                                Fx.Option.map(
                                  Fx.Option.fromUndefinedOr(_field.Bias),
                                  (_field) => _field,
                                ),
                              ),
                            }),
                          ),
                        ),
                      },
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
    body: true,
  },
  input: ChangeResourceRecordSetsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ChangeResourceRecordSetsResponse: ChangeResourceRecordSetsResponse,
    }).pipe(
      Schema.decodeTo(
        ChangeResourceRecordSetsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ChangeResourceRecordSetsResponse: content }) => content,
          encode: (content) => ({
            ChangeResourceRecordSetsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidChangeBatch,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const changeTagsForResourceOperation = {
  name: "ChangeTagsForResource",
  method: "POST",
  path: "/2013-04-01/tags/:ResourceType/:ResourceId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ChangeTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceId", "ResourceType"]),
    ),
    payload: ChangeTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["RemoveTagKeys", "AddTags"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ChangeTagsForResourceRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                AddTags: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.AddTags),
                    (_field) => ({
                      Tag: Fx.Array.map(_field, (item) => ({
                        Key: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Key),
                            (_field) => _field,
                          ),
                        ),
                        Value: Fx.Option.getOrUndefined(
                          Fx.Option.map(
                            Fx.Option.fromUndefinedOr(item.Value),
                            (_field) => _field,
                          ),
                        ),
                      })),
                    }),
                  ),
                ),
                RemoveTagKeys: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.RemoveTagKeys),
                    (_field) => ({ Key: Fx.Array.map(_field, (item) => item) }),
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
    body: true,
  },
  input: ChangeTagsForResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
    route53Errors.ThrottlingException,
  ],
} as const;

const createCidrCollectionOperation = {
  name: "CreateCidrCollection",
  method: "POST",
  path: "/2013-04-01/cidrcollection",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateCidrCollectionRequest.mapFields(
      Fx.Struct.pick(["CallerReference", "Name"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateCidrCollectionRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                Name: value.Name,
                CallerReference: value.CallerReference,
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
    status: 201,
    body: true,
  },
  input: CreateCidrCollectionRequest,
  output: CreateCidrCollectionResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateCidrCollectionResponse: Schema.Union([
              Schema.Literal("").pipe(
                Schema.decodeTo(
                  Schema.toType(
                    CreateCidrCollectionResponse.mapFields(
                      Fx.Struct.pick(["Collection"]),
                    ),
                  ),
                  Fx.SchemaTransformation.transform({
                    decode: () => ({}),
                    encode: () => "",
                  }),
                ),
              ),
              CreateCidrCollectionResponse.mapFields(
                Fx.Struct.pick(["Collection"]),
              ).mapFields(
                Fx.Struct.evolve({
                  Collection: (field) =>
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
                            Version: (field) =>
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
              CreateCidrCollectionResponse.mapFields(
                Fx.Struct.pick(["Collection"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateCidrCollectionResponse: content }) => content,
                encode: (content) => ({
                  CreateCidrCollectionResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateCidrCollectionResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["Collection"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.CidrCollectionAlreadyExistsException,
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.LimitsExceeded,
  ],
} as const;

const createHealthCheckOperation = {
  name: "CreateHealthCheck",
  method: "POST",
  path: "/2013-04-01/healthcheck",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateHealthCheckRequest.mapFields(
      Fx.Struct.pick(["CallerReference", "HealthCheckConfig"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateHealthCheckRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                CallerReference: value.CallerReference,
                HealthCheckConfig: {
                  IPAddress: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.IPAddress,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  Port: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.HealthCheckConfig.Port),
                      (_field) => _field,
                    ),
                  ),
                  Type: value.HealthCheckConfig.Type,
                  ResourcePath: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.ResourcePath,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  FullyQualifiedDomainName: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.FullyQualifiedDomainName,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  SearchString: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.SearchString,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  RequestInterval: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.RequestInterval,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  FailureThreshold: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.FailureThreshold,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  MeasureLatency: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.MeasureLatency,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  Inverted: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.Inverted,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  Disabled: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.Disabled,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  HealthThreshold: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.HealthThreshold,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  ChildHealthChecks: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.ChildHealthChecks,
                      ),
                      (_field) => ({
                        ChildHealthCheck: Fx.Array.map(_field, (item) => item),
                      }),
                    ),
                  ),
                  EnableSNI: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.EnableSNI,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  Regions: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.Regions,
                      ),
                      (_field) => ({
                        Region: Fx.Array.map(_field, (item) => item),
                      }),
                    ),
                  ),
                  AlarmIdentifier: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.AlarmIdentifier,
                      ),
                      (_field) => ({
                        Region: _field.Region,
                        Name: _field.Name,
                      }),
                    ),
                  ),
                  InsufficientDataHealthStatus: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.InsufficientDataHealthStatus,
                      ),
                      (_field) => _field,
                    ),
                  ),
                  RoutingControlArn: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(
                        value.HealthCheckConfig.RoutingControlArn,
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
    successBody: "application/xml",
    status: 201,
    body: true,
  },
  input: CreateHealthCheckRequest,
  output: CreateHealthCheckResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateHealthCheckResponse: CreateHealthCheckResponse.mapFields(
              Fx.Struct.pick(["HealthCheck"]),
            ).mapFields(
              Fx.Struct.evolve({
                HealthCheck: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      LinkedService: (field) =>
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
                      HealthCheckConfig: (field) =>
                        field.mapFields(
                          Fx.Struct.evolve({
                            Port: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            RequestInterval: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            FailureThreshold: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            MeasureLatency: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            Inverted: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            Disabled: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            HealthThreshold: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            ChildHealthChecks: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Struct({
                                    ChildHealthCheck: Schema.ArrayEnsure(
                                      field.schema.value,
                                    ),
                                  }).pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: ({
                                          ChildHealthCheck: content,
                                        }) => content,
                                        encode: (content) => ({
                                          ChildHealthCheck: content,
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
                            EnableSNI: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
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
                      HealthCheckVersion: (field) =>
                        Schema.toCodecStringTree(field),
                      CloudWatchAlarmConfiguration: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              EvaluationPeriods: (field) =>
                                Schema.toCodecStringTree(field),
                              Threshold: (field) =>
                                Schema.toCodecStringTree(field),
                              Period: (field) =>
                                Schema.toCodecStringTree(field),
                              Dimensions: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      Dimension: Schema.ArrayEnsure(
                                        field.schema.value,
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ Dimension: content }) =>
                                            content,
                                          encode: (content) => ({
                                            Dimension: content,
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
                            }),
                          ),
                        ),
                    }),
                  ),
              }),
            ),
          }).pipe(
            Schema.decodeTo(
              CreateHealthCheckResponse.mapFields(
                Fx.Struct.pick(["HealthCheck"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateHealthCheckResponse: content }) => content,
                encode: (content) => ({
                  CreateHealthCheckResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateHealthCheckResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["HealthCheck"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.HealthCheckAlreadyExists,
    route53Errors.InvalidInput,
    route53Errors.TooManyHealthChecks,
  ],
} as const;

const createHostedZoneOperation = {
  name: "CreateHostedZone",
  method: "POST",
  path: "/2013-04-01/hostedzone",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateHostedZoneRequest.mapFields(
      Fx.Struct.pick([
        "DelegationSetId",
        "VPC",
        "CallerReference",
        "HostedZoneConfig",
        "Name",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateHostedZoneRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                Name: value.Name,
                VPC: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.VPC),
                    (_field) => ({
                      VPCRegion: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.VPCRegion),
                          (_field) => _field,
                        ),
                      ),
                      VPCId: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.VPCId),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                CallerReference: value.CallerReference,
                HostedZoneConfig: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.HostedZoneConfig),
                    (_field) => ({
                      Comment: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.Comment),
                          (_field) => _field,
                        ),
                      ),
                      PrivateZone: Fx.Option.getOrUndefined(
                        Fx.Option.map(
                          Fx.Option.fromUndefinedOr(_field.PrivateZone),
                          (_field) => _field,
                        ),
                      ),
                    }),
                  ),
                ),
                DelegationSetId: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.DelegationSetId),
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
    status: 201,
    body: true,
  },
  input: CreateHostedZoneRequest,
  output: CreateHostedZoneResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateHostedZoneResponse: CreateHostedZoneResponse.mapFields(
              Fx.Struct.pick([
                "HostedZone",
                "ChangeInfo",
                "DelegationSet",
                "VPC",
              ]),
            ).mapFields(
              Fx.Struct.evolve({
                HostedZone: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      Config: (field) =>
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
                                PrivateZone: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ResourceRecordSetCount: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      LinkedService: (field) =>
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
                      Features: (field) =>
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
                                FailureReasons: (field) =>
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
                DelegationSet: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      NameServers: (field) =>
                        Schema.Union([
                          Schema.Struct({
                            NameServer: Schema.ArrayEnsure(field.value),
                          }).pipe(
                            Schema.decodeTo(
                              Schema.toType(field),
                              Fx.SchemaTransformation.transform({
                                decode: ({ NameServer: content }) => content,
                                encode: (content) => ({
                                  NameServer: content,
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
                VPC: (field) =>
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
          }).pipe(
            Schema.decodeTo(
              CreateHostedZoneResponse.mapFields(
                Fx.Struct.pick([
                  "HostedZone",
                  "ChangeInfo",
                  "DelegationSet",
                  "VPC",
                ]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateHostedZoneResponse: content }) => content,
                encode: (content) => ({
                  CreateHostedZoneResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateHostedZoneResponse.fields.Location,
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
          body: Fx.Struct.pick(value, [
            "HostedZone",
            "ChangeInfo",
            "DelegationSet",
            "VPC",
          ]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.ConflictingDomainExists,
    route53Errors.DelegationSetNotAvailable,
    route53Errors.DelegationSetNotReusable,
    route53Errors.HostedZoneAlreadyExists,
    route53Errors.InvalidDomainName,
    route53Errors.InvalidInput,
    route53Errors.InvalidVPCId,
    route53Errors.NoSuchDelegationSet,
    route53Errors.TooManyHostedZones,
  ],
} as const;

const createKeySigningKeyOperation = {
  name: "CreateKeySigningKey",
  method: "POST",
  path: "/2013-04-01/keysigningkey",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateKeySigningKeyRequest.mapFields(
      Fx.Struct.pick([
        "KeyManagementServiceArn",
        "Status",
        "HostedZoneId",
        "CallerReference",
        "Name",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateKeySigningKeyRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                CallerReference: value.CallerReference,
                HostedZoneId: value.HostedZoneId,
                KeyManagementServiceArn: value.KeyManagementServiceArn,
                Name: value.Name,
                Status: value.Status,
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
    status: 201,
    body: true,
  },
  input: CreateKeySigningKeyRequest,
  output: CreateKeySigningKeyResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateKeySigningKeyResponse: CreateKeySigningKeyResponse.mapFields(
              Fx.Struct.pick(["ChangeInfo", "KeySigningKey"]),
            ).mapFields(
              Fx.Struct.evolve({
                KeySigningKey: (field) =>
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
                        Flag: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        SigningAlgorithmType: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        DigestAlgorithmType: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        KeyTag: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                      }),
                    ),
                  ]),
              }),
            ),
          }).pipe(
            Schema.decodeTo(
              CreateKeySigningKeyResponse.mapFields(
                Fx.Struct.pick(["ChangeInfo", "KeySigningKey"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateKeySigningKeyResponse: content }) => content,
                encode: (content) => ({
                  CreateKeySigningKeyResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateKeySigningKeyResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["ChangeInfo", "KeySigningKey"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidArgument,
    route53Errors.InvalidInput,
    route53Errors.InvalidKeySigningKeyName,
    route53Errors.InvalidKeySigningKeyStatus,
    route53Errors.InvalidKMSArn,
    route53Errors.InvalidSigningStatus,
    route53Errors.KeySigningKeyAlreadyExists,
    route53Errors.NoSuchHostedZone,
    route53Errors.TooManyKeySigningKeys,
  ],
} as const;

const createQueryLoggingConfigOperation = {
  name: "CreateQueryLoggingConfig",
  method: "POST",
  path: "/2013-04-01/queryloggingconfig",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateQueryLoggingConfigRequest.mapFields(
      Fx.Struct.pick(["CloudWatchLogsLogGroupArn", "HostedZoneId"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateQueryLoggingConfigRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                HostedZoneId: value.HostedZoneId,
                CloudWatchLogsLogGroupArn: value.CloudWatchLogsLogGroupArn,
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
    status: 201,
    body: true,
  },
  input: CreateQueryLoggingConfigRequest,
  output: CreateQueryLoggingConfigResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateQueryLoggingConfigResponse:
              CreateQueryLoggingConfigResponse.mapFields(
                Fx.Struct.pick(["QueryLoggingConfig"]),
              ),
          }).pipe(
            Schema.decodeTo(
              CreateQueryLoggingConfigResponse.mapFields(
                Fx.Struct.pick(["QueryLoggingConfig"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateQueryLoggingConfigResponse: content }) =>
                  content,
                encode: (content) => ({
                  CreateQueryLoggingConfigResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateQueryLoggingConfigResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["QueryLoggingConfig"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InsufficientCloudWatchLogsResourcePolicy,
    route53Errors.InvalidInput,
    route53Errors.NoSuchCloudWatchLogsLogGroup,
    route53Errors.NoSuchHostedZone,
    route53Errors.QueryLoggingConfigAlreadyExists,
  ],
} as const;

const createReusableDelegationSetOperation = {
  name: "CreateReusableDelegationSet",
  method: "POST",
  path: "/2013-04-01/delegationset",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateReusableDelegationSetRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "CallerReference"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateReusableDelegationSetRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                CallerReference: value.CallerReference,
                HostedZoneId: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.HostedZoneId),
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
    status: 201,
    body: true,
  },
  input: CreateReusableDelegationSetRequest,
  output: CreateReusableDelegationSetResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateReusableDelegationSetResponse:
              CreateReusableDelegationSetResponse.mapFields(
                Fx.Struct.pick(["DelegationSet"]),
              ).mapFields(
                Fx.Struct.evolve({
                  DelegationSet: (field) =>
                    field.mapFields(
                      Fx.Struct.evolve({
                        NameServers: (field) =>
                          Schema.Union([
                            Schema.Struct({
                              NameServer: Schema.ArrayEnsure(field.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ NameServer: content }) => content,
                                  encode: (content) => ({
                                    NameServer: content,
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
                }),
              ),
          }).pipe(
            Schema.decodeTo(
              CreateReusableDelegationSetResponse.mapFields(
                Fx.Struct.pick(["DelegationSet"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateReusableDelegationSetResponse: content }) =>
                  content,
                encode: (content) => ({
                  CreateReusableDelegationSetResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateReusableDelegationSetResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["DelegationSet"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.DelegationSetAlreadyCreated,
    route53Errors.DelegationSetAlreadyReusable,
    route53Errors.DelegationSetNotAvailable,
    route53Errors.HostedZoneNotFound,
    route53Errors.InvalidArgument,
    route53Errors.InvalidInput,
    route53Errors.LimitsExceeded,
  ],
} as const;

const createTrafficPolicyOperation = {
  name: "CreateTrafficPolicy",
  method: "POST",
  path: "/2013-04-01/trafficpolicy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTrafficPolicyRequest.mapFields(
      Fx.Struct.pick(["Comment", "Document", "Name"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateTrafficPolicyRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                Name: value.Name,
                Document: value.Document,
                Comment: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Comment),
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
    status: 201,
    body: true,
  },
  input: CreateTrafficPolicyRequest,
  output: CreateTrafficPolicyResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateTrafficPolicyResponse: CreateTrafficPolicyResponse.mapFields(
              Fx.Struct.pick(["TrafficPolicy"]),
            ).mapFields(
              Fx.Struct.evolve({
                TrafficPolicy: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      Version: (field) => Schema.toCodecStringTree(field),
                    }),
                  ),
              }),
            ),
          }).pipe(
            Schema.decodeTo(
              CreateTrafficPolicyResponse.mapFields(
                Fx.Struct.pick(["TrafficPolicy"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateTrafficPolicyResponse: content }) => content,
                encode: (content) => ({
                  CreateTrafficPolicyResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateTrafficPolicyResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["TrafficPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.InvalidTrafficPolicyDocument,
    route53Errors.TooManyTrafficPolicies,
    route53Errors.TrafficPolicyAlreadyExists,
  ],
} as const;

const createTrafficPolicyInstanceOperation = {
  name: "CreateTrafficPolicyInstance",
  method: "POST",
  path: "/2013-04-01/trafficpolicyinstance",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyId",
        "HostedZoneId",
        "TTL",
        "TrafficPolicyVersion",
        "Name",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateTrafficPolicyInstanceRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                HostedZoneId: value.HostedZoneId,
                Name: value.Name,
                TTL: value.TTL,
                TrafficPolicyId: value.TrafficPolicyId,
                TrafficPolicyVersion: value.TrafficPolicyVersion,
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
    status: 201,
    body: true,
  },
  input: CreateTrafficPolicyInstanceRequest,
  output: CreateTrafficPolicyInstanceResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateTrafficPolicyInstanceResponse:
              CreateTrafficPolicyInstanceResponse.mapFields(
                Fx.Struct.pick(["TrafficPolicyInstance"]),
              ).mapFields(
                Fx.Struct.evolve({
                  TrafficPolicyInstance: (field) =>
                    field.mapFields(
                      Fx.Struct.evolve({
                        TTL: (field) => Schema.toCodecStringTree(field),
                        TrafficPolicyVersion: (field) =>
                          Schema.toCodecStringTree(field),
                      }),
                    ),
                }),
              ),
          }).pipe(
            Schema.decodeTo(
              CreateTrafficPolicyInstanceResponse.mapFields(
                Fx.Struct.pick(["TrafficPolicyInstance"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateTrafficPolicyInstanceResponse: content }) =>
                  content,
                encode: (content) => ({
                  CreateTrafficPolicyInstanceResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateTrafficPolicyInstanceResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["TrafficPolicyInstance"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
    route53Errors.NoSuchTrafficPolicy,
    route53Errors.TooManyTrafficPolicyInstances,
    route53Errors.TrafficPolicyInstanceAlreadyExists,
  ],
} as const;

const createTrafficPolicyVersionOperation = {
  name: "CreateTrafficPolicyVersion",
  method: "POST",
  path: "/2013-04-01/trafficpolicy/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CreateTrafficPolicyVersionRequest.mapFields(Fx.Struct.pick(["Id"])),
    payload: CreateTrafficPolicyVersionRequest.mapFields(
      Fx.Struct.pick(["Comment", "Document"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateTrafficPolicyVersionRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                Document: value.Document,
                Comment: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Comment),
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
    status: 201,
    body: true,
  },
  input: CreateTrafficPolicyVersionRequest,
  output: CreateTrafficPolicyVersionResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsRestXmlOutput(
          Schema.Struct({
            CreateTrafficPolicyVersionResponse:
              CreateTrafficPolicyVersionResponse.mapFields(
                Fx.Struct.pick(["TrafficPolicy"]),
              ).mapFields(
                Fx.Struct.evolve({
                  TrafficPolicy: (field) =>
                    field.mapFields(
                      Fx.Struct.evolve({
                        Version: (field) => Schema.toCodecStringTree(field),
                      }),
                    ),
                }),
              ),
          }).pipe(
            Schema.decodeTo(
              CreateTrafficPolicyVersionResponse.mapFields(
                Fx.Struct.pick(["TrafficPolicy"]),
              ),
              Fx.SchemaTransformation.transform({
                decode: ({ CreateTrafficPolicyVersionResponse: content }) =>
                  content,
                encode: (content) => ({
                  CreateTrafficPolicyVersionResponse: content,
                }),
              }),
            ),
          ),
        ),
        headers: {
          location: Schema.toCodecStringTree(
            CreateTrafficPolicyVersionResponse.fields.Location,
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
          body: Fx.Struct.pick(value, ["TrafficPolicy"]),
          headers: Fx.Struct.renameKeys(value, {
            Location: "location",
          }),
        }),
      },
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.InvalidTrafficPolicyDocument,
    route53Errors.NoSuchTrafficPolicy,
    route53Errors.TooManyTrafficPolicyVersionsForCurrentPolicy,
  ],
} as const;

const createVPCAssociationAuthorizationOperation = {
  name: "CreateVPCAssociationAuthorization",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: CreateVPCAssociationAuthorizationRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: CreateVPCAssociationAuthorizationRequest.mapFields(
      Fx.Struct.pick(["VPC"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              CreateVPCAssociationAuthorizationRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                VPC: {
                  VPCRegion: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCRegion),
                      (_field) => _field,
                    ),
                  ),
                  VPCId: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCId),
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
    successBody: "application/xml",
    status: 200,
    body: true,
  },
  input: CreateVPCAssociationAuthorizationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      CreateVPCAssociationAuthorizationResponse:
        CreateVPCAssociationAuthorizationResponse.mapFields(
          Fx.Struct.evolve({
            VPC: (field) =>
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
                field,
              ]),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        CreateVPCAssociationAuthorizationResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ CreateVPCAssociationAuthorizationResponse: content }) =>
            content,
          encode: (content) => ({
            CreateVPCAssociationAuthorizationResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.InvalidVPCId,
    route53Errors.NoSuchHostedZone,
    route53Errors.TooManyVPCAssociationAuthorizations,
  ],
} as const;

const deactivateKeySigningKeyOperation = {
  name: "DeactivateKeySigningKey",
  method: "POST",
  path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/deactivate",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeactivateKeySigningKeyRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "Name"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: DeactivateKeySigningKeyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DeactivateKeySigningKeyResponse: DeactivateKeySigningKeyResponse,
    }).pipe(
      Schema.decodeTo(
        DeactivateKeySigningKeyResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ DeactivateKeySigningKeyResponse: content }) => content,
          encode: (content) => ({
            DeactivateKeySigningKeyResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.InvalidKeySigningKeyStatus,
    route53Errors.InvalidSigningStatus,
    route53Errors.KeySigningKeyInParentDSRecord,
    route53Errors.KeySigningKeyInUse,
    route53Errors.NoSuchKeySigningKey,
  ],
} as const;

const deleteCidrCollectionOperation = {
  name: "DeleteCidrCollection",
  method: "DELETE",
  path: "/2013-04-01/cidrcollection/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteCidrCollectionRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: DeleteCidrCollectionRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.CidrCollectionInUseException,
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.NoSuchCidrCollectionException,
  ],
} as const;

const deleteHealthCheckOperation = {
  name: "DeleteHealthCheck",
  method: "DELETE",
  path: "/2013-04-01/healthcheck/:HealthCheckId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteHealthCheckRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: DeleteHealthCheckRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.HealthCheckInUse,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
  ],
} as const;

const deleteHostedZoneOperation = {
  name: "DeleteHostedZone",
  method: "DELETE",
  path: "/2013-04-01/hostedzone/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteHostedZoneRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: DeleteHostedZoneRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DeleteHostedZoneResponse: DeleteHostedZoneResponse,
    }).pipe(
      Schema.decodeTo(
        DeleteHostedZoneResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ DeleteHostedZoneResponse: content }) => content,
          encode: (content) => ({
            DeleteHostedZoneResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.HostedZoneNotEmpty,
    route53Errors.InvalidDomainName,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const deleteKeySigningKeyOperation = {
  name: "DeleteKeySigningKey",
  method: "DELETE",
  path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteKeySigningKeyRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "Name"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: DeleteKeySigningKeyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DeleteKeySigningKeyResponse: DeleteKeySigningKeyResponse,
    }).pipe(
      Schema.decodeTo(
        DeleteKeySigningKeyResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ DeleteKeySigningKeyResponse: content }) => content,
          encode: (content) => ({
            DeleteKeySigningKeyResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.InvalidKeySigningKeyStatus,
    route53Errors.InvalidKMSArn,
    route53Errors.InvalidSigningStatus,
    route53Errors.NoSuchKeySigningKey,
  ],
} as const;

const deleteQueryLoggingConfigOperation = {
  name: "DeleteQueryLoggingConfig",
  method: "DELETE",
  path: "/2013-04-01/queryloggingconfig/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteQueryLoggingConfigRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: DeleteQueryLoggingConfigRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.NoSuchQueryLoggingConfig,
  ],
} as const;

const deleteReusableDelegationSetOperation = {
  name: "DeleteReusableDelegationSet",
  method: "DELETE",
  path: "/2013-04-01/delegationset/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteReusableDelegationSetRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: DeleteReusableDelegationSetRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.DelegationSetInUse,
    route53Errors.DelegationSetNotReusable,
    route53Errors.InvalidInput,
    route53Errors.NoSuchDelegationSet,
  ],
} as const;

const deleteTrafficPolicyOperation = {
  name: "DeleteTrafficPolicy",
  method: "DELETE",
  path: "/2013-04-01/trafficpolicy/:Id/:Version",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteTrafficPolicyRequest.mapFields(
      Fx.Struct.pick(["Version", "Id"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: DeleteTrafficPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicy,
    route53Errors.TrafficPolicyInUse,
  ],
} as const;

const deleteTrafficPolicyInstanceOperation = {
  name: "DeleteTrafficPolicyInstance",
  method: "DELETE",
  path: "/2013-04-01/trafficpolicyinstance/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "empty",
    status: 200,
    body: false,
  },
  input: DeleteTrafficPolicyInstanceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicyInstance,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const deleteVPCAssociationAuthorizationOperation = {
  name: "DeleteVPCAssociationAuthorization",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/deauthorizevpcassociation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DeleteVPCAssociationAuthorizationRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: DeleteVPCAssociationAuthorizationRequest.mapFields(
      Fx.Struct.pick(["VPC"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              DeleteVPCAssociationAuthorizationRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                VPC: {
                  VPCRegion: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCRegion),
                      (_field) => _field,
                    ),
                  ),
                  VPCId: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCId),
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
    status: 200,
    body: true,
  },
  input: DeleteVPCAssociationAuthorizationRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.InvalidVPCId,
    route53Errors.NoSuchHostedZone,
    route53Errors.VPCAssociationAuthorizationNotFound,
  ],
} as const;

const disableHostedZoneDNSSECOperation = {
  name: "DisableHostedZoneDNSSEC",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/disable-dnssec",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DisableHostedZoneDNSSECRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: DisableHostedZoneDNSSECRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DisableHostedZoneDNSSECResponse: DisableHostedZoneDNSSECResponse,
    }).pipe(
      Schema.decodeTo(
        DisableHostedZoneDNSSECResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ DisableHostedZoneDNSSECResponse: content }) => content,
          encode: (content) => ({
            DisableHostedZoneDNSSECResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.DNSSECNotFound,
    route53Errors.InvalidArgument,
    route53Errors.InvalidInput,
    route53Errors.InvalidKeySigningKeyStatus,
    route53Errors.InvalidKMSArn,
    route53Errors.KeySigningKeyInParentDSRecord,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const disassociateVPCFromHostedZoneOperation = {
  name: "DisassociateVPCFromHostedZone",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/disassociatevpc",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: DisassociateVPCFromHostedZoneRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: DisassociateVPCFromHostedZoneRequest.mapFields(
      Fx.Struct.pick(["Comment", "VPC"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              DisassociateVPCFromHostedZoneRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                VPC: {
                  VPCRegion: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCRegion),
                      (_field) => _field,
                    ),
                  ),
                  VPCId: Fx.Option.getOrUndefined(
                    Fx.Option.map(
                      Fx.Option.fromUndefinedOr(value.VPC.VPCId),
                      (_field) => _field,
                    ),
                  ),
                },
                Comment: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Comment),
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
    body: true,
  },
  input: DisassociateVPCFromHostedZoneRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      DisassociateVPCFromHostedZoneResponse:
        DisassociateVPCFromHostedZoneResponse,
    }).pipe(
      Schema.decodeTo(
        DisassociateVPCFromHostedZoneResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ DisassociateVPCFromHostedZoneResponse: content }) =>
            content,
          encode: (content) => ({
            DisassociateVPCFromHostedZoneResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.InvalidVPCId,
    route53Errors.LastVPCAssociation,
    route53Errors.NoSuchHostedZone,
    route53Errors.VPCAssociationNotFound,
  ],
} as const;

const enableHostedZoneDNSSECOperation = {
  name: "EnableHostedZoneDNSSEC",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/enable-dnssec",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: EnableHostedZoneDNSSECRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: EnableHostedZoneDNSSECRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      EnableHostedZoneDNSSECResponse: EnableHostedZoneDNSSECResponse,
    }).pipe(
      Schema.decodeTo(
        EnableHostedZoneDNSSECResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ EnableHostedZoneDNSSECResponse: content }) => content,
          encode: (content) => ({
            EnableHostedZoneDNSSECResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.DNSSECNotFound,
    route53Errors.HostedZonePartiallyDelegated,
    route53Errors.InvalidArgument,
    route53Errors.InvalidInput,
    route53Errors.InvalidKeySigningKeyStatus,
    route53Errors.InvalidKMSArn,
    route53Errors.KeySigningKeyWithActiveStatusNotFound,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const getAccountLimitOperation = {
  name: "GetAccountLimit",
  method: "GET",
  path: "/2013-04-01/accountlimit/:Type",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetAccountLimitRequest.mapFields(Fx.Struct.pick(["Type"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetAccountLimitRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetAccountLimitResponse: GetAccountLimitResponse.mapFields(
        Fx.Struct.evolve({
          Limit: (field) =>
            field.mapFields(
              Fx.Struct.evolve({
                Value: (field) => Schema.toCodecStringTree(field),
              }),
            ),
          Count: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetAccountLimitResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetAccountLimitResponse: content }) => content,
          encode: (content) => ({
            GetAccountLimitResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput],
} as const;

const getChangeOperation = {
  name: "GetChange",
  method: "GET",
  path: "/2013-04-01/change/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetChangeRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetChangeRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetChangeResponse: GetChangeResponse,
    }).pipe(
      Schema.decodeTo(
        GetChangeResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetChangeResponse: content }) => content,
          encode: (content) => ({
            GetChangeResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchChange],
} as const;

const getCheckerIpRangesOperation = {
  name: "GetCheckerIpRanges",
  method: "GET",
  path: "/2013-04-01/checkeripranges",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {},
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetCheckerIpRangesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetCheckerIpRangesResponse: GetCheckerIpRangesResponse.mapFields(
        Fx.Struct.evolve({
          CheckerIpRanges: (field) =>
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
        GetCheckerIpRangesResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetCheckerIpRangesResponse: content }) => content,
          encode: (content) => ({
            GetCheckerIpRangesResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getDNSSECOperation = {
  name: "GetDNSSEC",
  method: "GET",
  path: "/2013-04-01/hostedzone/:HostedZoneId/dnssec",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetDNSSECRequest.mapFields(Fx.Struct.pick(["HostedZoneId"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetDNSSECRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetDNSSECResponse: GetDNSSECResponse.mapFields(
        Fx.Struct.evolve({
          Status: (field) =>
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
              field,
            ]),
          KeySigningKeys: (field) =>
            Schema.Union([
              Schema.Struct({
                member: Schema.ArrayEnsure(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.value),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        Flag: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        SigningAlgorithmType: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        DigestAlgorithmType: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                        KeyTag: (field) =>
                          Schema.optionalKey(
                            Schema.toCodecStringTree(field.schema),
                          ),
                      }),
                    ),
                  ]),
                ),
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
        GetDNSSECResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetDNSSECResponse: content }) => content,
          encode: (content) => ({
            GetDNSSECResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidArgument,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const getGeoLocationOperation = {
  name: "GetGeoLocation",
  method: "GET",
  path: "/2013-04-01/geolocation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: GetGeoLocationRequest.mapFields(
      Fx.Struct.pick(["ContinentCode", "CountryCode", "SubdivisionCode"]),
    ).pipe(
      Schema.encodeKeys({
        ContinentCode: "continentcode",
        CountryCode: "countrycode",
        SubdivisionCode: "subdivisioncode",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetGeoLocationRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetGeoLocationResponse: GetGeoLocationResponse.mapFields(
        Fx.Struct.evolve({
          GeoLocationDetails: (field) =>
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
              field,
            ]),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetGeoLocationResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetGeoLocationResponse: content }) => content,
          encode: (content) => ({
            GetGeoLocationResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchGeoLocation],
} as const;

const getHealthCheckOperation = {
  name: "GetHealthCheck",
  method: "GET",
  path: "/2013-04-01/healthcheck/:HealthCheckId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetHealthCheckRequest.mapFields(Fx.Struct.pick(["HealthCheckId"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHealthCheckRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHealthCheckResponse: GetHealthCheckResponse.mapFields(
        Fx.Struct.evolve({
          HealthCheck: (field) =>
            field.mapFields(
              Fx.Struct.evolve({
                LinkedService: (field) =>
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
                HealthCheckConfig: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      Port: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      RequestInterval: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      FailureThreshold: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      MeasureLatency: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Inverted: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Disabled: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      HealthThreshold: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      ChildHealthChecks: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              ChildHealthCheck: Schema.ArrayEnsure(
                                field.schema.value,
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ ChildHealthCheck: content }) =>
                                    content,
                                  encode: (content) => ({
                                    ChildHealthCheck: content,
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
                      EnableSNI: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Regions: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              Region: Schema.ArrayEnsure(field.schema.value),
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
                HealthCheckVersion: (field) => Schema.toCodecStringTree(field),
                CloudWatchAlarmConfiguration: (field) =>
                  Schema.optionalKey(
                    field.schema.mapFields(
                      Fx.Struct.evolve({
                        EvaluationPeriods: (field) =>
                          Schema.toCodecStringTree(field),
                        Threshold: (field) => Schema.toCodecStringTree(field),
                        Period: (field) => Schema.toCodecStringTree(field),
                        Dimensions: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                Dimension: Schema.ArrayEnsure(
                                  field.schema.value,
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ Dimension: content }) => content,
                                    encode: (content) => ({
                                      Dimension: content,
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
                  ),
              }),
            ),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetHealthCheckResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHealthCheckResponse: content }) => content,
          encode: (content) => ({
            GetHealthCheckResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.IncompatibleVersion,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
  ],
} as const;

const getHealthCheckCountOperation = {
  name: "GetHealthCheckCount",
  method: "GET",
  path: "/2013-04-01/healthcheckcount",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {},
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHealthCheckCountRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHealthCheckCountResponse: GetHealthCheckCountResponse.mapFields(
        Fx.Struct.evolve({
          HealthCheckCount: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetHealthCheckCountResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHealthCheckCountResponse: content }) => content,
          encode: (content) => ({
            GetHealthCheckCountResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const getHealthCheckLastFailureReasonOperation = {
  name: "GetHealthCheckLastFailureReason",
  method: "GET",
  path: "/2013-04-01/healthcheck/:HealthCheckId/lastfailurereason",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetHealthCheckLastFailureReasonRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHealthCheckLastFailureReasonRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHealthCheckLastFailureReasonResponse:
        GetHealthCheckLastFailureReasonResponse.mapFields(
          Fx.Struct.evolve({
            HealthCheckObservations: (field) =>
              Schema.Union([
                Schema.Struct({
                  HealthCheckObservation: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.value.mapFields(
                        Fx.Struct.evolve({
                          StatusReport: (field) =>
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
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ HealthCheckObservation: content }) => content,
                      encode: (content) => ({
                        HealthCheckObservation: content,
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
        GetHealthCheckLastFailureReasonResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHealthCheckLastFailureReasonResponse: content }) =>
            content,
          encode: (content) => ({
            GetHealthCheckLastFailureReasonResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHealthCheck],
} as const;

const getHealthCheckStatusOperation = {
  name: "GetHealthCheckStatus",
  method: "GET",
  path: "/2013-04-01/healthcheck/:HealthCheckId/status",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetHealthCheckStatusRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHealthCheckStatusRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHealthCheckStatusResponse: GetHealthCheckStatusResponse.mapFields(
        Fx.Struct.evolve({
          HealthCheckObservations: (field) =>
            Schema.Union([
              Schema.Struct({
                HealthCheckObservation: Schema.ArrayEnsure(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.value),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        StatusReport: (field) =>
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
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ HealthCheckObservation: content }) => content,
                    encode: (content) => ({
                      HealthCheckObservation: content,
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
        GetHealthCheckStatusResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHealthCheckStatusResponse: content }) => content,
          encode: (content) => ({
            GetHealthCheckStatusResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHealthCheck],
} as const;

const getHostedZoneOperation = {
  name: "GetHostedZone",
  method: "GET",
  path: "/2013-04-01/hostedzone/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetHostedZoneRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHostedZoneRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHostedZoneResponse: GetHostedZoneResponse.mapFields(
        Fx.Struct.evolve({
          HostedZone: (field) =>
            field.mapFields(
              Fx.Struct.evolve({
                Config: (field) =>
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
                          PrivateZone: (field) =>
                            Schema.optionalKey(
                              Schema.toCodecStringTree(field.schema),
                            ),
                        }),
                      ),
                    ]),
                  ),
                ResourceRecordSetCount: (field) =>
                  Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                LinkedService: (field) =>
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
                Features: (field) =>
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
                          FailureReasons: (field) =>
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
          DelegationSet: (field) =>
            Schema.optionalKey(
              field.schema.mapFields(
                Fx.Struct.evolve({
                  NameServers: (field) =>
                    Schema.Union([
                      Schema.Struct({
                        NameServer: Schema.ArrayEnsure(field.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field),
                          Fx.SchemaTransformation.transform({
                            decode: ({ NameServer: content }) => content,
                            encode: (content) => ({
                              NameServer: content,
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
          VPCs: (field) =>
            Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  VPC: Schema.ArrayEnsure(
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
                      decode: ({ VPC: content }) => content,
                      encode: (content) => ({
                        VPC: content,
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
    }).pipe(
      Schema.decodeTo(
        GetHostedZoneResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHostedZoneResponse: content }) => content,
          encode: (content) => ({
            GetHostedZoneResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHostedZone],
} as const;

const getHostedZoneCountOperation = {
  name: "GetHostedZoneCount",
  method: "GET",
  path: "/2013-04-01/hostedzonecount",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {},
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHostedZoneCountRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHostedZoneCountResponse: GetHostedZoneCountResponse.mapFields(
        Fx.Struct.evolve({
          HostedZoneCount: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetHostedZoneCountResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHostedZoneCountResponse: content }) => content,
          encode: (content) => ({
            GetHostedZoneCountResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput],
} as const;

const getHostedZoneLimitOperation = {
  name: "GetHostedZoneLimit",
  method: "GET",
  path: "/2013-04-01/hostedzonelimit/:HostedZoneId/:Type",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetHostedZoneLimitRequest.mapFields(
      Fx.Struct.pick(["Type", "HostedZoneId"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetHostedZoneLimitRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetHostedZoneLimitResponse: GetHostedZoneLimitResponse.mapFields(
        Fx.Struct.evolve({
          Limit: (field) =>
            field.mapFields(
              Fx.Struct.evolve({
                Value: (field) => Schema.toCodecStringTree(field),
              }),
            ),
          Count: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetHostedZoneLimitResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetHostedZoneLimitResponse: content }) => content,
          encode: (content) => ({
            GetHostedZoneLimitResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.HostedZoneNotPrivate,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const getQueryLoggingConfigOperation = {
  name: "GetQueryLoggingConfig",
  method: "GET",
  path: "/2013-04-01/queryloggingconfig/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetQueryLoggingConfigRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetQueryLoggingConfigRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetQueryLoggingConfigResponse: GetQueryLoggingConfigResponse,
    }).pipe(
      Schema.decodeTo(
        GetQueryLoggingConfigResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetQueryLoggingConfigResponse: content }) => content,
          encode: (content) => ({
            GetQueryLoggingConfigResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchQueryLoggingConfig],
} as const;

const getReusableDelegationSetOperation = {
  name: "GetReusableDelegationSet",
  method: "GET",
  path: "/2013-04-01/delegationset/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetReusableDelegationSetRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetReusableDelegationSetRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetReusableDelegationSetResponse:
        GetReusableDelegationSetResponse.mapFields(
          Fx.Struct.evolve({
            DelegationSet: (field) =>
              field.mapFields(
                Fx.Struct.evolve({
                  NameServers: (field) =>
                    Schema.Union([
                      Schema.Struct({
                        NameServer: Schema.ArrayEnsure(field.value),
                      }).pipe(
                        Schema.decodeTo(
                          Schema.toType(field),
                          Fx.SchemaTransformation.transform({
                            decode: ({ NameServer: content }) => content,
                            encode: (content) => ({
                              NameServer: content,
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
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        GetReusableDelegationSetResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetReusableDelegationSetResponse: content }) => content,
          encode: (content) => ({
            GetReusableDelegationSetResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.DelegationSetNotReusable,
    route53Errors.InvalidInput,
    route53Errors.NoSuchDelegationSet,
  ],
} as const;

const getReusableDelegationSetLimitOperation = {
  name: "GetReusableDelegationSetLimit",
  method: "GET",
  path: "/2013-04-01/reusabledelegationsetlimit/:DelegationSetId/:Type",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetReusableDelegationSetLimitRequest.mapFields(
      Fx.Struct.pick(["DelegationSetId", "Type"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetReusableDelegationSetLimitRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetReusableDelegationSetLimitResponse:
        GetReusableDelegationSetLimitResponse.mapFields(
          Fx.Struct.evolve({
            Limit: (field) =>
              field.mapFields(
                Fx.Struct.evolve({
                  Value: (field) => Schema.toCodecStringTree(field),
                }),
              ),
            Count: (field) => Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        GetReusableDelegationSetLimitResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetReusableDelegationSetLimitResponse: content }) =>
            content,
          encode: (content) => ({
            GetReusableDelegationSetLimitResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchDelegationSet],
} as const;

const getTrafficPolicyOperation = {
  name: "GetTrafficPolicy",
  method: "GET",
  path: "/2013-04-01/trafficpolicy/:Id/:Version",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetTrafficPolicyRequest.mapFields(
      Fx.Struct.pick(["Version", "Id"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetTrafficPolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetTrafficPolicyResponse: GetTrafficPolicyResponse.mapFields(
        Fx.Struct.evolve({
          TrafficPolicy: (field) =>
            field.mapFields(
              Fx.Struct.evolve({
                Version: (field) => Schema.toCodecStringTree(field),
              }),
            ),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        GetTrafficPolicyResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetTrafficPolicyResponse: content }) => content,
          encode: (content) => ({
            GetTrafficPolicyResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchTrafficPolicy],
} as const;

const getTrafficPolicyInstanceOperation = {
  name: "GetTrafficPolicyInstance",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstance/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: GetTrafficPolicyInstanceRequest.mapFields(Fx.Struct.pick(["Id"])),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetTrafficPolicyInstanceRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetTrafficPolicyInstanceResponse:
        GetTrafficPolicyInstanceResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicyInstance: (field) =>
              field.mapFields(
                Fx.Struct.evolve({
                  TTL: (field) => Schema.toCodecStringTree(field),
                  TrafficPolicyVersion: (field) =>
                    Schema.toCodecStringTree(field),
                }),
              ),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        GetTrafficPolicyInstanceResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetTrafficPolicyInstanceResponse: content }) => content,
          encode: (content) => ({
            GetTrafficPolicyInstanceResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const getTrafficPolicyInstanceCountOperation = {
  name: "GetTrafficPolicyInstanceCount",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstancecount",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {},
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: GetTrafficPolicyInstanceCountRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      GetTrafficPolicyInstanceCountResponse:
        GetTrafficPolicyInstanceCountResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicyInstanceCount: (field) =>
              Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        GetTrafficPolicyInstanceCountResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ GetTrafficPolicyInstanceCountResponse: content }) =>
            content,
          encode: (content) => ({
            GetTrafficPolicyInstanceCountResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [],
} as const;

const listCidrBlocksOperation = {
  name: "ListCidrBlocks",
  method: "GET",
  path: "/2013-04-01/cidrcollection/:CollectionId/cidrblocks",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "CidrBlocks",
    pageSize: "MaxResults",
  },
  requestFields: {
    params: ListCidrBlocksRequest.mapFields(Fx.Struct.pick(["CollectionId"])),
    query: ListCidrBlocksRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "LocationName"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nexttoken",
        MaxResults: "maxresults",
        LocationName: "location",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListCidrBlocksRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListCidrBlocksResponse: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListCidrBlocksResponse),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListCidrBlocksResponse.mapFields(
          Fx.Struct.evolve({
            CidrBlocks: (field) =>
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
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListCidrBlocksResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListCidrBlocksResponse: content }) => content,
          encode: (content) => ({
            ListCidrBlocksResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchCidrCollectionException,
    route53Errors.NoSuchCidrLocationException,
  ],
} as const;

const listCidrCollectionsOperation = {
  name: "ListCidrCollections",
  method: "GET",
  path: "/2013-04-01/cidrcollection",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "CidrCollections",
    pageSize: "MaxResults",
  },
  requestFields: {
    query: ListCidrCollectionsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nexttoken",
        MaxResults: "maxresults",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListCidrCollectionsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListCidrCollectionsResponse: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListCidrCollectionsResponse),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListCidrCollectionsResponse.mapFields(
          Fx.Struct.evolve({
            CidrCollections: (field) =>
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
                            Version: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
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
        ListCidrCollectionsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListCidrCollectionsResponse: content }) => content,
          encode: (content) => ({
            ListCidrCollectionsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput],
} as const;

const listCidrLocationsOperation = {
  name: "ListCidrLocations",
  method: "GET",
  path: "/2013-04-01/cidrcollection/:CollectionId",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "CidrLocations",
    pageSize: "MaxResults",
  },
  requestFields: {
    params: ListCidrLocationsRequest.mapFields(
      Fx.Struct.pick(["CollectionId"]),
    ),
    query: ListCidrLocationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nexttoken",
        MaxResults: "maxresults",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListCidrLocationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListCidrLocationsResponse: Schema.Union([
        Schema.Literal("").pipe(
          Schema.decodeTo(
            Schema.toType(ListCidrLocationsResponse),
            Fx.SchemaTransformation.transform({
              decode: () => ({}),
              encode: () => "",
            }),
          ),
        ),
        ListCidrLocationsResponse.mapFields(
          Fx.Struct.evolve({
            CidrLocations: (field) =>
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
          }),
        ),
      ]),
    }).pipe(
      Schema.decodeTo(
        ListCidrLocationsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListCidrLocationsResponse: content }) => content,
          encode: (content) => ({
            ListCidrLocationsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchCidrCollectionException,
  ],
} as const;

const listGeoLocationsOperation = {
  name: "ListGeoLocations",
  method: "GET",
  path: "/2013-04-01/geolocations",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListGeoLocationsRequest.mapFields(
      Fx.Struct.pick([
        "StartContinentCode",
        "StartCountryCode",
        "MaxItems",
        "StartSubdivisionCode",
      ]),
    ).pipe(
      Schema.encodeKeys({
        StartContinentCode: "startcontinentcode",
        StartCountryCode: "startcountrycode",
        MaxItems: "maxitems",
        StartSubdivisionCode: "startsubdivisioncode",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListGeoLocationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListGeoLocationsResponse: ListGeoLocationsResponse.mapFields(
        Fx.Struct.evolve({
          GeoLocationDetailsList: (field) =>
            Schema.Union([
              Schema.Struct({
                GeoLocationDetails: Schema.ArrayEnsure(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.value),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.value,
                  ]),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ GeoLocationDetails: content }) => content,
                    encode: (content) => ({
                      GeoLocationDetails: content,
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
          IsTruncated: (field) => Schema.toCodecStringTree(field),
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListGeoLocationsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListGeoLocationsResponse: content }) => content,
          encode: (content) => ({
            ListGeoLocationsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput],
} as const;

const listHealthChecksOperation = {
  name: "ListHealthChecks",
  method: "GET",
  path: "/2013-04-01/healthcheck",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "HealthChecks",
    pageSize: "MaxItems",
  },
  requestFields: {
    query: ListHealthChecksRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
    ).pipe(
      Schema.encodeKeys({
        Marker: "marker",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListHealthChecksRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListHealthChecksResponse: ListHealthChecksResponse.mapFields(
        Fx.Struct.evolve({
          HealthChecks: (field) =>
            Schema.Union([
              Schema.Struct({
                HealthCheck: Schema.ArrayEnsure(
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      LinkedService: (field) =>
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
                      HealthCheckConfig: (field) =>
                        field.mapFields(
                          Fx.Struct.evolve({
                            Port: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            RequestInterval: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            FailureThreshold: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            MeasureLatency: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            Inverted: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            Disabled: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            HealthThreshold: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                            ChildHealthChecks: (field) =>
                              Schema.optionalKey(
                                Schema.Union([
                                  Schema.Struct({
                                    ChildHealthCheck: Schema.ArrayEnsure(
                                      field.schema.value,
                                    ),
                                  }).pipe(
                                    Schema.decodeTo(
                                      Schema.toType(field.schema),
                                      Fx.SchemaTransformation.transform({
                                        decode: ({
                                          ChildHealthCheck: content,
                                        }) => content,
                                        encode: (content) => ({
                                          ChildHealthCheck: content,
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
                            EnableSNI: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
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
                      HealthCheckVersion: (field) =>
                        Schema.toCodecStringTree(field),
                      CloudWatchAlarmConfiguration: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              EvaluationPeriods: (field) =>
                                Schema.toCodecStringTree(field),
                              Threshold: (field) =>
                                Schema.toCodecStringTree(field),
                              Period: (field) =>
                                Schema.toCodecStringTree(field),
                              Dimensions: (field) =>
                                Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Struct({
                                      Dimension: Schema.ArrayEnsure(
                                        field.schema.value,
                                      ),
                                    }).pipe(
                                      Schema.decodeTo(
                                        Schema.toType(field.schema),
                                        Fx.SchemaTransformation.transform({
                                          decode: ({ Dimension: content }) =>
                                            content,
                                          encode: (content) => ({
                                            Dimension: content,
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
                            }),
                          ),
                        ),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ HealthCheck: content }) => content,
                    encode: (content) => ({
                      HealthCheck: content,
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
          IsTruncated: (field) => Schema.toCodecStringTree(field),
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListHealthChecksResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListHealthChecksResponse: content }) => content,
          encode: (content) => ({
            ListHealthChecksResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.IncompatibleVersion, route53Errors.InvalidInput],
} as const;

const listHostedZonesOperation = {
  name: "ListHostedZones",
  method: "GET",
  path: "/2013-04-01/hostedzone",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
    items: "HostedZones",
    pageSize: "MaxItems",
  },
  requestFields: {
    query: ListHostedZonesRequest.mapFields(
      Fx.Struct.pick([
        "DelegationSetId",
        "HostedZoneType",
        "Marker",
        "MaxItems",
      ]),
    ).pipe(
      Schema.encodeKeys({
        DelegationSetId: "delegationsetid",
        HostedZoneType: "hostedzonetype",
        Marker: "marker",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListHostedZonesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListHostedZonesResponse: ListHostedZonesResponse.mapFields(
        Fx.Struct.evolve({
          HostedZones: (field) =>
            Schema.Union([
              Schema.Struct({
                HostedZone: Schema.ArrayEnsure(
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      Config: (field) =>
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
                                PrivateZone: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ResourceRecordSetCount: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      LinkedService: (field) =>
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
                      Features: (field) =>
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
                                FailureReasons: (field) =>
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
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ HostedZone: content }) => content,
                    encode: (content) => ({
                      HostedZone: content,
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
          IsTruncated: (field) => Schema.toCodecStringTree(field),
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListHostedZonesResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListHostedZonesResponse: content }) => content,
          encode: (content) => ({
            ListHostedZonesResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.DelegationSetNotReusable,
    route53Errors.InvalidInput,
    route53Errors.NoSuchDelegationSet,
  ],
} as const;

const listHostedZonesByNameOperation = {
  name: "ListHostedZonesByName",
  method: "GET",
  path: "/2013-04-01/hostedzonesbyname",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListHostedZonesByNameRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "MaxItems", "DNSName"]),
    ).pipe(
      Schema.encodeKeys({
        HostedZoneId: "hostedzoneid",
        MaxItems: "maxitems",
        DNSName: "dnsname",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListHostedZonesByNameRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListHostedZonesByNameResponse: ListHostedZonesByNameResponse.mapFields(
        Fx.Struct.evolve({
          HostedZones: (field) =>
            Schema.Union([
              Schema.Struct({
                HostedZone: Schema.ArrayEnsure(
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      Config: (field) =>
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
                                PrivateZone: (field) =>
                                  Schema.optionalKey(
                                    Schema.toCodecStringTree(field.schema),
                                  ),
                              }),
                            ),
                          ]),
                        ),
                      ResourceRecordSetCount: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      LinkedService: (field) =>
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
                      Features: (field) =>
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
                                FailureReasons: (field) =>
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
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ HostedZone: content }) => content,
                    encode: (content) => ({
                      HostedZone: content,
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
          IsTruncated: (field) => Schema.toCodecStringTree(field),
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListHostedZonesByNameResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListHostedZonesByNameResponse: content }) => content,
          encode: (content) => ({
            ListHostedZonesByNameResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidDomainName, route53Errors.InvalidInput],
} as const;

const listHostedZonesByVPCOperation = {
  name: "ListHostedZonesByVPC",
  method: "GET",
  path: "/2013-04-01/hostedzonesbyvpc",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListHostedZonesByVPCRequest.mapFields(
      Fx.Struct.pick(["VPCRegion", "NextToken", "VPCId", "MaxItems"]),
    ).pipe(
      Schema.encodeKeys({
        VPCRegion: "vpcregion",
        NextToken: "nexttoken",
        VPCId: "vpcid",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListHostedZonesByVPCRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListHostedZonesByVPCResponse: ListHostedZonesByVPCResponse.mapFields(
        Fx.Struct.evolve({
          HostedZoneSummaries: (field) =>
            Schema.Union([
              Schema.Struct({
                HostedZoneSummary: Schema.ArrayEnsure(
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      Owner: (field) =>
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
                          field,
                        ]),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ HostedZoneSummary: content }) => content,
                    encode: (content) => ({
                      HostedZoneSummary: content,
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
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListHostedZonesByVPCResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListHostedZonesByVPCResponse: content }) => content,
          encode: (content) => ({
            ListHostedZonesByVPCResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.InvalidPaginationToken],
} as const;

const listQueryLoggingConfigsOperation = {
  name: "ListQueryLoggingConfigs",
  method: "GET",
  path: "/2013-04-01/queryloggingconfig",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "QueryLoggingConfigs",
    pageSize: "MaxResults",
  },
  requestFields: {
    query: ListQueryLoggingConfigsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "HostedZoneId", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nexttoken",
        HostedZoneId: "hostedzoneid",
        MaxResults: "maxresults",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListQueryLoggingConfigsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListQueryLoggingConfigsResponse:
        ListQueryLoggingConfigsResponse.mapFields(
          Fx.Struct.evolve({
            QueryLoggingConfigs: (field) =>
              Schema.Union([
                Schema.Struct({
                  QueryLoggingConfig: Schema.ArrayEnsure(field.value),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ QueryLoggingConfig: content }) => content,
                      encode: (content) => ({
                        QueryLoggingConfig: content,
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
        ListQueryLoggingConfigsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListQueryLoggingConfigsResponse: content }) => content,
          encode: (content) => ({
            ListQueryLoggingConfigsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.InvalidPaginationToken,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const listResourceRecordSetsOperation = {
  name: "ListResourceRecordSets",
  method: "GET",
  path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    query: ListResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick([
        "StartRecordType",
        "StartRecordIdentifier",
        "MaxItems",
        "StartRecordName",
      ]),
    ).pipe(
      Schema.encodeKeys({
        StartRecordType: "type",
        StartRecordIdentifier: "identifier",
        MaxItems: "maxitems",
        StartRecordName: "name",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListResourceRecordSetsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListResourceRecordSetsResponse: ListResourceRecordSetsResponse.mapFields(
        Fx.Struct.evolve({
          ResourceRecordSets: (field) =>
            Schema.Union([
              Schema.Struct({
                ResourceRecordSet: Schema.ArrayEnsure(
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      Weight: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      GeoLocation: (field) =>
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
                      MultiValueAnswer: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      TTL: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      ResourceRecords: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              ResourceRecord: Schema.ArrayEnsure(
                                field.schema.value,
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ ResourceRecord: content }) =>
                                    content,
                                  encode: (content) => ({
                                    ResourceRecord: content,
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
                      AliasTarget: (field) =>
                        Schema.optionalKey(
                          field.schema.mapFields(
                            Fx.Struct.evolve({
                              EvaluateTargetHealth: (field) =>
                                Schema.toCodecStringTree(field),
                            }),
                          ),
                        ),
                      GeoProximityLocation: (field) =>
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
                                Bias: (field) =>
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
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ ResourceRecordSet: content }) => content,
                    encode: (content) => ({
                      ResourceRecordSet: content,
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
          IsTruncated: (field) => Schema.toCodecStringTree(field),
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListResourceRecordSetsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListResourceRecordSetsResponse: content }) => content,
          encode: (content) => ({
            ListResourceRecordSetsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHostedZone],
} as const;

const listReusableDelegationSetsOperation = {
  name: "ListReusableDelegationSets",
  method: "GET",
  path: "/2013-04-01/delegationset",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListReusableDelegationSetsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
    ).pipe(
      Schema.encodeKeys({
        Marker: "marker",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListReusableDelegationSetsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListReusableDelegationSetsResponse:
        ListReusableDelegationSetsResponse.mapFields(
          Fx.Struct.evolve({
            DelegationSets: (field) =>
              Schema.Union([
                Schema.Struct({
                  DelegationSet: Schema.ArrayEnsure(
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        NameServers: (field) =>
                          Schema.Union([
                            Schema.Struct({
                              NameServer: Schema.ArrayEnsure(field.value),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ NameServer: content }) => content,
                                  encode: (content) => ({
                                    NameServer: content,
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
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ DelegationSet: content }) => content,
                      encode: (content) => ({
                        DelegationSet: content,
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
            IsTruncated: (field) => Schema.toCodecStringTree(field),
            MaxItems: (field) => Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        ListReusableDelegationSetsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListReusableDelegationSetsResponse: content }) => content,
          encode: (content) => ({
            ListReusableDelegationSetsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/2013-04-01/tags/:ResourceType/:ResourceId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceId", "ResourceType"]),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListTagsForResourceRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTagsForResourceResponse: ListTagsForResourceResponse.mapFields(
        Fx.Struct.evolve({
          ResourceTagSet: (field) =>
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
                  Tags: (field) =>
                    Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          Tag: Schema.ArrayEnsure(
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
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListTagsForResourceResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTagsForResourceResponse: content }) => content,
          encode: (content) => ({
            ListTagsForResourceResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
    route53Errors.ThrottlingException,
  ],
} as const;

const listTagsForResourcesOperation = {
  name: "ListTagsForResources",
  method: "POST",
  path: "/2013-04-01/tags/:ResourceType",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListTagsForResourcesRequest.mapFields(
      Fx.Struct.pick(["ResourceType"]),
    ),
    payload: ListTagsForResourcesRequest.mapFields(
      Fx.Struct.pick(["ResourceIds"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              ListTagsForResourcesRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                ResourceIds: {
                  ResourceId: Fx.Array.map(value.ResourceIds, (item) => item),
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
    body: true,
  },
  input: ListTagsForResourcesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTagsForResourcesResponse: ListTagsForResourcesResponse.mapFields(
        Fx.Struct.evolve({
          ResourceTagSets: (field) =>
            Schema.Union([
              Schema.Struct({
                ResourceTagSet: Schema.ArrayEnsure(
                  Schema.Union([
                    Schema.Literal("").pipe(
                      Schema.decodeTo(
                        Schema.toType(field.value),
                        Fx.SchemaTransformation.transform({
                          decode: () => ({}),
                          encode: () => "",
                        }),
                      ),
                    ),
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        Tags: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                Tag: Schema.ArrayEnsure(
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
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ ResourceTagSet: content }) => content,
                    encode: (content) => ({
                      ResourceTagSet: content,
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
        ListTagsForResourcesResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTagsForResourcesResponse: content }) => content,
          encode: (content) => ({
            ListTagsForResourcesResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
    route53Errors.ThrottlingException,
  ],
} as const;

const listTrafficPoliciesOperation = {
  name: "ListTrafficPolicies",
  method: "GET",
  path: "/2013-04-01/trafficpolicies",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListTrafficPoliciesRequest.mapFields(
      Fx.Struct.pick(["TrafficPolicyIdMarker", "MaxItems"]),
    ).pipe(
      Schema.encodeKeys({
        TrafficPolicyIdMarker: "trafficpolicyid",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListTrafficPoliciesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTrafficPoliciesResponse: ListTrafficPoliciesResponse.mapFields(
        Fx.Struct.evolve({
          TrafficPolicySummaries: (field) =>
            Schema.Union([
              Schema.Struct({
                TrafficPolicySummary: Schema.ArrayEnsure(
                  field.value.mapFields(
                    Fx.Struct.evolve({
                      LatestVersion: (field) => Schema.toCodecStringTree(field),
                      TrafficPolicyCount: (field) =>
                        Schema.toCodecStringTree(field),
                    }),
                  ),
                ),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ TrafficPolicySummary: content }) => content,
                    encode: (content) => ({
                      TrafficPolicySummary: content,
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
          IsTruncated: (field) => Schema.toCodecStringTree(field),
          MaxItems: (field) => Schema.toCodecStringTree(field),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        ListTrafficPoliciesResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTrafficPoliciesResponse: content }) => content,
          encode: (content) => ({
            ListTrafficPoliciesResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput],
} as const;

const listTrafficPolicyInstancesOperation = {
  name: "ListTrafficPolicyInstances",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstances",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListTrafficPolicyInstancesRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyInstanceNameMarker",
        "TrafficPolicyInstanceTypeMarker",
        "HostedZoneIdMarker",
        "MaxItems",
      ]),
    ).pipe(
      Schema.encodeKeys({
        TrafficPolicyInstanceNameMarker: "trafficpolicyinstancename",
        TrafficPolicyInstanceTypeMarker: "trafficpolicyinstancetype",
        HostedZoneIdMarker: "hostedzoneid",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListTrafficPolicyInstancesRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTrafficPolicyInstancesResponse:
        ListTrafficPolicyInstancesResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicyInstances: (field) =>
              Schema.Union([
                Schema.Struct({
                  TrafficPolicyInstance: Schema.ArrayEnsure(
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        TTL: (field) => Schema.toCodecStringTree(field),
                        TrafficPolicyVersion: (field) =>
                          Schema.toCodecStringTree(field),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ TrafficPolicyInstance: content }) => content,
                      encode: (content) => ({
                        TrafficPolicyInstance: content,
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
            IsTruncated: (field) => Schema.toCodecStringTree(field),
            MaxItems: (field) => Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        ListTrafficPolicyInstancesResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTrafficPolicyInstancesResponse: content }) => content,
          encode: (content) => ({
            ListTrafficPolicyInstancesResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const listTrafficPolicyInstancesByHostedZoneOperation = {
  name: "ListTrafficPolicyInstancesByHostedZone",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstances/hostedzone",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListTrafficPolicyInstancesByHostedZoneRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyInstanceNameMarker",
        "HostedZoneId",
        "TrafficPolicyInstanceTypeMarker",
        "MaxItems",
      ]),
    ).pipe(
      Schema.encodeKeys({
        TrafficPolicyInstanceNameMarker: "trafficpolicyinstancename",
        HostedZoneId: "id",
        TrafficPolicyInstanceTypeMarker: "trafficpolicyinstancetype",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListTrafficPolicyInstancesByHostedZoneRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTrafficPolicyInstancesByHostedZoneResponse:
        ListTrafficPolicyInstancesByHostedZoneResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicyInstances: (field) =>
              Schema.Union([
                Schema.Struct({
                  TrafficPolicyInstance: Schema.ArrayEnsure(
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        TTL: (field) => Schema.toCodecStringTree(field),
                        TrafficPolicyVersion: (field) =>
                          Schema.toCodecStringTree(field),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ TrafficPolicyInstance: content }) => content,
                      encode: (content) => ({
                        TrafficPolicyInstance: content,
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
            IsTruncated: (field) => Schema.toCodecStringTree(field),
            MaxItems: (field) => Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        ListTrafficPolicyInstancesByHostedZoneResponse,
        Fx.SchemaTransformation.transform({
          decode: ({
            ListTrafficPolicyInstancesByHostedZoneResponse: content,
          }) => content,
          encode: (content) => ({
            ListTrafficPolicyInstancesByHostedZoneResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const listTrafficPolicyInstancesByPolicyOperation = {
  name: "ListTrafficPolicyInstancesByPolicy",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstances/trafficpolicy",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: ListTrafficPolicyInstancesByPolicyRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyInstanceNameMarker",
        "TrafficPolicyId",
        "TrafficPolicyInstanceTypeMarker",
        "HostedZoneIdMarker",
        "MaxItems",
        "TrafficPolicyVersion",
      ]),
    ).pipe(
      Schema.encodeKeys({
        TrafficPolicyInstanceNameMarker: "trafficpolicyinstancename",
        TrafficPolicyId: "id",
        TrafficPolicyInstanceTypeMarker: "trafficpolicyinstancetype",
        HostedZoneIdMarker: "hostedzoneid",
        MaxItems: "maxitems",
        TrafficPolicyVersion: "version",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListTrafficPolicyInstancesByPolicyRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTrafficPolicyInstancesByPolicyResponse:
        ListTrafficPolicyInstancesByPolicyResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicyInstances: (field) =>
              Schema.Union([
                Schema.Struct({
                  TrafficPolicyInstance: Schema.ArrayEnsure(
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        TTL: (field) => Schema.toCodecStringTree(field),
                        TrafficPolicyVersion: (field) =>
                          Schema.toCodecStringTree(field),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ TrafficPolicyInstance: content }) => content,
                      encode: (content) => ({
                        TrafficPolicyInstance: content,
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
            IsTruncated: (field) => Schema.toCodecStringTree(field),
            MaxItems: (field) => Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        ListTrafficPolicyInstancesByPolicyResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTrafficPolicyInstancesByPolicyResponse: content }) =>
            content,
          encode: (content) => ({
            ListTrafficPolicyInstancesByPolicyResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicy,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const listTrafficPolicyVersionsOperation = {
  name: "ListTrafficPolicyVersions",
  method: "GET",
  path: "/2013-04-01/trafficpolicies/:Id/versions",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListTrafficPolicyVersionsRequest.mapFields(Fx.Struct.pick(["Id"])),
    query: ListTrafficPolicyVersionsRequest.mapFields(
      Fx.Struct.pick(["TrafficPolicyVersionMarker", "MaxItems"]),
    ).pipe(
      Schema.encodeKeys({
        TrafficPolicyVersionMarker: "trafficpolicyversion",
        MaxItems: "maxitems",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListTrafficPolicyVersionsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListTrafficPolicyVersionsResponse:
        ListTrafficPolicyVersionsResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicies: (field) =>
              Schema.Union([
                Schema.Struct({
                  TrafficPolicy: Schema.ArrayEnsure(
                    field.value.mapFields(
                      Fx.Struct.evolve({
                        Version: (field) => Schema.toCodecStringTree(field),
                      }),
                    ),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ TrafficPolicy: content }) => content,
                      encode: (content) => ({
                        TrafficPolicy: content,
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
            IsTruncated: (field) => Schema.toCodecStringTree(field),
            MaxItems: (field) => Schema.toCodecStringTree(field),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        ListTrafficPolicyVersionsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListTrafficPolicyVersionsResponse: content }) => content,
          encode: (content) => ({
            ListTrafficPolicyVersionsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchTrafficPolicy],
} as const;

const listVPCAssociationAuthorizationsOperation = {
  name: "ListVPCAssociationAuthorizations",
  method: "GET",
  path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: ListVPCAssociationAuthorizationsRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    query: ListVPCAssociationAuthorizationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Schema.encodeKeys({
        NextToken: "nexttoken",
        MaxResults: "maxresults",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: ListVPCAssociationAuthorizationsRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      ListVPCAssociationAuthorizationsResponse:
        ListVPCAssociationAuthorizationsResponse.mapFields(
          Fx.Struct.evolve({
            VPCs: (field) =>
              Schema.Union([
                Schema.Struct({
                  VPC: Schema.ArrayEnsure(
                    Schema.Union([
                      Schema.Literal("").pipe(
                        Schema.decodeTo(
                          Schema.toType(field.value),
                          Fx.SchemaTransformation.transform({
                            decode: () => ({}),
                            encode: () => "",
                          }),
                        ),
                      ),
                      field.value,
                    ]),
                  ),
                }).pipe(
                  Schema.decodeTo(
                    Schema.toType(field),
                    Fx.SchemaTransformation.transform({
                      decode: ({ VPC: content }) => content,
                      encode: (content) => ({
                        VPC: content,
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
        ListVPCAssociationAuthorizationsResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ ListVPCAssociationAuthorizationsResponse: content }) =>
            content,
          encode: (content) => ({
            ListVPCAssociationAuthorizationsResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.InvalidPaginationToken,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const testDNSAnswerOperation = {
  name: "TestDNSAnswer",
  method: "GET",
  path: "/2013-04-01/testdnsanswer",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    query: TestDNSAnswerRequest.mapFields(
      Fx.Struct.pick([
        "RecordName",
        "EDNS0ClientSubnetIP",
        "RecordType",
        "HostedZoneId",
        "ResolverIP",
        "EDNS0ClientSubnetMask",
      ]),
    ).pipe(
      Schema.encodeKeys({
        RecordName: "recordname",
        EDNS0ClientSubnetIP: "edns0clientsubnetip",
        RecordType: "recordtype",
        HostedZoneId: "hostedzoneid",
        ResolverIP: "resolverip",
        EDNS0ClientSubnetMask: "edns0clientsubnetmask",
      }),
    ),
  },
  restXml: {
    query: {},
    successBody: "application/xml",
    status: 200,
    body: false,
  },
  input: TestDNSAnswerRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      TestDNSAnswerResponse: TestDNSAnswerResponse.mapFields(
        Fx.Struct.evolve({
          RecordData: (field) =>
            Schema.Union([
              Schema.Struct({
                RecordDataEntry: Schema.ArrayEnsure(field.value),
              }).pipe(
                Schema.decodeTo(
                  Schema.toType(field),
                  Fx.SchemaTransformation.transform({
                    decode: ({ RecordDataEntry: content }) => content,
                    encode: (content) => ({
                      RecordDataEntry: content,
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
        TestDNSAnswerResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ TestDNSAnswerResponse: content }) => content,
          encode: (content) => ({
            TestDNSAnswerResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHostedZone],
} as const;

const updateHealthCheckOperation = {
  name: "UpdateHealthCheck",
  method: "POST",
  path: "/2013-04-01/healthcheck/:HealthCheckId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateHealthCheckRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
    ),
    payload: UpdateHealthCheckRequest.mapFields(
      Fx.Struct.pick([
        "EnableSNI",
        "ChildHealthChecks",
        "Port",
        "ResetElements",
        "Regions",
        "SearchString",
        "InsufficientDataHealthStatus",
        "HealthCheckVersion",
        "ResourcePath",
        "FullyQualifiedDomainName",
        "Inverted",
        "HealthThreshold",
        "AlarmIdentifier",
        "FailureThreshold",
        "IPAddress",
        "Disabled",
      ]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateHealthCheckRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                HealthCheckVersion: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.HealthCheckVersion),
                    (_field) => _field,
                  ),
                ),
                IPAddress: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.IPAddress),
                    (_field) => _field,
                  ),
                ),
                Port: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Port),
                    (_field) => _field,
                  ),
                ),
                ResourcePath: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ResourcePath),
                    (_field) => _field,
                  ),
                ),
                FullyQualifiedDomainName: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.FullyQualifiedDomainName),
                    (_field) => _field,
                  ),
                ),
                SearchString: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.SearchString),
                    (_field) => _field,
                  ),
                ),
                FailureThreshold: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.FailureThreshold),
                    (_field) => _field,
                  ),
                ),
                Inverted: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Inverted),
                    (_field) => _field,
                  ),
                ),
                Disabled: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Disabled),
                    (_field) => _field,
                  ),
                ),
                HealthThreshold: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.HealthThreshold),
                    (_field) => _field,
                  ),
                ),
                ChildHealthChecks: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ChildHealthChecks),
                    (_field) => ({
                      ChildHealthCheck: Fx.Array.map(_field, (item) => item),
                    }),
                  ),
                ),
                EnableSNI: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.EnableSNI),
                    (_field) => _field,
                  ),
                ),
                Regions: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Regions),
                    (_field) => ({
                      Region: Fx.Array.map(_field, (item) => item),
                    }),
                  ),
                ),
                AlarmIdentifier: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.AlarmIdentifier),
                    (_field) => ({
                      Region: _field.Region,
                      Name: _field.Name,
                    }),
                  ),
                ),
                InsufficientDataHealthStatus: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(
                      value.InsufficientDataHealthStatus,
                    ),
                    (_field) => _field,
                  ),
                ),
                ResetElements: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.ResetElements),
                    (_field) => ({
                      ResettableElementName: Fx.Array.map(
                        _field,
                        (item) => item,
                      ),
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
    body: true,
  },
  input: UpdateHealthCheckRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateHealthCheckResponse: UpdateHealthCheckResponse.mapFields(
        Fx.Struct.evolve({
          HealthCheck: (field) =>
            field.mapFields(
              Fx.Struct.evolve({
                LinkedService: (field) =>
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
                HealthCheckConfig: (field) =>
                  field.mapFields(
                    Fx.Struct.evolve({
                      Port: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      RequestInterval: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      FailureThreshold: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      MeasureLatency: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Inverted: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Disabled: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      HealthThreshold: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      ChildHealthChecks: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              ChildHealthCheck: Schema.ArrayEnsure(
                                field.schema.value,
                              ),
                            }).pipe(
                              Schema.decodeTo(
                                Schema.toType(field.schema),
                                Fx.SchemaTransformation.transform({
                                  decode: ({ ChildHealthCheck: content }) =>
                                    content,
                                  encode: (content) => ({
                                    ChildHealthCheck: content,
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
                      EnableSNI: (field) =>
                        Schema.optionalKey(
                          Schema.toCodecStringTree(field.schema),
                        ),
                      Regions: (field) =>
                        Schema.optionalKey(
                          Schema.Union([
                            Schema.Struct({
                              Region: Schema.ArrayEnsure(field.schema.value),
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
                HealthCheckVersion: (field) => Schema.toCodecStringTree(field),
                CloudWatchAlarmConfiguration: (field) =>
                  Schema.optionalKey(
                    field.schema.mapFields(
                      Fx.Struct.evolve({
                        EvaluationPeriods: (field) =>
                          Schema.toCodecStringTree(field),
                        Threshold: (field) => Schema.toCodecStringTree(field),
                        Period: (field) => Schema.toCodecStringTree(field),
                        Dimensions: (field) =>
                          Schema.optionalKey(
                            Schema.Union([
                              Schema.Struct({
                                Dimension: Schema.ArrayEnsure(
                                  field.schema.value,
                                ),
                              }).pipe(
                                Schema.decodeTo(
                                  Schema.toType(field.schema),
                                  Fx.SchemaTransformation.transform({
                                    decode: ({ Dimension: content }) => content,
                                    encode: (content) => ({
                                      Dimension: content,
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
                  ),
              }),
            ),
        }),
      ),
    }).pipe(
      Schema.decodeTo(
        UpdateHealthCheckResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateHealthCheckResponse: content }) => content,
          encode: (content) => ({
            UpdateHealthCheckResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.HealthCheckVersionMismatch,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
  ],
} as const;

const updateHostedZoneCommentOperation = {
  name: "UpdateHostedZoneComment",
  method: "POST",
  path: "/2013-04-01/hostedzone/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateHostedZoneCommentRequest.mapFields(Fx.Struct.pick(["Id"])),
    payload: UpdateHostedZoneCommentRequest.mapFields(
      Fx.Struct.pick(["Comment"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateHostedZoneCommentRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                Comment: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.Comment),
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
    body: true,
  },
  input: UpdateHostedZoneCommentRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateHostedZoneCommentResponse:
        UpdateHostedZoneCommentResponse.mapFields(
          Fx.Struct.evolve({
            HostedZone: (field) =>
              field.mapFields(
                Fx.Struct.evolve({
                  Config: (field) =>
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
                            PrivateZone: (field) =>
                              Schema.optionalKey(
                                Schema.toCodecStringTree(field.schema),
                              ),
                          }),
                        ),
                      ]),
                    ),
                  ResourceRecordSetCount: (field) =>
                    Schema.optionalKey(Schema.toCodecStringTree(field.schema)),
                  LinkedService: (field) =>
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
                  Features: (field) =>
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
                            FailureReasons: (field) =>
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
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        UpdateHostedZoneCommentResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateHostedZoneCommentResponse: content }) => content,
          encode: (content) => ({
            UpdateHostedZoneCommentResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const updateHostedZoneFeaturesOperation = {
  name: "UpdateHostedZoneFeatures",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/features",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateHostedZoneFeaturesRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: UpdateHostedZoneFeaturesRequest.mapFields(
      Fx.Struct.pick(["EnableAcceleratedRecovery"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateHostedZoneFeaturesRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                EnableAcceleratedRecovery: Fx.Option.getOrUndefined(
                  Fx.Option.map(
                    Fx.Option.fromUndefinedOr(value.EnableAcceleratedRecovery),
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
    body: true,
  },
  input: UpdateHostedZoneFeaturesRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    route53Errors.InvalidInput,
    route53Errors.LimitsExceeded,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const updateTrafficPolicyCommentOperation = {
  name: "UpdateTrafficPolicyComment",
  method: "POST",
  path: "/2013-04-01/trafficpolicy/:Id/:Version",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateTrafficPolicyCommentRequest.mapFields(
      Fx.Struct.pick(["Version", "Id"]),
    ),
    payload: UpdateTrafficPolicyCommentRequest.mapFields(
      Fx.Struct.pick(["Comment"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateTrafficPolicyCommentRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                Comment: value.Comment,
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
    body: true,
  },
  input: UpdateTrafficPolicyCommentRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateTrafficPolicyCommentResponse:
        UpdateTrafficPolicyCommentResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicy: (field) =>
              field.mapFields(
                Fx.Struct.evolve({
                  Version: (field) => Schema.toCodecStringTree(field),
                }),
              ),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        UpdateTrafficPolicyCommentResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateTrafficPolicyCommentResponse: content }) => content,
          encode: (content) => ({
            UpdateTrafficPolicyCommentResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicy,
  ],
} as const;

const updateTrafficPolicyInstanceOperation = {
  name: "UpdateTrafficPolicyInstance",
  method: "POST",
  path: "/2013-04-01/trafficpolicyinstance/:Id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    params: UpdateTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    payload: UpdateTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick(["TrafficPolicyId", "TTL", "TrafficPolicyVersion"]),
    )
      .pipe(
        Schema.encodeTo(Schema.String, {
          encode: Fx.SchemaGetter.transform((value) =>
            xmlRequestWriter.build({
              UpdateTrafficPolicyInstanceRequest: {
                "@_xmlns": "https://route53.amazonaws.com/doc/2013-04-01/",
                TTL: value.TTL,
                TrafficPolicyId: value.TrafficPolicyId,
                TrafficPolicyVersion: value.TrafficPolicyVersion,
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
    body: true,
  },
  input: UpdateTrafficPolicyInstanceRequest,
  output: awsRestXmlOutput(
    Schema.Struct({
      UpdateTrafficPolicyInstanceResponse:
        UpdateTrafficPolicyInstanceResponse.mapFields(
          Fx.Struct.evolve({
            TrafficPolicyInstance: (field) =>
              field.mapFields(
                Fx.Struct.evolve({
                  TTL: (field) => Schema.toCodecStringTree(field),
                  TrafficPolicyVersion: (field) =>
                    Schema.toCodecStringTree(field),
                }),
              ),
          }),
        ),
    }).pipe(
      Schema.decodeTo(
        UpdateTrafficPolicyInstanceResponse,
        Fx.SchemaTransformation.transform({
          decode: ({ UpdateTrafficPolicyInstanceResponse: content }) => content,
          encode: (content) => ({
            UpdateTrafficPolicyInstanceResponse: content,
          }),
        }),
      ),
    ),
  ),
  errors: [
    route53Errors.ConflictingTypes,
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicy,
    route53Errors.NoSuchTrafficPolicyInstance,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

/** The makeRoute53Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(route53Service);
  const bindOperationPages = aws.bindOperationPages(route53Service);
  return {
    /** Activates a key-signing key (KSK) so that it can be used for signing by DNSSEC. This operation changes the KSK status to ACTIVE. */
    activateKeySigningKey: bindOperation(activateKeySigningKeyOperation),
    /** Associates an Amazon VPC with a private hosted zone. */
    associateVPCWithHostedZone: bindOperation(
      associateVPCWithHostedZoneOperation,
    ),
    /** Creates, changes, or deletes CIDR blocks within a collection. Contains authoritative IP information mapping blocks to one or multiple locations. */
    changeCidrCollection: bindOperation(changeCidrCollectionOperation),
    /** Creates, changes, or deletes a resource record set, which contains authoritative DNS information for a specified domain name or subdomain name. For example, you can use ChangeResourceRecordSets to create a resource record set that routes traffic for test.example.com to a web server that has an IP address of 192.0.2.44. */
    changeResourceRecordSets: bindOperation(changeResourceRecordSetsOperation),
    /** Adds, edits, or deletes tags for a health check or a hosted zone. */
    changeTagsForResource: bindOperation(changeTagsForResourceOperation),
    /** Creates a CIDR collection in the current Amazon Web Services account. */
    createCidrCollection: bindOperation(createCidrCollectionOperation),
    /** Creates a new health check. */
    createHealthCheck: bindOperation(createHealthCheckOperation),
    /** Creates a new public or private hosted zone. You create records in a public hosted zone to define how you want to route traffic on the internet for a domain, such as example.com, and its subdomains (apex.example.com, acme.example.com). You create records in a private hosted zone to define how you want to route traffic for a domain and its subdomains within one or more Amazon Virtual Private Clouds (Amazon VPCs). */
    createHostedZone: bindOperation(createHostedZoneOperation),
    /** Creates a new key-signing key (KSK) associated with a hosted zone. You can only have two KSKs per hosted zone. */
    createKeySigningKey: bindOperation(createKeySigningKeyOperation),
    /** Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group. */
    createQueryLoggingConfig: bindOperation(createQueryLoggingConfigOperation),
    /** Creates a delegation set (a group of four name servers) that can be reused by multiple hosted zones that were created by the same Amazon Web Services account. */
    createReusableDelegationSet: bindOperation(
      createReusableDelegationSetOperation,
    ),
    /** Creates a traffic policy, which you use to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). */
    createTrafficPolicy: bindOperation(createTrafficPolicyOperation),
    /** Creates resource record sets in a specified hosted zone based on the settings in a specified traffic policy version. In addition, CreateTrafficPolicyInstance associates the resource record sets with a specified domain name (such as example.com) or subdomain name (such as www.example.com). Amazon Route 53 responds to DNS queries for the domain or subdomain name by using the resource record sets that CreateTrafficPolicyInstance created. */
    createTrafficPolicyInstance: bindOperation(
      createTrafficPolicyInstanceOperation,
    ),
    /** Creates a new version of an existing traffic policy. When you create a new version of a traffic policy, you specify the ID of the traffic policy that you want to update and a JSON-formatted document that describes the new version. You use traffic policies to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). You can create a maximum of 1000 versions of a traffic policy. If you reach the limit and need to create another version, you'll need to start a new traffic policy. */
    createTrafficPolicyVersion: bindOperation(
      createTrafficPolicyVersionOperation,
    ),
    /** Authorizes the Amazon Web Services account that created a specified VPC to submit an AssociateVPCWithHostedZone request to associate the VPC with a specified hosted zone that was created by a different account. To submit a CreateVPCAssociationAuthorization request, you must use the account that created the hosted zone. After you authorize the association, use the account that created the VPC to submit an AssociateVPCWithHostedZone request. */
    createVPCAssociationAuthorization: bindOperation(
      createVPCAssociationAuthorizationOperation,
    ),
    /** Deactivates a key-signing key (KSK) so that it will not be used for signing by DNSSEC. This operation changes the KSK status to INACTIVE. */
    deactivateKeySigningKey: bindOperation(deactivateKeySigningKeyOperation),
    /** Deletes a CIDR collection in the current Amazon Web Services account. The collection must be empty before it can be deleted. */
    deleteCidrCollection: bindOperation(deleteCidrCollectionOperation),
    /** Deletes a health check. */
    deleteHealthCheck: bindOperation(deleteHealthCheckOperation),
    /** Deletes a hosted zone. */
    deleteHostedZone: bindOperation(deleteHostedZoneOperation),
    /** Deletes a key-signing key (KSK). Before you can delete a KSK, you must deactivate it. The KSK must be deactivated before you can delete it regardless of whether the hosted zone is enabled for DNSSEC signing. */
    deleteKeySigningKey: bindOperation(deleteKeySigningKeyOperation),
    /** Deletes a configuration for DNS query logging. If you delete a configuration, Amazon Route 53 stops sending query logs to CloudWatch Logs. Route 53 doesn't delete any logs that are already in CloudWatch Logs. */
    deleteQueryLoggingConfig: bindOperation(deleteQueryLoggingConfigOperation),
    /** Deletes a reusable delegation set. */
    deleteReusableDelegationSet: bindOperation(
      deleteReusableDelegationSetOperation,
    ),
    /** Deletes a traffic policy. */
    deleteTrafficPolicy: bindOperation(deleteTrafficPolicyOperation),
    /** Deletes a traffic policy instance and all of the resource record sets that Amazon Route 53 created when you created the instance. */
    deleteTrafficPolicyInstance: bindOperation(
      deleteTrafficPolicyInstanceOperation,
    ),
    /** Removes authorization to submit an AssociateVPCWithHostedZone request to associate a specified VPC with a hosted zone that was created by a different account. You must use the account that created the hosted zone to submit a DeleteVPCAssociationAuthorization request. */
    deleteVPCAssociationAuthorization: bindOperation(
      deleteVPCAssociationAuthorizationOperation,
    ),
    /** Disables DNSSEC signing in a specific hosted zone. This action does not deactivate any key-signing keys (KSKs) that are active in the hosted zone. */
    disableHostedZoneDNSSEC: bindOperation(disableHostedZoneDNSSECOperation),
    /** Disassociates an Amazon Virtual Private Cloud (Amazon VPC) from an Amazon Route 53 private hosted zone. Note the following: */
    disassociateVPCFromHostedZone: bindOperation(
      disassociateVPCFromHostedZoneOperation,
    ),
    /** Enables DNSSEC signing in a specific hosted zone. */
    enableHostedZoneDNSSEC: bindOperation(enableHostedZoneDNSSECOperation),
    /** Gets the specified limit for the current account, for example, the maximum number of health checks that you can create using the account. */
    getAccountLimit: bindOperation(getAccountLimitOperation),
    /** Returns the current status of a change batch request. The status is one of the following values: */
    getChange: bindOperation(getChangeOperation),
    /** Route 53 does not perform authorization for this API because it retrieves information that is already available to the public. */
    getCheckerIpRanges: bindOperation(getCheckerIpRangesOperation),
    /** Returns information about DNSSEC for a specific hosted zone, including the key-signing keys (KSKs) in the hosted zone. */
    getDNSSEC: bindOperation(getDNSSECOperation),
    /** Gets information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets. */
    getGeoLocation: bindOperation(getGeoLocationOperation),
    /** Gets information about a specified health check. */
    getHealthCheck: bindOperation(getHealthCheckOperation),
    /** Retrieves the number of health checks that are associated with the current Amazon Web Services account. */
    getHealthCheckCount: bindOperation(getHealthCheckCountOperation),
    /** Gets the reason that a specified health check failed most recently. */
    getHealthCheckLastFailureReason: bindOperation(
      getHealthCheckLastFailureReasonOperation,
    ),
    /** Gets status of a specified health check. */
    getHealthCheckStatus: bindOperation(getHealthCheckStatusOperation),
    /** Gets information about a specified hosted zone including the four name servers assigned to the hosted zone. */
    getHostedZone: bindOperation(getHostedZoneOperation),
    /** Retrieves the number of hosted zones that are associated with the current Amazon Web Services account. */
    getHostedZoneCount: bindOperation(getHostedZoneCountOperation),
    /** Gets the specified limit for a specified hosted zone, for example, the maximum number of records that you can create in the hosted zone. */
    getHostedZoneLimit: bindOperation(getHostedZoneLimitOperation),
    /** Gets information about a specified configuration for DNS query logging. */
    getQueryLoggingConfig: bindOperation(getQueryLoggingConfigOperation),
    /** Retrieves information about a specified reusable delegation set, including the four name servers that are assigned to the delegation set. */
    getReusableDelegationSet: bindOperation(getReusableDelegationSetOperation),
    /** Gets the maximum number of hosted zones that you can associate with the specified reusable delegation set. */
    getReusableDelegationSetLimit: bindOperation(
      getReusableDelegationSetLimitOperation,
    ),
    /** Gets information about a specific traffic policy version. */
    getTrafficPolicy: bindOperation(getTrafficPolicyOperation),
    /** Gets information about a specified traffic policy instance. */
    getTrafficPolicyInstance: bindOperation(getTrafficPolicyInstanceOperation),
    /** Gets the number of traffic policy instances that are associated with the current Amazon Web Services account. */
    getTrafficPolicyInstanceCount: bindOperation(
      getTrafficPolicyInstanceCountOperation,
    ),
    /** Returns a paginated list of location objects and their CIDR blocks. This call returns one page. Use listCidrBlocksPages to read subsequent pages. */
    listCidrBlocks: bindOperation(listCidrBlocksOperation),
    /** Returns a paginated list of CIDR collections in the Amazon Web Services account (metadata only). This call returns one page. Use listCidrCollectionsPages to read subsequent pages. */
    listCidrCollections: bindOperation(listCidrCollectionsOperation),
    /** Returns a paginated list of CIDR locations for the given collection (metadata only, does not include CIDR blocks). This call returns one page. Use listCidrLocationsPages to read subsequent pages. */
    listCidrLocations: bindOperation(listCidrLocationsOperation),
    /** Retrieves a list of supported geographic locations. */
    listGeoLocations: bindOperation(listGeoLocationsOperation),
    /** Retrieve a list of the health checks that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthChecksPages to read subsequent pages. */
    listHealthChecks: bindOperation(listHealthChecksOperation),
    /** Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account. The response includes a HostedZones child element for each hosted zone. This call returns one page. Use listHostedZonesPages to read subsequent pages. */
    listHostedZones: bindOperation(listHostedZonesOperation),
    /** Retrieves a list of your hosted zones in lexicographic order. The response includes a HostedZones child element for each hosted zone created by the current Amazon Web Services account. */
    listHostedZonesByName: bindOperation(listHostedZonesByNameOperation),
    /** Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account or Amazon Web Services service owns the hosted zones. The HostedZoneOwner structure in the response contains one of the following values: */
    listHostedZonesByVPC: bindOperation(listHostedZonesByVPCOperation),
    /** Lists the configurations for DNS query logging that are associated with the current Amazon Web Services account or the configuration that is associated with a specified hosted zone. This call returns one page. Use listQueryLoggingConfigsPages to read subsequent pages. */
    listQueryLoggingConfigs: bindOperation(listQueryLoggingConfigsOperation),
    /** Lists the resource record sets in a specified hosted zone. */
    listResourceRecordSets: bindOperation(listResourceRecordSetsOperation),
    /** Retrieves a list of the reusable delegation sets that are associated with the current Amazon Web Services account. */
    listReusableDelegationSets: bindOperation(
      listReusableDelegationSetsOperation,
    ),
    /** Lists tags for one health check or hosted zone. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Lists tags for up to 10 health checks or hosted zones. */
    listTagsForResources: bindOperation(listTagsForResourcesOperation),
    /** Gets information about the latest version for every traffic policy that is associated with the current Amazon Web Services account. Policies are listed in the order that they were created in. */
    listTrafficPolicies: bindOperation(listTrafficPoliciesOperation),
    /** Gets information about the traffic policy instances that you created by using the current Amazon Web Services account. */
    listTrafficPolicyInstances: bindOperation(
      listTrafficPolicyInstancesOperation,
    ),
    /** Gets information about the traffic policy instances that you created in a specified hosted zone. */
    listTrafficPolicyInstancesByHostedZone: bindOperation(
      listTrafficPolicyInstancesByHostedZoneOperation,
    ),
    /** Gets information about the traffic policy instances that you created by using a specify traffic policy version. */
    listTrafficPolicyInstancesByPolicy: bindOperation(
      listTrafficPolicyInstancesByPolicyOperation,
    ),
    /** Gets information about all of the versions for a specified traffic policy. */
    listTrafficPolicyVersions: bindOperation(
      listTrafficPolicyVersionsOperation,
    ),
    /** Gets a list of the VPCs that were created by other accounts and that can be associated with a specified hosted zone because you've submitted one or more CreateVPCAssociationAuthorization requests. */
    listVPCAssociationAuthorizations: bindOperation(
      listVPCAssociationAuthorizationsOperation,
    ),
    /** Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. */
    testDNSAnswer: bindOperation(testDNSAnswerOperation),
    /** Updates an existing health check. Note that some values can't be updated. */
    updateHealthCheck: bindOperation(updateHealthCheckOperation),
    /** Updates the comment for a specified hosted zone. */
    updateHostedZoneComment: bindOperation(updateHostedZoneCommentOperation),
    /** Updates the features configuration for a hosted zone. This operation allows you to enable or disable specific features for your hosted zone, such as accelerated recovery. */
    updateHostedZoneFeatures: bindOperation(updateHostedZoneFeaturesOperation),
    /** Updates the comment for a specified traffic policy version. */
    updateTrafficPolicyComment: bindOperation(
      updateTrafficPolicyCommentOperation,
    ),
    /** After you submit a UpdateTrafficPolicyInstance request, there's a brief delay while Route 53 creates the resource record sets that are specified in the traffic policy definition. Use GetTrafficPolicyInstance with the id of updated traffic policy instance confirm that the UpdateTrafficPolicyInstance request completed successfully. For more information, see the State response element. */
    updateTrafficPolicyInstance: bindOperation(
      updateTrafficPolicyInstanceOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCidrBlocksPages: bindOperationPages(listCidrBlocksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCidrCollectionsPages: bindOperationPages(listCidrCollectionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCidrLocationsPages: bindOperationPages(listCidrLocationsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHealthChecksPages: bindOperationPages(listHealthChecksOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHostedZonesPages: bindOperationPages(listHostedZonesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueryLoggingConfigsPages: bindOperationPages(
      listQueryLoggingConfigsOperation,
    ),
  };
});
