import {
  awsRestXmlDocument,
  awsRestXmlRequest,
  readWrappedRestXmlErrorDocument,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { map } from "effect/Effect";
import { Empty, encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick, renameKeys } from "effect/Struct";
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
  CreateHealthCheckSourceRequest,
  CreateHealthCheckSourceResponse,
  CreateHostedZoneRequest,
  CreateHostedZoneResponse,
  CreateKeySigningKeyRequest,
  CreateKeySigningKeyResponse,
  CreateQueryLoggingConfigRequest,
  CreateQueryLoggingConfigResponse,
  CreateResourceRecordSetProtectionsRequest,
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
  DeleteHealthCheckSourceRequest,
  DeleteHealthCheckSourceResponse,
  DeleteHostedZoneRequest,
  DeleteHostedZoneResponse,
  DeleteKeySigningKeyRequest,
  DeleteKeySigningKeyResponse,
  DeleteQueryLoggingConfigRequest,
  DeleteResourceRecordSetProtectionsRequest,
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
  FeatureNotEnabled,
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
  GetHealthCheckSourceRequest,
  GetHealthCheckSourceResponse,
  GetHealthCheckStatusRequest,
  GetHealthCheckStatusResponse,
  GetHostedZoneChangeBatchRequest,
  GetHostedZoneChangeBatchResponse,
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
  HealthCheckSourceAlreadyExists,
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
  InvalidResourceRecordSetProtectionBatch,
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
  ListHealthCheckSourcesRequest,
  ListHealthCheckSourcesResponse,
  ListHealthChecksBySourceRequest,
  ListHealthChecksBySourceResponse,
  ListHealthChecksRequest,
  ListHealthChecksResponse,
  ListHostedZoneChangeBatchesRequest,
  ListHostedZoneChangeBatchesResponse,
  ListHostedZonesByNameRequest,
  ListHostedZonesByNameResponse,
  ListHostedZonesByVPCRequest,
  ListHostedZonesByVPCResponse,
  ListHostedZonesRequest,
  ListHostedZonesResponse,
  ListQueryLoggingConfigsRequest,
  ListQueryLoggingConfigsResponse,
  ListResourceRecordSetChangesRequest,
  ListResourceRecordSetChangesResponse,
  ListResourceRecordSetProtectionsRequest,
  ListResourceRecordSetProtectionsResponse,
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
  NoSuchHealthCheckSource,
  NoSuchHostedZone,
  NoSuchKeySigningKey,
  NoSuchQueryLoggingConfig,
  NoSuchTrafficPolicy,
  NoSuchTrafficPolicyInstance,
  NotAuthorizedException,
  PriorRequestNotComplete,
  ProtectionAlreadyExists,
  PublicZoneVPCAssociation,
  QueryLoggingConfigAlreadyExists,
  TestDNSAnswerRequest,
  TestDNSAnswerResponse,
  ThrottlingException,
  TooManyHealthCheckSources,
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
  UpdateHostedZoneTierRequest,
  UpdateTrafficPolicyCommentRequest,
  UpdateTrafficPolicyCommentResponse,
  UpdateTrafficPolicyInstanceRequest,
  UpdateTrafficPolicyInstanceResponse,
  VPCAssociationAuthorizationNotFound,
  VPCAssociationNotFound,
} from "./schemas.js";
import { route53Service } from "./service.js";

const route53ErrorConcurrentModification = {
  name: "ConcurrentModification",
  retryable: null,
  schema: ConcurrentModification,
};

const route53ErrorInvalidInput = {
  name: "InvalidInput",
  retryable: null,
  schema: InvalidInput,
};

const route53ErrorInvalidKeySigningKeyStatus = {
  name: "InvalidKeySigningKeyStatus",
  retryable: null,
  schema: InvalidKeySigningKeyStatus,
};

const route53ErrorInvalidKMSArn = {
  name: "InvalidKMSArn",
  retryable: null,
  schema: InvalidKMSArn,
};

const route53ErrorInvalidSigningStatus = {
  name: "InvalidSigningStatus",
  retryable: null,
  schema: InvalidSigningStatus,
};

const route53ErrorNoSuchKeySigningKey = {
  name: "NoSuchKeySigningKey",
  retryable: null,
  schema: NoSuchKeySigningKey,
};

const route53ErrorConflictingDomainExists = {
  name: "ConflictingDomainExists",
  retryable: null,
  schema: ConflictingDomainExists,
};

const route53ErrorInvalidVPCId = {
  name: "InvalidVPCId",
  retryable: null,
  schema: InvalidVPCId,
};

const route53ErrorLimitsExceeded = {
  name: "LimitsExceeded",
  retryable: null,
  schema: LimitsExceeded,
};

const route53ErrorNoSuchHostedZone = {
  name: "NoSuchHostedZone",
  retryable: null,
  schema: NoSuchHostedZone,
};

const route53ErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: NotAuthorizedException,
};

const route53ErrorPriorRequestNotComplete = {
  name: "PriorRequestNotComplete",
  retryable: null,
  schema: PriorRequestNotComplete,
};

const route53ErrorPublicZoneVPCAssociation = {
  name: "PublicZoneVPCAssociation",
  retryable: null,
  schema: PublicZoneVPCAssociation,
};

const route53ErrorCidrBlockInUseException = {
  name: "CidrBlockInUseException",
  retryable: null,
  schema: CidrBlockInUseException,
};

const route53ErrorCidrCollectionVersionMismatchException = {
  name: "CidrCollectionVersionMismatchException",
  retryable: null,
  schema: CidrCollectionVersionMismatchException,
};

const route53ErrorNoSuchCidrCollectionException = {
  name: "NoSuchCidrCollectionException",
  retryable: null,
  schema: NoSuchCidrCollectionException,
};

const route53ErrorInvalidChangeBatch = {
  name: "InvalidChangeBatch",
  retryable: null,
  schema: InvalidChangeBatch,
};

const route53ErrorNoSuchHealthCheck = {
  name: "NoSuchHealthCheck",
  retryable: null,
  schema: NoSuchHealthCheck,
};

const route53ErrorNoSuchHealthCheckSource = {
  name: "NoSuchHealthCheckSource",
  retryable: null,
  schema: NoSuchHealthCheckSource,
};

const route53ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const route53ErrorCidrCollectionAlreadyExistsException = {
  name: "CidrCollectionAlreadyExistsException",
  retryable: null,
  schema: CidrCollectionAlreadyExistsException,
};

const route53ErrorHealthCheckAlreadyExists = {
  name: "HealthCheckAlreadyExists",
  retryable: null,
  schema: HealthCheckAlreadyExists,
};

const route53ErrorTooManyHealthChecks = {
  name: "TooManyHealthChecks",
  retryable: null,
  schema: TooManyHealthChecks,
};

const route53ErrorHealthCheckSourceAlreadyExists = {
  name: "HealthCheckSourceAlreadyExists",
  retryable: null,
  schema: HealthCheckSourceAlreadyExists,
};

const route53ErrorTooManyHealthCheckSources = {
  name: "TooManyHealthCheckSources",
  retryable: null,
  schema: TooManyHealthCheckSources,
};

const route53ErrorDelegationSetNotAvailable = {
  name: "DelegationSetNotAvailable",
  retryable: null,
  schema: DelegationSetNotAvailable,
};

const route53ErrorDelegationSetNotReusable = {
  name: "DelegationSetNotReusable",
  retryable: null,
  schema: DelegationSetNotReusable,
};

const route53ErrorHostedZoneAlreadyExists = {
  name: "HostedZoneAlreadyExists",
  retryable: null,
  schema: HostedZoneAlreadyExists,
};

const route53ErrorInvalidDomainName = {
  name: "InvalidDomainName",
  retryable: null,
  schema: InvalidDomainName,
};

const route53ErrorNoSuchDelegationSet = {
  name: "NoSuchDelegationSet",
  retryable: null,
  schema: NoSuchDelegationSet,
};

const route53ErrorTooManyHostedZones = {
  name: "TooManyHostedZones",
  retryable: null,
  schema: TooManyHostedZones,
};

const route53ErrorInvalidArgument = {
  name: "InvalidArgument",
  retryable: null,
  schema: InvalidArgument,
};

const route53ErrorInvalidKeySigningKeyName = {
  name: "InvalidKeySigningKeyName",
  retryable: null,
  schema: InvalidKeySigningKeyName,
};

const route53ErrorKeySigningKeyAlreadyExists = {
  name: "KeySigningKeyAlreadyExists",
  retryable: null,
  schema: KeySigningKeyAlreadyExists,
};

const route53ErrorTooManyKeySigningKeys = {
  name: "TooManyKeySigningKeys",
  retryable: null,
  schema: TooManyKeySigningKeys,
};

const route53ErrorInsufficientCloudWatchLogsResourcePolicy = {
  name: "InsufficientCloudWatchLogsResourcePolicy",
  retryable: null,
  schema: InsufficientCloudWatchLogsResourcePolicy,
};

const route53ErrorNoSuchCloudWatchLogsLogGroup = {
  name: "NoSuchCloudWatchLogsLogGroup",
  retryable: null,
  schema: NoSuchCloudWatchLogsLogGroup,
};

const route53ErrorQueryLoggingConfigAlreadyExists = {
  name: "QueryLoggingConfigAlreadyExists",
  retryable: null,
  schema: QueryLoggingConfigAlreadyExists,
};

const route53ErrorInvalidResourceRecordSetProtectionBatch = {
  name: "InvalidResourceRecordSetProtectionBatch",
  code: "InvalidResourceRecordSetProtectionBatch",
  retryable: null,
  schema: InvalidResourceRecordSetProtectionBatch,
};

const route53ErrorProtectionAlreadyExists = {
  name: "ProtectionAlreadyExists",
  code: "ProtectionAlreadyExists",
  retryable: null,
  schema: ProtectionAlreadyExists,
};

const route53ErrorDelegationSetAlreadyCreated = {
  name: "DelegationSetAlreadyCreated",
  retryable: null,
  schema: DelegationSetAlreadyCreated,
};

const route53ErrorDelegationSetAlreadyReusable = {
  name: "DelegationSetAlreadyReusable",
  retryable: null,
  schema: DelegationSetAlreadyReusable,
};

const route53ErrorHostedZoneNotFound = {
  name: "HostedZoneNotFound",
  retryable: null,
  schema: HostedZoneNotFound,
};

const route53ErrorInvalidTrafficPolicyDocument = {
  name: "InvalidTrafficPolicyDocument",
  retryable: null,
  schema: InvalidTrafficPolicyDocument,
};

const route53ErrorTooManyTrafficPolicies = {
  name: "TooManyTrafficPolicies",
  retryable: null,
  schema: TooManyTrafficPolicies,
};

const route53ErrorTrafficPolicyAlreadyExists = {
  name: "TrafficPolicyAlreadyExists",
  retryable: null,
  schema: TrafficPolicyAlreadyExists,
};

const route53ErrorNoSuchTrafficPolicy = {
  name: "NoSuchTrafficPolicy",
  retryable: null,
  schema: NoSuchTrafficPolicy,
};

const route53ErrorTooManyTrafficPolicyInstances = {
  name: "TooManyTrafficPolicyInstances",
  retryable: null,
  schema: TooManyTrafficPolicyInstances,
};

const route53ErrorTrafficPolicyInstanceAlreadyExists = {
  name: "TrafficPolicyInstanceAlreadyExists",
  retryable: null,
  schema: TrafficPolicyInstanceAlreadyExists,
};

const route53ErrorTooManyTrafficPolicyVersionsForCurrentPolicy = {
  name: "TooManyTrafficPolicyVersionsForCurrentPolicy",
  retryable: null,
  schema: TooManyTrafficPolicyVersionsForCurrentPolicy,
};

const route53ErrorTooManyVPCAssociationAuthorizations = {
  name: "TooManyVPCAssociationAuthorizations",
  retryable: null,
  schema: TooManyVPCAssociationAuthorizations,
};

const route53ErrorKeySigningKeyInParentDSRecord = {
  name: "KeySigningKeyInParentDSRecord",
  retryable: null,
  schema: KeySigningKeyInParentDSRecord,
};

const route53ErrorKeySigningKeyInUse = {
  name: "KeySigningKeyInUse",
  retryable: null,
  schema: KeySigningKeyInUse,
};

const route53ErrorCidrCollectionInUseException = {
  name: "CidrCollectionInUseException",
  retryable: null,
  schema: CidrCollectionInUseException,
};

const route53ErrorHealthCheckInUse = {
  name: "HealthCheckInUse",
  retryable: null,
  schema: HealthCheckInUse,
};

const route53ErrorHostedZoneNotEmpty = {
  name: "HostedZoneNotEmpty",
  retryable: null,
  schema: HostedZoneNotEmpty,
};

const route53ErrorNoSuchQueryLoggingConfig = {
  name: "NoSuchQueryLoggingConfig",
  retryable: null,
  schema: NoSuchQueryLoggingConfig,
};

const route53ErrorDelegationSetInUse = {
  name: "DelegationSetInUse",
  retryable: null,
  schema: DelegationSetInUse,
};

const route53ErrorTrafficPolicyInUse = {
  name: "TrafficPolicyInUse",
  retryable: null,
  schema: TrafficPolicyInUse,
};

const route53ErrorNoSuchTrafficPolicyInstance = {
  name: "NoSuchTrafficPolicyInstance",
  retryable: null,
  schema: NoSuchTrafficPolicyInstance,
};

const route53ErrorVPCAssociationAuthorizationNotFound = {
  name: "VPCAssociationAuthorizationNotFound",
  retryable: null,
  schema: VPCAssociationAuthorizationNotFound,
};

const route53ErrorDNSSECNotFound = {
  name: "DNSSECNotFound",
  retryable: null,
  schema: DNSSECNotFound,
};

const route53ErrorLastVPCAssociation = {
  name: "LastVPCAssociation",
  retryable: null,
  schema: LastVPCAssociation,
};

const route53ErrorVPCAssociationNotFound = {
  name: "VPCAssociationNotFound",
  retryable: null,
  schema: VPCAssociationNotFound,
};

const route53ErrorHostedZonePartiallyDelegated = {
  name: "HostedZonePartiallyDelegated",
  retryable: null,
  schema: HostedZonePartiallyDelegated,
};

const route53ErrorKeySigningKeyWithActiveStatusNotFound = {
  name: "KeySigningKeyWithActiveStatusNotFound",
  retryable: null,
  schema: KeySigningKeyWithActiveStatusNotFound,
};

const route53ErrorNoSuchChange = {
  name: "NoSuchChange",
  retryable: null,
  schema: NoSuchChange,
};

const route53ErrorNoSuchGeoLocation = {
  name: "NoSuchGeoLocation",
  retryable: null,
  schema: NoSuchGeoLocation,
};

const route53ErrorIncompatibleVersion = {
  name: "IncompatibleVersion",
  retryable: null,
  schema: IncompatibleVersion,
};

const route53ErrorFeatureNotEnabled = {
  name: "FeatureNotEnabled",
  retryable: null,
  schema: FeatureNotEnabled,
};

const route53ErrorHostedZoneNotPrivate = {
  name: "HostedZoneNotPrivate",
  retryable: null,
  schema: HostedZoneNotPrivate,
};

const route53ErrorNoSuchCidrLocationException = {
  name: "NoSuchCidrLocationException",
  retryable: null,
  schema: NoSuchCidrLocationException,
};

const route53ErrorInvalidPaginationToken = {
  name: "InvalidPaginationToken",
  retryable: null,
  schema: InvalidPaginationToken,
};

const route53ErrorHealthCheckVersionMismatch = {
  name: "HealthCheckVersionMismatch",
  retryable: null,
  schema: HealthCheckVersionMismatch,
};

const route53ErrorConflictingTypes = {
  name: "ConflictingTypes",
  retryable: null,
  schema: ConflictingTypes,
};

const activateKeySigningKeyOperation = () =>
  ({
    name: "ActivateKeySigningKey",
    method: "POST",
    path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/activate",
    requestFields: {
      params: ActivateKeySigningKeyRequest.mapFields(
        pick(["HostedZoneId", "Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ActivateKeySigningKeyRequest,
    output: awsRestXmlDocument(
      "ActivateKeySigningKeyResponse",
      ActivateKeySigningKeyResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorInvalidSigningStatus,
      route53ErrorNoSuchKeySigningKey,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const associateVPCWithHostedZoneOperation = () =>
  ({
    name: "AssociateVPCWithHostedZone",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/associatevpc",
    requestFields: {
      params: AssociateVPCWithHostedZoneRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      payload: awsRestXmlRequest(
        AssociateVPCWithHostedZoneRequest.mapFields(pick(["Comment", "VPC"])),
        AssociateVPCWithHostedZoneRequest.xmlFields(["Comment", "VPC"]),
        {
          name: "AssociateVPCWithHostedZoneRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: AssociateVPCWithHostedZoneRequest,
    output: awsRestXmlDocument(
      "AssociateVPCWithHostedZoneResponse",
      AssociateVPCWithHostedZoneResponse,
    ),
    errors: [
      route53ErrorConflictingDomainExists,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorLimitsExceeded,
      route53ErrorNoSuchHostedZone,
      route53ErrorNotAuthorizedException,
      route53ErrorPriorRequestNotComplete,
      route53ErrorPublicZoneVPCAssociation,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const changeCidrCollectionOperation = () =>
  ({
    name: "ChangeCidrCollection",
    method: "POST",
    path: "/2013-04-01/cidrcollection/:Id",
    requestFields: {
      params: ChangeCidrCollectionRequest.mapFields(pick(["Id"])),
      payload: awsRestXmlRequest(
        ChangeCidrCollectionRequest.mapFields(
          pick(["Changes", "CollectionVersion"]),
        ),
        ChangeCidrCollectionRequest.xmlFields(["Changes", "CollectionVersion"]),
        {
          name: "ChangeCidrCollectionRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: ChangeCidrCollectionRequest,
    output: awsRestXmlDocument(
      "ChangeCidrCollectionResponse",
      ChangeCidrCollectionResponse,
    ),
    errors: [
      route53ErrorCidrBlockInUseException,
      route53ErrorCidrCollectionVersionMismatchException,
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorLimitsExceeded,
      route53ErrorNoSuchCidrCollectionException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const changeResourceRecordSetsOperation = () =>
  ({
    name: "ChangeResourceRecordSets",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
    requestFields: {
      params: ChangeResourceRecordSetsRequest.mapFields(pick(["HostedZoneId"])),
      payload: awsRestXmlRequest(
        ChangeResourceRecordSetsRequest.mapFields(pick(["ChangeBatch"])),
        ChangeResourceRecordSetsRequest.xmlFields(["ChangeBatch"]),
        {
          name: "ChangeResourceRecordSetsRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: ChangeResourceRecordSetsRequest,
    output: awsRestXmlDocument(
      "ChangeResourceRecordSetsResponse",
      ChangeResourceRecordSetsResponse,
    ),
    errors: [
      route53ErrorInvalidChangeBatch,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const changeTagsForResourceOperation = () =>
  ({
    name: "ChangeTagsForResource",
    method: "POST",
    path: "/2013-04-01/tags/:ResourceType/:ResourceId",
    requestFields: {
      params: ChangeTagsForResourceRequest.mapFields(
        pick(["ResourceId", "ResourceType"]),
      ),
      payload: awsRestXmlRequest(
        ChangeTagsForResourceRequest.mapFields(
          pick(["RemoveTagKeys", "AddTags"]),
        ),
        ChangeTagsForResourceRequest.xmlFields(["RemoveTagKeys", "AddTags"]),
        {
          name: "ChangeTagsForResourceRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: ChangeTagsForResourceRequest,
    output: Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHealthCheckSource,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorThrottlingException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createCidrCollectionOperation = () =>
  ({
    name: "CreateCidrCollection",
    method: "POST",
    path: "/2013-04-01/cidrcollection",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateCidrCollectionRequest.mapFields(
          pick(["CallerReference", "Name"]),
        ),
        CreateCidrCollectionRequest.xmlFields(["CallerReference", "Name"]),
        {
          name: "CreateCidrCollectionRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateCidrCollectionRequest,
    output: CreateCidrCollectionResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateCidrCollectionResponse",
            CreateCidrCollectionResponse.xmlFields(["Collection"]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateCidrCollectionResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["Collection"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorCidrCollectionAlreadyExistsException,
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorLimitsExceeded,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createHealthCheckOperation = () =>
  ({
    name: "CreateHealthCheck",
    method: "POST",
    path: "/2013-04-01/healthcheck",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateHealthCheckRequest.mapFields(
          pick(["CallerReference", "HealthCheckConfig"]),
        ),
        CreateHealthCheckRequest.xmlFields([
          "CallerReference",
          "HealthCheckConfig",
        ]),
        {
          name: "CreateHealthCheckRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateHealthCheckRequest,
    output: CreateHealthCheckResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateHealthCheckResponse",
            CreateHealthCheckResponse.xmlFields(["HealthCheck"]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateHealthCheckResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["HealthCheck"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorHealthCheckAlreadyExists,
      route53ErrorInvalidInput,
      route53ErrorTooManyHealthChecks,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createHealthCheckSourceOperation = () =>
  ({
    name: "CreateHealthCheckSource",
    method: "POST",
    path: "/2013-04-01/healthchecksource",
    idempotencyTokens: ["CallerReference"],
    requestFields: {
      payload: awsRestXmlRequest(
        CreateHealthCheckSourceRequest.mapFields(
          pick(["CallerReference", "HealthCheckSourceConfig", "Tags"]),
        ),
        CreateHealthCheckSourceRequest.xmlFields([
          "CallerReference",
          "HealthCheckSourceConfig",
          "Tags",
        ]),
        {
          name: "CreateHealthCheckSourceRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateHealthCheckSourceRequest,
    output: CreateHealthCheckSourceResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateHealthCheckSourceResponse",
            CreateHealthCheckSourceResponse.xmlFields([
              "HealthCheckSourceId",
              "HealthCheckSourceStatus",
            ]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateHealthCheckSourceResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
              "HealthCheckSourceId",
              "HealthCheckSourceStatus",
            ]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorHealthCheckSourceAlreadyExists,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorTooManyHealthCheckSources,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createHostedZoneOperation = () =>
  ({
    name: "CreateHostedZone",
    method: "POST",
    path: "/2013-04-01/hostedzone",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateHostedZoneRequest.mapFields(
          pick([
            "DelegationSetId",
            "VPC",
            "EnablePublicDNSFallback",
            "CallerReference",
            "HostedZoneConfig",
            "ChangeGuardrails",
            "Name",
          ]),
        ),
        CreateHostedZoneRequest.xmlFields([
          "DelegationSetId",
          "VPC",
          "EnablePublicDNSFallback",
          "CallerReference",
          "HostedZoneConfig",
          "ChangeGuardrails",
          "Name",
        ]),
        {
          name: "CreateHostedZoneRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateHostedZoneRequest,
    output: CreateHostedZoneResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateHostedZoneResponse",
            CreateHostedZoneResponse.xmlFields([
              "HostedZone",
              "ChangeInfo",
              "DelegationSet",
              "VPC",
            ]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateHostedZoneResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, [
              "HostedZone",
              "ChangeInfo",
              "DelegationSet",
              "VPC",
            ]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorConflictingDomainExists,
      route53ErrorDelegationSetNotAvailable,
      route53ErrorDelegationSetNotReusable,
      route53ErrorHostedZoneAlreadyExists,
      route53ErrorInvalidDomainName,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorNoSuchDelegationSet,
      route53ErrorTooManyHostedZones,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createKeySigningKeyOperation = () =>
  ({
    name: "CreateKeySigningKey",
    method: "POST",
    path: "/2013-04-01/keysigningkey",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateKeySigningKeyRequest.mapFields(
          pick([
            "KeyManagementServiceArn",
            "Status",
            "HostedZoneId",
            "CallerReference",
            "Name",
          ]),
        ),
        CreateKeySigningKeyRequest.xmlFields([
          "KeyManagementServiceArn",
          "Status",
          "HostedZoneId",
          "CallerReference",
          "Name",
        ]),
        {
          name: "CreateKeySigningKeyRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateKeySigningKeyRequest,
    output: CreateKeySigningKeyResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateKeySigningKeyResponse",
            CreateKeySigningKeyResponse.xmlFields([
              "ChangeInfo",
              "KeySigningKey",
            ]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateKeySigningKeyResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["ChangeInfo", "KeySigningKey"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidArgument,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyName,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorInvalidSigningStatus,
      route53ErrorKeySigningKeyAlreadyExists,
      route53ErrorNoSuchHostedZone,
      route53ErrorTooManyKeySigningKeys,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createQueryLoggingConfigOperation = () =>
  ({
    name: "CreateQueryLoggingConfig",
    method: "POST",
    path: "/2013-04-01/queryloggingconfig",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateQueryLoggingConfigRequest.mapFields(
          pick(["CloudWatchLogsLogGroupArn", "HostedZoneId"]),
        ),
        CreateQueryLoggingConfigRequest.xmlFields([
          "CloudWatchLogsLogGroupArn",
          "HostedZoneId",
        ]),
        {
          name: "CreateQueryLoggingConfigRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateQueryLoggingConfigRequest,
    output: CreateQueryLoggingConfigResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateQueryLoggingConfigResponse",
            CreateQueryLoggingConfigResponse.xmlFields(["QueryLoggingConfig"]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateQueryLoggingConfigResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["QueryLoggingConfig"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInsufficientCloudWatchLogsResourcePolicy,
      route53ErrorInvalidInput,
      route53ErrorNoSuchCloudWatchLogsLogGroup,
      route53ErrorNoSuchHostedZone,
      route53ErrorQueryLoggingConfigAlreadyExists,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createResourceRecordSetProtectionsOperation = () =>
  ({
    name: "CreateResourceRecordSetProtections",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrsetprotection",
    requestFields: {
      params: CreateResourceRecordSetProtectionsRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      payload: awsRestXmlRequest(
        CreateResourceRecordSetProtectionsRequest.mapFields(
          pick(["Protections"]),
        ),
        CreateResourceRecordSetProtectionsRequest.xmlFields(["Protections"]),
        {
          name: "CreateResourceRecordSetProtectionsRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: CreateResourceRecordSetProtectionsRequest,
    output: Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidResourceRecordSetProtectionBatch,
      route53ErrorLimitsExceeded,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorProtectionAlreadyExists,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createReusableDelegationSetOperation = () =>
  ({
    name: "CreateReusableDelegationSet",
    method: "POST",
    path: "/2013-04-01/delegationset",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateReusableDelegationSetRequest.mapFields(
          pick(["HostedZoneId", "CallerReference"]),
        ),
        CreateReusableDelegationSetRequest.xmlFields([
          "HostedZoneId",
          "CallerReference",
        ]),
        {
          name: "CreateReusableDelegationSetRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateReusableDelegationSetRequest,
    output: CreateReusableDelegationSetResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateReusableDelegationSetResponse",
            CreateReusableDelegationSetResponse.xmlFields(["DelegationSet"]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateReusableDelegationSetResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["DelegationSet"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorDelegationSetAlreadyCreated,
      route53ErrorDelegationSetAlreadyReusable,
      route53ErrorDelegationSetNotAvailable,
      route53ErrorHostedZoneNotFound,
      route53ErrorInvalidArgument,
      route53ErrorInvalidInput,
      route53ErrorLimitsExceeded,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createTrafficPolicyOperation = () =>
  ({
    name: "CreateTrafficPolicy",
    method: "POST",
    path: "/2013-04-01/trafficpolicy",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateTrafficPolicyRequest.mapFields(
          pick(["Comment", "Document", "Name"]),
        ),
        CreateTrafficPolicyRequest.xmlFields(["Comment", "Document", "Name"]),
        {
          name: "CreateTrafficPolicyRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateTrafficPolicyRequest,
    output: CreateTrafficPolicyResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateTrafficPolicyResponse",
            CreateTrafficPolicyResponse.xmlFields(["TrafficPolicy"]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateTrafficPolicyResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TrafficPolicy"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidTrafficPolicyDocument,
      route53ErrorTooManyTrafficPolicies,
      route53ErrorTrafficPolicyAlreadyExists,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createTrafficPolicyInstanceOperation = () =>
  ({
    name: "CreateTrafficPolicyInstance",
    method: "POST",
    path: "/2013-04-01/trafficpolicyinstance",
    requestFields: {
      payload: awsRestXmlRequest(
        CreateTrafficPolicyInstanceRequest.mapFields(
          pick([
            "TrafficPolicyId",
            "HostedZoneId",
            "TTL",
            "TrafficPolicyVersion",
            "Name",
          ]),
        ),
        CreateTrafficPolicyInstanceRequest.xmlFields([
          "TrafficPolicyId",
          "HostedZoneId",
          "TTL",
          "TrafficPolicyVersion",
          "Name",
        ]),
        {
          name: "CreateTrafficPolicyInstanceRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateTrafficPolicyInstanceRequest,
    output: CreateTrafficPolicyInstanceResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateTrafficPolicyInstanceResponse",
            CreateTrafficPolicyInstanceResponse.xmlFields([
              "TrafficPolicyInstance",
            ]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateTrafficPolicyInstanceResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TrafficPolicyInstance"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorTooManyTrafficPolicyInstances,
      route53ErrorTrafficPolicyInstanceAlreadyExists,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createTrafficPolicyVersionOperation = () =>
  ({
    name: "CreateTrafficPolicyVersion",
    method: "POST",
    path: "/2013-04-01/trafficpolicy/:Id",
    requestFields: {
      params: CreateTrafficPolicyVersionRequest.mapFields(pick(["Id"])),
      payload: awsRestXmlRequest(
        CreateTrafficPolicyVersionRequest.mapFields(
          pick(["Comment", "Document"]),
        ),
        CreateTrafficPolicyVersionRequest.xmlFields(["Comment", "Document"]),
        {
          name: "CreateTrafficPolicyVersionRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
          },
        },
        "application/xml",
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 201,
    },
    input: CreateTrafficPolicyVersionRequest,
    output: CreateTrafficPolicyVersionResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsRestXmlDocument(
            "CreateTrafficPolicyVersionResponse",
            CreateTrafficPolicyVersionResponse.xmlFields(["TrafficPolicy"]),
          ),
          headers: {
            location: toCodecStringTree(
              CreateTrafficPolicyVersionResponse.fields.Location,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                location: "Location",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["TrafficPolicy"]),
            headers: renameKeys(value, {
              Location: "location",
            }),
          }),
        },
      ),
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidTrafficPolicyDocument,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorTooManyTrafficPolicyVersionsForCurrentPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const createVPCAssociationAuthorizationOperation = () =>
  ({
    name: "CreateVPCAssociationAuthorization",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
    requestFields: {
      params: CreateVPCAssociationAuthorizationRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      payload: awsRestXmlRequest(
        CreateVPCAssociationAuthorizationRequest.mapFields(pick(["VPC"])),
        CreateVPCAssociationAuthorizationRequest.xmlFields(["VPC"]),
        {
          name: "CreateVPCAssociationAuthorizationRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: CreateVPCAssociationAuthorizationRequest,
    output: awsRestXmlDocument(
      "CreateVPCAssociationAuthorizationResponse",
      CreateVPCAssociationAuthorizationResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorNoSuchHostedZone,
      route53ErrorTooManyVPCAssociationAuthorizations,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deactivateKeySigningKeyOperation = () =>
  ({
    name: "DeactivateKeySigningKey",
    method: "POST",
    path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/deactivate",
    requestFields: {
      params: DeactivateKeySigningKeyRequest.mapFields(
        pick(["HostedZoneId", "Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DeactivateKeySigningKeyRequest,
    output: awsRestXmlDocument(
      "DeactivateKeySigningKeyResponse",
      DeactivateKeySigningKeyResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidSigningStatus,
      route53ErrorKeySigningKeyInParentDSRecord,
      route53ErrorKeySigningKeyInUse,
      route53ErrorNoSuchKeySigningKey,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteCidrCollectionOperation = () =>
  ({
    name: "DeleteCidrCollection",
    method: "DELETE",
    path: "/2013-04-01/cidrcollection/:Id",
    requestFields: {
      params: DeleteCidrCollectionRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteCidrCollectionRequest,
    output: Empty(200),
    errors: [
      route53ErrorCidrCollectionInUseException,
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchCidrCollectionException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteHealthCheckOperation = () =>
  ({
    name: "DeleteHealthCheck",
    method: "DELETE",
    path: "/2013-04-01/healthcheck/:HealthCheckId",
    requestFields: {
      params: DeleteHealthCheckRequest.mapFields(pick(["HealthCheckId"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteHealthCheckRequest,
    output: Empty(200),
    errors: [
      route53ErrorHealthCheckInUse,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteHealthCheckSourceOperation = () =>
  ({
    name: "DeleteHealthCheckSource",
    method: "DELETE",
    path: "/2013-04-01/healthchecksource/:HealthCheckSourceId",
    requestFields: {
      params: DeleteHealthCheckSourceRequest.mapFields(
        pick(["HealthCheckSourceId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DeleteHealthCheckSourceRequest,
    output: awsRestXmlDocument(
      "DeleteHealthCheckSourceResponse",
      DeleteHealthCheckSourceResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheckSource,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteHostedZoneOperation = () =>
  ({
    name: "DeleteHostedZone",
    method: "DELETE",
    path: "/2013-04-01/hostedzone/:Id",
    requestFields: {
      params: DeleteHostedZoneRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DeleteHostedZoneRequest,
    output: awsRestXmlDocument(
      "DeleteHostedZoneResponse",
      DeleteHostedZoneResponse,
    ),
    errors: [
      route53ErrorHostedZoneNotEmpty,
      route53ErrorInvalidDomainName,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteKeySigningKeyOperation = () =>
  ({
    name: "DeleteKeySigningKey",
    method: "DELETE",
    path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name",
    requestFields: {
      params: DeleteKeySigningKeyRequest.mapFields(
        pick(["HostedZoneId", "Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DeleteKeySigningKeyRequest,
    output: awsRestXmlDocument(
      "DeleteKeySigningKeyResponse",
      DeleteKeySigningKeyResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorInvalidSigningStatus,
      route53ErrorNoSuchKeySigningKey,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteQueryLoggingConfigOperation = () =>
  ({
    name: "DeleteQueryLoggingConfig",
    method: "DELETE",
    path: "/2013-04-01/queryloggingconfig/:Id",
    requestFields: {
      params: DeleteQueryLoggingConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteQueryLoggingConfigRequest,
    output: Empty(200),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchQueryLoggingConfig,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteResourceRecordSetProtectionsOperation = () =>
  ({
    name: "DeleteResourceRecordSetProtections",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrsetprotection/delete",
    requestFields: {
      params: DeleteResourceRecordSetProtectionsRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      payload: awsRestXmlRequest(
        DeleteResourceRecordSetProtectionsRequest.mapFields(
          pick(["Protections"]),
        ),
        DeleteResourceRecordSetProtectionsRequest.xmlFields(["Protections"]),
        {
          name: "DeleteResourceRecordSetProtectionsRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: DeleteResourceRecordSetProtectionsRequest,
    output: Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidResourceRecordSetProtectionBatch,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteReusableDelegationSetOperation = () =>
  ({
    name: "DeleteReusableDelegationSet",
    method: "DELETE",
    path: "/2013-04-01/delegationset/:Id",
    requestFields: {
      params: DeleteReusableDelegationSetRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteReusableDelegationSetRequest,
    output: Empty(200),
    errors: [
      route53ErrorDelegationSetInUse,
      route53ErrorDelegationSetNotReusable,
      route53ErrorInvalidInput,
      route53ErrorNoSuchDelegationSet,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteTrafficPolicyOperation = () =>
  ({
    name: "DeleteTrafficPolicy",
    method: "DELETE",
    path: "/2013-04-01/trafficpolicy/:Id/:Version",
    requestFields: {
      params: DeleteTrafficPolicyRequest.mapFields(pick(["Version", "Id"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteTrafficPolicyRequest,
    output: Empty(200),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorTrafficPolicyInUse,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteTrafficPolicyInstanceOperation = () =>
  ({
    name: "DeleteTrafficPolicyInstance",
    method: "DELETE",
    path: "/2013-04-01/trafficpolicyinstance/:Id",
    requestFields: {
      params: DeleteTrafficPolicyInstanceRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: DeleteTrafficPolicyInstanceRequest,
    output: Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicyInstance,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const deleteVPCAssociationAuthorizationOperation = () =>
  ({
    name: "DeleteVPCAssociationAuthorization",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/deauthorizevpcassociation",
    requestFields: {
      params: DeleteVPCAssociationAuthorizationRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      payload: awsRestXmlRequest(
        DeleteVPCAssociationAuthorizationRequest.mapFields(pick(["VPC"])),
        DeleteVPCAssociationAuthorizationRequest.xmlFields(["VPC"]),
        {
          name: "DeleteVPCAssociationAuthorizationRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: DeleteVPCAssociationAuthorizationRequest,
    output: Empty(200),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorNoSuchHostedZone,
      route53ErrorVPCAssociationAuthorizationNotFound,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const disableHostedZoneDNSSECOperation = () =>
  ({
    name: "DisableHostedZoneDNSSEC",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/disable-dnssec",
    requestFields: {
      params: DisableHostedZoneDNSSECRequest.mapFields(pick(["HostedZoneId"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: DisableHostedZoneDNSSECRequest,
    output: awsRestXmlDocument(
      "DisableHostedZoneDNSSECResponse",
      DisableHostedZoneDNSSECResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorDNSSECNotFound,
      route53ErrorInvalidArgument,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorKeySigningKeyInParentDSRecord,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const disassociateVPCFromHostedZoneOperation = () =>
  ({
    name: "DisassociateVPCFromHostedZone",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/disassociatevpc",
    requestFields: {
      params: DisassociateVPCFromHostedZoneRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      payload: awsRestXmlRequest(
        DisassociateVPCFromHostedZoneRequest.mapFields(
          pick(["Comment", "VPC"]),
        ),
        DisassociateVPCFromHostedZoneRequest.xmlFields(["Comment", "VPC"]),
        {
          name: "DisassociateVPCFromHostedZoneRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: DisassociateVPCFromHostedZoneRequest,
    output: awsRestXmlDocument(
      "DisassociateVPCFromHostedZoneResponse",
      DisassociateVPCFromHostedZoneResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorLastVPCAssociation,
      route53ErrorNoSuchHostedZone,
      route53ErrorVPCAssociationNotFound,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const enableHostedZoneDNSSECOperation = () =>
  ({
    name: "EnableHostedZoneDNSSEC",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/enable-dnssec",
    requestFields: {
      params: EnableHostedZoneDNSSECRequest.mapFields(pick(["HostedZoneId"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: EnableHostedZoneDNSSECRequest,
    output: awsRestXmlDocument(
      "EnableHostedZoneDNSSECResponse",
      EnableHostedZoneDNSSECResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorDNSSECNotFound,
      route53ErrorHostedZonePartiallyDelegated,
      route53ErrorInvalidArgument,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorKeySigningKeyWithActiveStatusNotFound,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getAccountLimitOperation = () =>
  ({
    name: "GetAccountLimit",
    method: "GET",
    path: "/2013-04-01/accountlimit/:Type",
    requestFields: {
      params: GetAccountLimitRequest.mapFields(pick(["Type"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetAccountLimitRequest,
    output: awsRestXmlDocument(
      "GetAccountLimitResponse",
      GetAccountLimitResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getChangeOperation = () =>
  ({
    name: "GetChange",
    method: "GET",
    path: "/2013-04-01/change/:Id",
    requestFields: {
      params: GetChangeRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetChangeRequest,
    output: awsRestXmlDocument("GetChangeResponse", GetChangeResponse),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchChange],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getCheckerIpRangesOperation = () =>
  ({
    name: "GetCheckerIpRanges",
    method: "GET",
    path: "/2013-04-01/checkeripranges",
    requestFields: {},
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetCheckerIpRangesRequest,
    output: awsRestXmlDocument(
      "GetCheckerIpRangesResponse",
      GetCheckerIpRangesResponse,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getDNSSECOperation = () =>
  ({
    name: "GetDNSSEC",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/dnssec",
    requestFields: {
      params: GetDNSSECRequest.mapFields(pick(["HostedZoneId"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetDNSSECRequest,
    output: awsRestXmlDocument("GetDNSSECResponse", GetDNSSECResponse),
    errors: [
      route53ErrorInvalidArgument,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getGeoLocationOperation = () =>
  ({
    name: "GetGeoLocation",
    method: "GET",
    path: "/2013-04-01/geolocation",
    requestFields: {
      query: GetGeoLocationRequest.mapFields(
        pick(["ContinentCode", "CountryCode", "SubdivisionCode"]),
      ).pipe(
        encodeKeys({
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
    },
    input: GetGeoLocationRequest,
    output: awsRestXmlDocument(
      "GetGeoLocationResponse",
      GetGeoLocationResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchGeoLocation],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckOperation = () =>
  ({
    name: "GetHealthCheck",
    method: "GET",
    path: "/2013-04-01/healthcheck/:HealthCheckId",
    requestFields: {
      params: GetHealthCheckRequest.mapFields(pick(["HealthCheckId"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHealthCheckRequest,
    output: awsRestXmlDocument(
      "GetHealthCheckResponse",
      GetHealthCheckResponse,
    ),
    errors: [
      route53ErrorIncompatibleVersion,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckCountOperation = () =>
  ({
    name: "GetHealthCheckCount",
    method: "GET",
    path: "/2013-04-01/healthcheckcount",
    requestFields: {},
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHealthCheckCountRequest,
    output: awsRestXmlDocument(
      "GetHealthCheckCountResponse",
      GetHealthCheckCountResponse,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckLastFailureReasonOperation = () =>
  ({
    name: "GetHealthCheckLastFailureReason",
    method: "GET",
    path: "/2013-04-01/healthcheck/:HealthCheckId/lastfailurereason",
    requestFields: {
      params: GetHealthCheckLastFailureReasonRequest.mapFields(
        pick(["HealthCheckId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHealthCheckLastFailureReasonRequest,
    output: awsRestXmlDocument(
      "GetHealthCheckLastFailureReasonResponse",
      GetHealthCheckLastFailureReasonResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHealthCheck],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckSourceOperation = () =>
  ({
    name: "GetHealthCheckSource",
    method: "GET",
    path: "/2013-04-01/healthchecksource/:HealthCheckSourceId",
    requestFields: {
      params: GetHealthCheckSourceRequest.mapFields(
        pick(["HealthCheckSourceId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHealthCheckSourceRequest,
    output: awsRestXmlDocument(
      "GetHealthCheckSourceResponse",
      GetHealthCheckSourceResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHealthCheckSource],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckStatusOperation = () =>
  ({
    name: "GetHealthCheckStatus",
    method: "GET",
    path: "/2013-04-01/healthcheck/:HealthCheckId/status",
    requestFields: {
      params: GetHealthCheckStatusRequest.mapFields(pick(["HealthCheckId"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHealthCheckStatusRequest,
    output: awsRestXmlDocument(
      "GetHealthCheckStatusResponse",
      GetHealthCheckStatusResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHealthCheck],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHostedZoneOperation = () =>
  ({
    name: "GetHostedZone",
    method: "GET",
    path: "/2013-04-01/hostedzone/:Id",
    requestFields: {
      params: GetHostedZoneRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHostedZoneRequest,
    output: awsRestXmlDocument("GetHostedZoneResponse", GetHostedZoneResponse),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHostedZone],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHostedZoneChangeBatchOperation = () =>
  ({
    name: "GetHostedZoneChangeBatch",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/changebatches/:ChangeId",
    requestFields: {
      params: GetHostedZoneChangeBatchRequest.mapFields(
        pick(["ChangeId", "HostedZoneId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHostedZoneChangeBatchRequest,
    output: awsRestXmlDocument(
      "GetHostedZoneChangeBatchResponse",
      GetHostedZoneChangeBatchResponse,
    ),
    errors: [
      route53ErrorFeatureNotEnabled,
      route53ErrorInvalidInput,
      route53ErrorNoSuchChange,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHostedZoneCountOperation = () =>
  ({
    name: "GetHostedZoneCount",
    method: "GET",
    path: "/2013-04-01/hostedzonecount",
    requestFields: {},
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHostedZoneCountRequest,
    output: awsRestXmlDocument(
      "GetHostedZoneCountResponse",
      GetHostedZoneCountResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getHostedZoneLimitOperation = () =>
  ({
    name: "GetHostedZoneLimit",
    method: "GET",
    path: "/2013-04-01/hostedzonelimit/:HostedZoneId/:Type",
    requestFields: {
      params: GetHostedZoneLimitRequest.mapFields(
        pick(["Type", "HostedZoneId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetHostedZoneLimitRequest,
    output: awsRestXmlDocument(
      "GetHostedZoneLimitResponse",
      GetHostedZoneLimitResponse,
    ),
    errors: [
      route53ErrorHostedZoneNotPrivate,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getQueryLoggingConfigOperation = () =>
  ({
    name: "GetQueryLoggingConfig",
    method: "GET",
    path: "/2013-04-01/queryloggingconfig/:Id",
    requestFields: {
      params: GetQueryLoggingConfigRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetQueryLoggingConfigRequest,
    output: awsRestXmlDocument(
      "GetQueryLoggingConfigResponse",
      GetQueryLoggingConfigResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchQueryLoggingConfig],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getReusableDelegationSetOperation = () =>
  ({
    name: "GetReusableDelegationSet",
    method: "GET",
    path: "/2013-04-01/delegationset/:Id",
    requestFields: {
      params: GetReusableDelegationSetRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetReusableDelegationSetRequest,
    output: awsRestXmlDocument(
      "GetReusableDelegationSetResponse",
      GetReusableDelegationSetResponse,
    ),
    errors: [
      route53ErrorDelegationSetNotReusable,
      route53ErrorInvalidInput,
      route53ErrorNoSuchDelegationSet,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getReusableDelegationSetLimitOperation = () =>
  ({
    name: "GetReusableDelegationSetLimit",
    method: "GET",
    path: "/2013-04-01/reusabledelegationsetlimit/:DelegationSetId/:Type",
    requestFields: {
      params: GetReusableDelegationSetLimitRequest.mapFields(
        pick(["DelegationSetId", "Type"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetReusableDelegationSetLimitRequest,
    output: awsRestXmlDocument(
      "GetReusableDelegationSetLimitResponse",
      GetReusableDelegationSetLimitResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchDelegationSet],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getTrafficPolicyOperation = () =>
  ({
    name: "GetTrafficPolicy",
    method: "GET",
    path: "/2013-04-01/trafficpolicy/:Id/:Version",
    requestFields: {
      params: GetTrafficPolicyRequest.mapFields(pick(["Version", "Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetTrafficPolicyRequest,
    output: awsRestXmlDocument(
      "GetTrafficPolicyResponse",
      GetTrafficPolicyResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicy],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getTrafficPolicyInstanceOperation = () =>
  ({
    name: "GetTrafficPolicyInstance",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstance/:Id",
    requestFields: {
      params: GetTrafficPolicyInstanceRequest.mapFields(pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetTrafficPolicyInstanceRequest,
    output: awsRestXmlDocument(
      "GetTrafficPolicyInstanceResponse",
      GetTrafficPolicyInstanceResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicyInstance],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const getTrafficPolicyInstanceCountOperation = () =>
  ({
    name: "GetTrafficPolicyInstanceCount",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstancecount",
    requestFields: {},
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: GetTrafficPolicyInstanceCountRequest,
    output: awsRestXmlDocument(
      "GetTrafficPolicyInstanceCountResponse",
      GetTrafficPolicyInstanceCountResponse,
    ),
    errors: [],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listCidrBlocksOperation = () =>
  ({
    name: "ListCidrBlocks",
    method: "GET",
    path: "/2013-04-01/cidrcollection/:CollectionId/cidrblocks",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      params: ListCidrBlocksRequest.mapFields(pick(["CollectionId"])),
      query: ListCidrBlocksRequest.mapFields(
        pick(["NextToken", "MaxResults", "LocationName"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListCidrBlocksRequest,
    output: awsRestXmlDocument(
      "ListCidrBlocksResponse",
      ListCidrBlocksResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchCidrCollectionException,
      route53ErrorNoSuchCidrLocationException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listCidrCollectionsOperation = () =>
  ({
    name: "ListCidrCollections",
    method: "GET",
    path: "/2013-04-01/cidrcollection",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListCidrCollectionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nexttoken",
          MaxResults: "maxresults",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListCidrCollectionsRequest,
    output: awsRestXmlDocument(
      "ListCidrCollectionsResponse",
      ListCidrCollectionsResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listCidrLocationsOperation = () =>
  ({
    name: "ListCidrLocations",
    method: "GET",
    path: "/2013-04-01/cidrcollection/:CollectionId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      params: ListCidrLocationsRequest.mapFields(pick(["CollectionId"])),
      query: ListCidrLocationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nexttoken",
          MaxResults: "maxresults",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListCidrLocationsRequest,
    output: awsRestXmlDocument(
      "ListCidrLocationsResponse",
      ListCidrLocationsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchCidrCollectionException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listGeoLocationsOperation = () =>
  ({
    name: "ListGeoLocations",
    method: "GET",
    path: "/2013-04-01/geolocations",
    requestFields: {
      query: ListGeoLocationsRequest.mapFields(
        pick([
          "StartContinentCode",
          "StartCountryCode",
          "MaxItems",
          "StartSubdivisionCode",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListGeoLocationsRequest,
    output: awsRestXmlDocument(
      "ListGeoLocationsResponse",
      ListGeoLocationsResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHealthCheckSourcesOperation = () =>
  ({
    name: "ListHealthCheckSources",
    method: "GET",
    path: "/2013-04-01/healthchecksource",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListHealthCheckSourcesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nexttoken",
          MaxResults: "maxresults",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListHealthCheckSourcesRequest,
    output: awsRestXmlDocument(
      "ListHealthCheckSourcesResponse",
      ListHealthCheckSourcesResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHealthChecksOperation = () =>
  ({
    name: "ListHealthChecks",
    method: "GET",
    path: "/2013-04-01/healthcheck",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      query: ListHealthChecksRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ).pipe(
        encodeKeys({
          Marker: "marker",
          MaxItems: "maxitems",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListHealthChecksRequest,
    output: awsRestXmlDocument(
      "ListHealthChecksResponse",
      ListHealthChecksResponse,
    ),
    errors: [route53ErrorIncompatibleVersion, route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHealthChecksBySourceOperation = () =>
  ({
    name: "ListHealthChecksBySource",
    method: "GET",
    path: "/2013-04-01/healthchecks/source/:HealthCheckSourceId",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      params: ListHealthChecksBySourceRequest.mapFields(
        pick(["HealthCheckSourceId"]),
      ),
      query: ListHealthChecksBySourceRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ).pipe(
        encodeKeys({
          Marker: "marker",
          MaxItems: "maxitems",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListHealthChecksBySourceRequest,
    output: awsRestXmlDocument(
      "ListHealthChecksBySourceResponse",
      ListHealthChecksBySourceResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHealthCheckSource],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHostedZoneChangeBatchesOperation = () =>
  ({
    name: "ListHostedZoneChangeBatches",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/changebatches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      params: ListHostedZoneChangeBatchesRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      query: ListHostedZoneChangeBatchesRequest.mapFields(
        pick([
          "SubmittedAfter",
          "SubmittedBefore",
          "NextToken",
          "MaxResults",
          "SortOrder",
          "StartAfterChangeId",
        ]),
      ).pipe(
        encodeKeys({
          SubmittedAfter: "submittedafter",
          SubmittedBefore: "submittedbefore",
          NextToken: "nexttoken",
          MaxResults: "maxresults",
          SortOrder: "sortorder",
          StartAfterChangeId: "startafterchangeid",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListHostedZoneChangeBatchesRequest,
    output: awsRestXmlDocument(
      "ListHostedZoneChangeBatchesResponse",
      ListHostedZoneChangeBatchesResponse,
    ),
    errors: [
      route53ErrorFeatureNotEnabled,
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHostedZonesOperation = () =>
  ({
    name: "ListHostedZones",
    method: "GET",
    path: "/2013-04-01/hostedzone",
    pagination: {
      inputToken: "Marker",
      outputToken: "NextMarker",
    },
    requestFields: {
      query: ListHostedZonesRequest.mapFields(
        pick(["DelegationSetId", "HostedZoneType", "Marker", "MaxItems"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListHostedZonesRequest,
    output: awsRestXmlDocument(
      "ListHostedZonesResponse",
      ListHostedZonesResponse,
    ),
    errors: [
      route53ErrorDelegationSetNotReusable,
      route53ErrorInvalidInput,
      route53ErrorNoSuchDelegationSet,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHostedZonesByNameOperation = () =>
  ({
    name: "ListHostedZonesByName",
    method: "GET",
    path: "/2013-04-01/hostedzonesbyname",
    requestFields: {
      query: ListHostedZonesByNameRequest.mapFields(
        pick(["HostedZoneId", "MaxItems", "DNSName"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListHostedZonesByNameRequest,
    output: awsRestXmlDocument(
      "ListHostedZonesByNameResponse",
      ListHostedZonesByNameResponse,
    ),
    errors: [route53ErrorInvalidDomainName, route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listHostedZonesByVPCOperation = () =>
  ({
    name: "ListHostedZonesByVPC",
    method: "GET",
    path: "/2013-04-01/hostedzonesbyvpc",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListHostedZonesByVPCRequest.mapFields(
        pick(["VPCRegion", "NextToken", "VPCId", "MaxItems"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListHostedZonesByVPCRequest,
    output: awsRestXmlDocument(
      "ListHostedZonesByVPCResponse",
      ListHostedZonesByVPCResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorInvalidPaginationToken],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listQueryLoggingConfigsOperation = () =>
  ({
    name: "ListQueryLoggingConfigs",
    method: "GET",
    path: "/2013-04-01/queryloggingconfig",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      query: ListQueryLoggingConfigsRequest.mapFields(
        pick(["NextToken", "HostedZoneId", "MaxResults"]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListQueryLoggingConfigsRequest,
    output: awsRestXmlDocument(
      "ListQueryLoggingConfigsResponse",
      ListQueryLoggingConfigsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listResourceRecordSetChangesOperation = () =>
  ({
    name: "ListResourceRecordSetChanges",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrsetchanges",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      params: ListResourceRecordSetChangesRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      query: ListResourceRecordSetChangesRequest.mapFields(
        pick([
          "RecordName",
          "SubmittedAfter",
          "SubmittedBefore",
          "RecordType",
          "NextToken",
          "MaxResults",
          "SortOrder",
        ]),
      ).pipe(
        encodeKeys({
          RecordName: "recordname",
          SubmittedAfter: "submittedafter",
          SubmittedBefore: "submittedbefore",
          RecordType: "recordtype",
          NextToken: "nexttoken",
          MaxResults: "maxresults",
          SortOrder: "sortorder",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListResourceRecordSetChangesRequest,
    output: awsRestXmlDocument(
      "ListResourceRecordSetChangesResponse",
      ListResourceRecordSetChangesResponse,
    ),
    errors: [
      route53ErrorFeatureNotEnabled,
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listResourceRecordSetProtectionsOperation = () =>
  ({
    name: "ListResourceRecordSetProtections",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrsetprotection",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      params: ListResourceRecordSetProtectionsRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      query: ListResourceRecordSetProtectionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "StartRecordType", "StartRecordName"]),
      ).pipe(
        encodeKeys({
          NextToken: "nexttoken",
          MaxResults: "maxresults",
          StartRecordType: "type",
          StartRecordName: "name",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListResourceRecordSetProtectionsRequest,
    output: awsRestXmlDocument(
      "ListResourceRecordSetProtectionsResponse",
      ListResourceRecordSetProtectionsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listResourceRecordSetsOperation = () =>
  ({
    name: "ListResourceRecordSets",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
    requestFields: {
      params: ListResourceRecordSetsRequest.mapFields(pick(["HostedZoneId"])),
      query: ListResourceRecordSetsRequest.mapFields(
        pick([
          "StartRecordType",
          "StartRecordIdentifier",
          "MaxItems",
          "StartRecordName",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListResourceRecordSetsRequest,
    output: awsRestXmlDocument(
      "ListResourceRecordSetsResponse",
      ListResourceRecordSetsResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHostedZone],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listReusableDelegationSetsOperation = () =>
  ({
    name: "ListReusableDelegationSets",
    method: "GET",
    path: "/2013-04-01/delegationset",
    requestFields: {
      query: ListReusableDelegationSetsRequest.mapFields(
        pick(["Marker", "MaxItems"]),
      ).pipe(
        encodeKeys({
          Marker: "marker",
          MaxItems: "maxitems",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListReusableDelegationSetsRequest,
    output: awsRestXmlDocument(
      "ListReusableDelegationSetsResponse",
      ListReusableDelegationSetsResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2013-04-01/tags/:ResourceType/:ResourceId",
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(
        pick(["ResourceId", "ResourceType"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListTagsForResourceRequest,
    output: awsRestXmlDocument(
      "ListTagsForResourceResponse",
      ListTagsForResourceResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHealthCheckSource,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorThrottlingException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourcesOperation = () =>
  ({
    name: "ListTagsForResources",
    method: "POST",
    path: "/2013-04-01/tags/:ResourceType",
    requestFields: {
      params: ListTagsForResourcesRequest.mapFields(pick(["ResourceType"])),
      payload: awsRestXmlRequest(
        ListTagsForResourcesRequest.mapFields(pick(["ResourceIds"])),
        ListTagsForResourcesRequest.xmlFields(["ResourceIds"]),
        {
          name: "ListTagsForResourcesRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: ListTagsForResourcesRequest,
    output: awsRestXmlDocument(
      "ListTagsForResourcesResponse",
      ListTagsForResourcesResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHealthCheckSource,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorThrottlingException,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPoliciesOperation = () =>
  ({
    name: "ListTrafficPolicies",
    method: "GET",
    path: "/2013-04-01/trafficpolicies",
    requestFields: {
      query: ListTrafficPoliciesRequest.mapFields(
        pick(["TrafficPolicyIdMarker", "MaxItems"]),
      ).pipe(
        encodeKeys({
          TrafficPolicyIdMarker: "trafficpolicyid",
          MaxItems: "maxitems",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListTrafficPoliciesRequest,
    output: awsRestXmlDocument(
      "ListTrafficPoliciesResponse",
      ListTrafficPoliciesResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyInstancesOperation = () =>
  ({
    name: "ListTrafficPolicyInstances",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstances",
    requestFields: {
      query: ListTrafficPolicyInstancesRequest.mapFields(
        pick([
          "TrafficPolicyInstanceNameMarker",
          "TrafficPolicyInstanceTypeMarker",
          "HostedZoneIdMarker",
          "MaxItems",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListTrafficPolicyInstancesRequest,
    output: awsRestXmlDocument(
      "ListTrafficPolicyInstancesResponse",
      ListTrafficPolicyInstancesResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicyInstance],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyInstancesByHostedZoneOperation = () =>
  ({
    name: "ListTrafficPolicyInstancesByHostedZone",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstances/hostedzone",
    requestFields: {
      query: ListTrafficPolicyInstancesByHostedZoneRequest.mapFields(
        pick([
          "TrafficPolicyInstanceNameMarker",
          "HostedZoneId",
          "TrafficPolicyInstanceTypeMarker",
          "MaxItems",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListTrafficPolicyInstancesByHostedZoneRequest,
    output: awsRestXmlDocument(
      "ListTrafficPolicyInstancesByHostedZoneResponse",
      ListTrafficPolicyInstancesByHostedZoneResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorNoSuchTrafficPolicyInstance,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyInstancesByPolicyOperation = () =>
  ({
    name: "ListTrafficPolicyInstancesByPolicy",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstances/trafficpolicy",
    requestFields: {
      query: ListTrafficPolicyInstancesByPolicyRequest.mapFields(
        pick([
          "TrafficPolicyInstanceNameMarker",
          "TrafficPolicyId",
          "TrafficPolicyInstanceTypeMarker",
          "HostedZoneIdMarker",
          "MaxItems",
          "TrafficPolicyVersion",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: ListTrafficPolicyInstancesByPolicyRequest,
    output: awsRestXmlDocument(
      "ListTrafficPolicyInstancesByPolicyResponse",
      ListTrafficPolicyInstancesByPolicyResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorNoSuchTrafficPolicyInstance,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyVersionsOperation = () =>
  ({
    name: "ListTrafficPolicyVersions",
    method: "GET",
    path: "/2013-04-01/trafficpolicies/:Id/versions",
    requestFields: {
      params: ListTrafficPolicyVersionsRequest.mapFields(pick(["Id"])),
      query: ListTrafficPolicyVersionsRequest.mapFields(
        pick(["TrafficPolicyVersionMarker", "MaxItems"]),
      ).pipe(
        encodeKeys({
          TrafficPolicyVersionMarker: "trafficpolicyversion",
          MaxItems: "maxitems",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListTrafficPolicyVersionsRequest,
    output: awsRestXmlDocument(
      "ListTrafficPolicyVersionsResponse",
      ListTrafficPolicyVersionsResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicy],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const listVPCAssociationAuthorizationsOperation = () =>
  ({
    name: "ListVPCAssociationAuthorizations",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
    requestFields: {
      params: ListVPCAssociationAuthorizationsRequest.mapFields(
        pick(["HostedZoneId"]),
      ),
      query: ListVPCAssociationAuthorizationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nexttoken",
          MaxResults: "maxresults",
        }),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: ListVPCAssociationAuthorizationsRequest,
    output: awsRestXmlDocument(
      "ListVPCAssociationAuthorizationsResponse",
      ListVPCAssociationAuthorizationsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const testDNSAnswerOperation = () =>
  ({
    name: "TestDNSAnswer",
    method: "GET",
    path: "/2013-04-01/testdnsanswer",
    requestFields: {
      query: TestDNSAnswerRequest.mapFields(
        pick([
          "RecordName",
          "EDNS0ClientSubnetIP",
          "RecordType",
          "HostedZoneId",
          "ResolverIP",
          "EDNS0ClientSubnetMask",
        ]),
      ).pipe(
        encodeKeys({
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
    },
    input: TestDNSAnswerRequest,
    output: awsRestXmlDocument("TestDNSAnswerResponse", TestDNSAnswerResponse),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHostedZone],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateHealthCheckOperation = () =>
  ({
    name: "UpdateHealthCheck",
    method: "POST",
    path: "/2013-04-01/healthcheck/:HealthCheckId",
    requestFields: {
      params: UpdateHealthCheckRequest.mapFields(pick(["HealthCheckId"])),
      payload: awsRestXmlRequest(
        UpdateHealthCheckRequest.mapFields(
          pick([
            "EnableSNI",
            "ChildHealthChecks",
            "Port",
            "ResetElements",
            "Regions",
            "HealthCheckSourceId",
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
        ),
        UpdateHealthCheckRequest.xmlFields([
          "EnableSNI",
          "ChildHealthChecks",
          "Port",
          "ResetElements",
          "Regions",
          "HealthCheckSourceId",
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
        {
          name: "UpdateHealthCheckRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: UpdateHealthCheckRequest,
    output: awsRestXmlDocument(
      "UpdateHealthCheckResponse",
      UpdateHealthCheckResponse,
    ),
    errors: [
      route53ErrorHealthCheckVersionMismatch,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateHostedZoneCommentOperation = () =>
  ({
    name: "UpdateHostedZoneComment",
    method: "POST",
    path: "/2013-04-01/hostedzone/:Id",
    requestFields: {
      params: UpdateHostedZoneCommentRequest.mapFields(pick(["Id"])),
      payload: awsRestXmlRequest(
        UpdateHostedZoneCommentRequest.mapFields(pick(["Comment"])),
        UpdateHostedZoneCommentRequest.xmlFields(["Comment"]),
        {
          name: "UpdateHostedZoneCommentRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: UpdateHostedZoneCommentRequest,
    output: awsRestXmlDocument(
      "UpdateHostedZoneCommentResponse",
      UpdateHostedZoneCommentResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateHostedZoneFeaturesOperation = () =>
  ({
    name: "UpdateHostedZoneFeatures",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/features",
    requestFields: {
      params: UpdateHostedZoneFeaturesRequest.mapFields(pick(["HostedZoneId"])),
      payload: awsRestXmlRequest(
        UpdateHostedZoneFeaturesRequest.mapFields(
          pick([
            "EnableAcceleratedRecovery",
            "EnablePublicDNSFallback",
            "DryRun",
            "ChangeGuardrails",
          ]),
        ),
        UpdateHostedZoneFeaturesRequest.xmlFields([
          "EnableAcceleratedRecovery",
          "EnablePublicDNSFallback",
          "DryRun",
          "ChangeGuardrails",
        ]),
        {
          name: "UpdateHostedZoneFeaturesRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: UpdateHostedZoneFeaturesRequest,
    output: Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorLimitsExceeded,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateHostedZoneTierOperation = () =>
  ({
    name: "UpdateHostedZoneTier",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/tier",
    requestFields: {
      params: UpdateHostedZoneTierRequest.mapFields(pick(["HostedZoneId"])),
      payload: awsRestXmlRequest(
        UpdateHostedZoneTierRequest.mapFields(
          pick(["HostedZoneTier", "DryRun"]),
        ),
        UpdateHostedZoneTierRequest.xmlFields(["HostedZoneTier", "DryRun"]),
        {
          name: "UpdateHostedZoneTierRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: UpdateHostedZoneTierRequest,
    output: Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateTrafficPolicyCommentOperation = () =>
  ({
    name: "UpdateTrafficPolicyComment",
    method: "POST",
    path: "/2013-04-01/trafficpolicy/:Id/:Version",
    requestFields: {
      params: UpdateTrafficPolicyCommentRequest.mapFields(
        pick(["Version", "Id"]),
      ),
      payload: awsRestXmlRequest(
        UpdateTrafficPolicyCommentRequest.mapFields(pick(["Comment"])),
        UpdateTrafficPolicyCommentRequest.xmlFields(["Comment"]),
        {
          name: "UpdateTrafficPolicyCommentRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: UpdateTrafficPolicyCommentRequest,
    output: awsRestXmlDocument(
      "UpdateTrafficPolicyCommentResponse",
      UpdateTrafficPolicyCommentResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

const updateTrafficPolicyInstanceOperation = () =>
  ({
    name: "UpdateTrafficPolicyInstance",
    method: "POST",
    path: "/2013-04-01/trafficpolicyinstance/:Id",
    requestFields: {
      params: UpdateTrafficPolicyInstanceRequest.mapFields(pick(["Id"])),
      payload: awsRestXmlRequest(
        UpdateTrafficPolicyInstanceRequest.mapFields(
          pick(["TrafficPolicyId", "TTL", "TrafficPolicyVersion"]),
        ),
        UpdateTrafficPolicyInstanceRequest.xmlFields([
          "TrafficPolicyId",
          "TTL",
          "TrafficPolicyVersion",
        ]),
        {
          name: "UpdateTrafficPolicyInstanceRequest",
          namespace: {
            uri: "https://route53.amazonaws.com/doc/2013-04-01/",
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
    input: UpdateTrafficPolicyInstanceRequest,
    output: awsRestXmlDocument(
      "UpdateTrafficPolicyInstanceResponse",
      UpdateTrafficPolicyInstanceResponse,
    ),
    errors: [
      route53ErrorConflictingTypes,
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorNoSuchTrafficPolicyInstance,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: readWrappedRestXmlErrorDocument,
  }) as const;

/** Activates a key-signing key (KSK) so that it can be used for signing by DNSSEC. This operation changes the KSK status to ACTIVE. */
export const makeActivateKeySigningKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(activateKeySigningKeyOperation()),
  );

/** Associates an Amazon VPC with a private hosted zone. */
export const makeAssociateVPCWithHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(associateVPCWithHostedZoneOperation()),
  );

/** Creates, changes, or deletes CIDR blocks within a collection. Contains authoritative IP information mapping blocks to one or multiple locations. */
export const makeChangeCidrCollection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(changeCidrCollectionOperation()),
  );

/** Creates, changes, or deletes a resource record set, which contains authoritative DNS information for a specified domain name or subdomain name. For example, you can use ChangeResourceRecordSets to create a resource record set that routes traffic for test.example.com to a web server that has an IP address of 192.0.2.44. */
export const makeChangeResourceRecordSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(changeResourceRecordSetsOperation()),
  );

/** Adds, edits, or deletes tags for a health check, a health check source, or a hosted zone. */
export const makeChangeTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(changeTagsForResourceOperation()),
  );

/** Creates a CIDR collection in the current Amazon Web Services account. */
export const makeCreateCidrCollection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createCidrCollectionOperation()),
  );

/** Creates a new health check. */
export const makeCreateHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createHealthCheckOperation()),
  );

/** Creates a health check source, which defines the virtual private cloud (VPC), subnets, and security groups from which Route 53 sends private endpoint health check requests. To use this operation, you must have the route53:CreateHealthCheckSource permission. You must also have permission to create a service-linked role. */
export const makeCreateHealthCheckSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createHealthCheckSourceOperation()),
  );

/** Creates a new public or private hosted zone. You create records in a public hosted zone to define how you want to route traffic on the internet for a domain, such as example.com, and its subdomains (apex.example.com, acme.example.com). You create records in a private hosted zone to define how you want to route traffic for a domain and its subdomains within one or more Amazon Virtual Private Clouds (Amazon VPCs). */
export const makeCreateHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createHostedZoneOperation()),
  );

/** Creates a new key-signing key (KSK) associated with a hosted zone. You can only have two KSKs per hosted zone. */
export const makeCreateKeySigningKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createKeySigningKeyOperation()),
  );

/** Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group. */
export const makeCreateQueryLoggingConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createQueryLoggingConfigOperation()),
  );

/** Creates one or more resource record set protections in a hosted zone. A protection applies to every resource record set in the hosted zone that has the specified name and type. While a protection exists, Route 53 rejects any ChangeResourceRecordSets request that creates, updates, or deletes a resource record set with that name and type, and returns an InvalidChangeBatch error. To change a protected resource record set, first delete its protection by using DeleteResourceRecordSetProtections. */
export const makeCreateResourceRecordSetProtections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      createResourceRecordSetProtectionsOperation(),
    ),
  );

/** Creates a delegation set (a group of four name servers) that can be reused by multiple hosted zones that were created by the same Amazon Web Services account. */
export const makeCreateReusableDelegationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createReusableDelegationSetOperation()),
  );

/** Creates a traffic policy, which you use to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). */
export const makeCreateTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createTrafficPolicyOperation()),
  );

/** Creates resource record sets in a specified hosted zone based on the settings in a specified traffic policy version. In addition, CreateTrafficPolicyInstance associates the resource record sets with a specified domain name (such as example.com) or subdomain name (such as www.example.com). Amazon Route 53 responds to DNS queries for the domain or subdomain name by using the resource record sets that CreateTrafficPolicyInstance created. */
export const makeCreateTrafficPolicyInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createTrafficPolicyInstanceOperation()),
  );

/** Creates a new version of an existing traffic policy. When you create a new version of a traffic policy, you specify the ID of the traffic policy that you want to update and a JSON-formatted document that describes the new version. You use traffic policies to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). You can create a maximum of 1000 versions of a traffic policy. If you reach the limit and need to create another version, you'll need to start a new traffic policy. */
export const makeCreateTrafficPolicyVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(createTrafficPolicyVersionOperation()),
  );

/** Authorizes the Amazon Web Services account that created a specified VPC to submit an AssociateVPCWithHostedZone request to associate the VPC with a specified hosted zone that was created by a different account. To submit a CreateVPCAssociationAuthorization request, you must use the account that created the hosted zone. After you authorize the association, use the account that created the VPC to submit an AssociateVPCWithHostedZone request. */
export const makeCreateVPCAssociationAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      createVPCAssociationAuthorizationOperation(),
    ),
  );

/** Deactivates a key-signing key (KSK) so that it will not be used for signing by DNSSEC. This operation changes the KSK status to INACTIVE. */
export const makeDeactivateKeySigningKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deactivateKeySigningKeyOperation()),
  );

/** Deletes a CIDR collection in the current Amazon Web Services account. The collection must be empty before it can be deleted. */
export const makeDeleteCidrCollection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteCidrCollectionOperation()),
  );

/** Deletes a health check. */
export const makeDeleteHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteHealthCheckOperation()),
  );

/** Deletes a health check source. Before you delete a health check source, delete or update any health checks that reference it. Otherwise, the request fails with InvalidInput. The request also fails with InvalidInput if the status of the health check source is CREATE_PENDING or CREATE_IN_PROGRESS. Wait until the status is CREATE_COMPLETED or CREATE_FAILED, and then try again. */
export const makeDeleteHealthCheckSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteHealthCheckSourceOperation()),
  );

/** Deletes a hosted zone. */
export const makeDeleteHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteHostedZoneOperation()),
  );

/** Deletes a key-signing key (KSK). Before you can delete a KSK, you must deactivate it. The KSK must be deactivated before you can delete it regardless of whether the hosted zone is enabled for DNSSEC signing. */
export const makeDeleteKeySigningKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteKeySigningKeyOperation()),
  );

/** Deletes a configuration for DNS query logging. If you delete a configuration, Amazon Route 53 stops sending query logs to CloudWatch Logs. Route 53 doesn't delete any logs that are already in CloudWatch Logs. */
export const makeDeleteQueryLoggingConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteQueryLoggingConfigOperation()),
  );

/** Deletes one or more resource record set protections from a hosted zone. After a protection is deleted, you can change the resource record sets that have that name and type by using ChangeResourceRecordSets. */
export const makeDeleteResourceRecordSetProtections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      deleteResourceRecordSetProtectionsOperation(),
    ),
  );

/** Deletes a reusable delegation set. */
export const makeDeleteReusableDelegationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteReusableDelegationSetOperation()),
  );

/** Deletes a traffic policy. */
export const makeDeleteTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteTrafficPolicyOperation()),
  );

/** Deletes a traffic policy instance and all of the resource record sets that Amazon Route 53 created when you created the instance. */
export const makeDeleteTrafficPolicyInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(deleteTrafficPolicyInstanceOperation()),
  );

/** Removes authorization to submit an AssociateVPCWithHostedZone request to associate a specified VPC with a hosted zone that was created by a different account. You must use the account that created the hosted zone to submit a DeleteVPCAssociationAuthorization request. */
export const makeDeleteVPCAssociationAuthorization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      deleteVPCAssociationAuthorizationOperation(),
    ),
  );

/** Disables DNSSEC signing in a specific hosted zone. This action does not deactivate any key-signing keys (KSKs) that are active in the hosted zone. */
export const makeDisableHostedZoneDNSSEC = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(disableHostedZoneDNSSECOperation()),
  );

/** Disassociates an Amazon Virtual Private Cloud (Amazon VPC) from an Amazon Route 53 private hosted zone. Note the following: */
export const makeDisassociateVPCFromHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(disassociateVPCFromHostedZoneOperation()),
  );

/** Enables DNSSEC signing in a specific hosted zone. */
export const makeEnableHostedZoneDNSSEC = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(enableHostedZoneDNSSECOperation()),
  );

/** Gets the specified limit for the current account, for example, the maximum number of health checks that you can create using the account. */
export const makeGetAccountLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getAccountLimitOperation()),
  );

/** Returns the current status of a change batch request. The status is one of the following values: */
export const makeGetChange = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getChangeOperation()),
  );

/** Route 53 does not perform authorization for this API because it retrieves information that is already available to the public. */
export const makeGetCheckerIpRanges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getCheckerIpRangesOperation()),
  );

/** Returns information about DNSSEC for a specific hosted zone, including the key-signing keys (KSKs) in the hosted zone. */
export const makeGetDNSSEC = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getDNSSECOperation()),
  );

/** Gets information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets. */
export const makeGetGeoLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getGeoLocationOperation()),
  );

/** Gets information about a specified health check. */
export const makeGetHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckOperation()),
  );

/** Retrieves the number of health checks that are associated with the current Amazon Web Services account. */
export const makeGetHealthCheckCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckCountOperation()),
  );

/** Gets the reason that a specified health check failed most recently. */
export const makeGetHealthCheckLastFailureReason = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      getHealthCheckLastFailureReasonOperation(),
    ),
  );

/** Gets information about a specified health check source, including its status and the virtual private cloud (VPC), subnets, and security groups that it uses. */
export const makeGetHealthCheckSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckSourceOperation()),
  );

/** Gets status of a specified health check. */
export const makeGetHealthCheckStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckStatusOperation()),
  );

/** Gets information about a specified hosted zone including the four name servers assigned to the hosted zone. */
export const makeGetHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneOperation()),
  );

/** Returns one change batch from the change history of a hosted zone, including every change in the batch. Each resource record set is in the same form that ListResourceRecordSets returns. For example, the name is in lowercase and ends with a dot. For an UPSERT or a DELETE, the response doesn't contain the values that the resource record set had before the change. */
export const makeGetHostedZoneChangeBatch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneChangeBatchOperation()),
  );

/** Retrieves the number of hosted zones that are associated with the current Amazon Web Services account. */
export const makeGetHostedZoneCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneCountOperation()),
  );

/** Gets the specified limit for a specified hosted zone, for example, the maximum number of records that you can create in the hosted zone. */
export const makeGetHostedZoneLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneLimitOperation()),
  );

/** Gets information about a specified configuration for DNS query logging. */
export const makeGetQueryLoggingConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getQueryLoggingConfigOperation()),
  );

/** Retrieves information about a specified reusable delegation set, including the four name servers that are assigned to the delegation set. */
export const makeGetReusableDelegationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getReusableDelegationSetOperation()),
  );

/** Gets the maximum number of hosted zones that you can associate with the specified reusable delegation set. */
export const makeGetReusableDelegationSetLimit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getReusableDelegationSetLimitOperation()),
  );

/** Gets information about a specific traffic policy version. */
export const makeGetTrafficPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getTrafficPolicyOperation()),
  );

/** Gets information about a specified traffic policy instance. */
export const makeGetTrafficPolicyInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getTrafficPolicyInstanceOperation()),
  );

/** Gets the number of traffic policy instances that are associated with the current Amazon Web Services account. */
export const makeGetTrafficPolicyInstanceCount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(getTrafficPolicyInstanceCountOperation()),
  );

/** Returns a paginated list of location objects and their CIDR blocks. This call returns one page. Use listCidrBlocksPages to read subsequent pages. */
export const makeListCidrBlocks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listCidrBlocksOperation()),
  );

/** Returns a paginated list of CIDR collections in the Amazon Web Services account (metadata only). This call returns one page. Use listCidrCollectionsPages to read subsequent pages. */
export const makeListCidrCollections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listCidrCollectionsOperation()),
  );

/** Returns a paginated list of CIDR locations for the given collection (metadata only, does not include CIDR blocks). This call returns one page. Use listCidrLocationsPages to read subsequent pages. */
export const makeListCidrLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listCidrLocationsOperation()),
  );

/** Retrieves a list of supported geographic locations. */
export const makeListGeoLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listGeoLocationsOperation()),
  );

/** Retrieves a list of the health check sources that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthCheckSourcesPages to read subsequent pages. */
export const makeListHealthCheckSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHealthCheckSourcesOperation()),
  );

/** Retrieve a list of the health checks that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthChecksPages to read subsequent pages. */
export const makeListHealthChecks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHealthChecksOperation()),
  );

/** Retrieves a list of the health checks that use a specified health check source. This call returns one page. Use listHealthChecksBySourcePages to read subsequent pages. */
export const makeListHealthChecksBySource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHealthChecksBySourceOperation()),
  );

/** Lists the change batches in an Amazon Route 53 hosted zone. For each change batch, the response contains its change ID, the operation that submitted it, and when and by whom it was submitted. It also contains the request ID, the comment if there is one, and the number of changes. Use this list to review who changed the hosted zone and when. This call returns one page. Use listHostedZoneChangeBatchesPages to read subsequent pages. */
export const makeListHostedZoneChangeBatches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZoneChangeBatchesOperation()),
  );

/** Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account. The response includes a HostedZones child element for each hosted zone. This call returns one page. Use listHostedZonesPages to read subsequent pages. */
export const makeListHostedZones = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZonesOperation()),
  );

/** Retrieves a list of your hosted zones in lexicographic order. The response includes a HostedZones child element for each hosted zone created by the current Amazon Web Services account. */
export const makeListHostedZonesByName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZonesByNameOperation()),
  );

/** Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account or Amazon Web Services service owns the hosted zones. The HostedZoneOwner structure in the response contains one of the following values: This call returns one page. Use listHostedZonesByVPCPages to read subsequent pages. */
export const makeListHostedZonesByVPC = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZonesByVPCOperation()),
  );

/** Lists the configurations for DNS query logging that are associated with the current Amazon Web Services account or the configuration that is associated with a specified hosted zone. This call returns one page. Use listQueryLoggingConfigsPages to read subsequent pages. */
export const makeListQueryLoggingConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listQueryLoggingConfigsOperation()),
  );

/** Lists the individual changes in the change history of a hosted zone. Each entry is one change, with the full resource record set that the change wrote or deleted. To list only the changes to the resource record sets that have a specific name and type, specify RecordName and RecordType. Weighted, latency, and other resource record sets that have the same name and type appear as separate entries, each with its SetIdentifier. This call returns one page. Use listResourceRecordSetChangesPages to read subsequent pages. */
export const makeListResourceRecordSetChanges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listResourceRecordSetChangesOperation()),
  );

/** Lists the resource record set protections in a hosted zone. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listResourceRecordSetProtectionsPages to read subsequent pages. */
export const makeListResourceRecordSetProtections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      listResourceRecordSetProtectionsOperation(),
    ),
  );

/** Lists the resource record sets in a specified hosted zone. */
export const makeListResourceRecordSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listResourceRecordSetsOperation()),
  );

/** Retrieves a list of the reusable delegation sets that are associated with the current Amazon Web Services account. */
export const makeListReusableDelegationSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listReusableDelegationSetsOperation()),
  );

/** Lists tags for one health check or hosted zone. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listTagsForResourceOperation()),
  );

/** Lists tags for up to 10 health checks or hosted zones. */
export const makeListTagsForResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listTagsForResourcesOperation()),
  );

/** Gets information about the latest version for every traffic policy that is associated with the current Amazon Web Services account. Policies are listed in the order that they were created in. */
export const makeListTrafficPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listTrafficPoliciesOperation()),
  );

/** Gets information about the traffic policy instances that you created by using the current Amazon Web Services account. */
export const makeListTrafficPolicyInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listTrafficPolicyInstancesOperation()),
  );

/** Gets information about the traffic policy instances that you created in a specified hosted zone. */
export const makeListTrafficPolicyInstancesByHostedZone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      listTrafficPolicyInstancesByHostedZoneOperation(),
    ),
  );

/** Gets information about the traffic policy instances that you created by using a specify traffic policy version. */
export const makeListTrafficPolicyInstancesByPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      listTrafficPolicyInstancesByPolicyOperation(),
    ),
  );

/** Gets information about all of the versions for a specified traffic policy. */
export const makeListTrafficPolicyVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(listTrafficPolicyVersionsOperation()),
  );

/** Gets a list of the VPCs that were created by other accounts and that can be associated with a specified hosted zone because you've submitted one or more CreateVPCAssociationAuthorization requests. */
export const makeListVPCAssociationAuthorizations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(
      listVPCAssociationAuthorizationsOperation(),
    ),
  );

/** Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. */
export const makeTestDNSAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(testDNSAnswerOperation()),
  );

/** Updates an existing health check. Note that some values can't be updated. */
export const makeUpdateHealthCheck = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(updateHealthCheckOperation()),
  );

/** Updates the comment for a specified hosted zone. */
export const makeUpdateHostedZoneComment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(updateHostedZoneCommentOperation()),
  );

/** Updates the features configuration for a hosted zone. This operation allows you to enable or disable specific features for your hosted zone, such as accelerated recovery and public DNS fallback. */
export const makeUpdateHostedZoneFeatures = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(updateHostedZoneFeaturesOperation()),
  );

/** Changes the tier of a hosted zone. The tier determines which features the hosted zone includes and which optional features you can turn on. For pricing information, see Amazon Route 53 pricing on the AWS website. */
export const makeUpdateHostedZoneTier = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(updateHostedZoneTierOperation()),
  );

/** Updates the comment for a specified traffic policy version. */
export const makeUpdateTrafficPolicyComment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(updateTrafficPolicyCommentOperation()),
  );

/** After you submit a UpdateTrafficPolicyInstance request, there's a brief delay while Route 53 creates the resource record sets that are specified in the traffic policy definition. Use GetTrafficPolicyInstance with the id of updated traffic policy instance confirm that the UpdateTrafficPolicyInstance request completed successfully. For more information, see the State response element. */
export const makeUpdateTrafficPolicyInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(route53Service)(updateTrafficPolicyInstanceOperation()),
  );

/** The makeRoute53Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53Client = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(route53Service);
  const bindOperationPages = aws.bindOperationPages(route53Service);
  const listCidrBlocksOperationDefinition = listCidrBlocksOperation();
  const listCidrCollectionsOperationDefinition = listCidrCollectionsOperation();
  const listCidrLocationsOperationDefinition = listCidrLocationsOperation();
  const listHealthCheckSourcesOperationDefinition =
    listHealthCheckSourcesOperation();
  const listHealthChecksOperationDefinition = listHealthChecksOperation();
  const listHealthChecksBySourceOperationDefinition =
    listHealthChecksBySourceOperation();
  const listHostedZoneChangeBatchesOperationDefinition =
    listHostedZoneChangeBatchesOperation();
  const listHostedZonesOperationDefinition = listHostedZonesOperation();
  const listHostedZonesByVPCOperationDefinition =
    listHostedZonesByVPCOperation();
  const listQueryLoggingConfigsOperationDefinition =
    listQueryLoggingConfigsOperation();
  const listResourceRecordSetChangesOperationDefinition =
    listResourceRecordSetChangesOperation();
  const listResourceRecordSetProtectionsOperationDefinition =
    listResourceRecordSetProtectionsOperation();
  return {
    /** Activates a key-signing key (KSK) so that it can be used for signing by DNSSEC. This operation changes the KSK status to ACTIVE. */
    activateKeySigningKey: bindOperation(activateKeySigningKeyOperation()),
    /** Associates an Amazon VPC with a private hosted zone. */
    associateVPCWithHostedZone: bindOperation(
      associateVPCWithHostedZoneOperation(),
    ),
    /** Creates, changes, or deletes CIDR blocks within a collection. Contains authoritative IP information mapping blocks to one or multiple locations. */
    changeCidrCollection: bindOperation(changeCidrCollectionOperation()),
    /** Creates, changes, or deletes a resource record set, which contains authoritative DNS information for a specified domain name or subdomain name. For example, you can use ChangeResourceRecordSets to create a resource record set that routes traffic for test.example.com to a web server that has an IP address of 192.0.2.44. */
    changeResourceRecordSets: bindOperation(
      changeResourceRecordSetsOperation(),
    ),
    /** Adds, edits, or deletes tags for a health check, a health check source, or a hosted zone. */
    changeTagsForResource: bindOperation(changeTagsForResourceOperation()),
    /** Creates a CIDR collection in the current Amazon Web Services account. */
    createCidrCollection: bindOperation(createCidrCollectionOperation()),
    /** Creates a new health check. */
    createHealthCheck: bindOperation(createHealthCheckOperation()),
    /** Creates a health check source, which defines the virtual private cloud (VPC), subnets, and security groups from which Route 53 sends private endpoint health check requests. To use this operation, you must have the route53:CreateHealthCheckSource permission. You must also have permission to create a service-linked role. */
    createHealthCheckSource: bindOperation(createHealthCheckSourceOperation()),
    /** Creates a new public or private hosted zone. You create records in a public hosted zone to define how you want to route traffic on the internet for a domain, such as example.com, and its subdomains (apex.example.com, acme.example.com). You create records in a private hosted zone to define how you want to route traffic for a domain and its subdomains within one or more Amazon Virtual Private Clouds (Amazon VPCs). */
    createHostedZone: bindOperation(createHostedZoneOperation()),
    /** Creates a new key-signing key (KSK) associated with a hosted zone. You can only have two KSKs per hosted zone. */
    createKeySigningKey: bindOperation(createKeySigningKeyOperation()),
    /** Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group. */
    createQueryLoggingConfig: bindOperation(
      createQueryLoggingConfigOperation(),
    ),
    /** Creates one or more resource record set protections in a hosted zone. A protection applies to every resource record set in the hosted zone that has the specified name and type. While a protection exists, Route 53 rejects any ChangeResourceRecordSets request that creates, updates, or deletes a resource record set with that name and type, and returns an InvalidChangeBatch error. To change a protected resource record set, first delete its protection by using DeleteResourceRecordSetProtections. */
    createResourceRecordSetProtections: bindOperation(
      createResourceRecordSetProtectionsOperation(),
    ),
    /** Creates a delegation set (a group of four name servers) that can be reused by multiple hosted zones that were created by the same Amazon Web Services account. */
    createReusableDelegationSet: bindOperation(
      createReusableDelegationSetOperation(),
    ),
    /** Creates a traffic policy, which you use to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). */
    createTrafficPolicy: bindOperation(createTrafficPolicyOperation()),
    /** Creates resource record sets in a specified hosted zone based on the settings in a specified traffic policy version. In addition, CreateTrafficPolicyInstance associates the resource record sets with a specified domain name (such as example.com) or subdomain name (such as www.example.com). Amazon Route 53 responds to DNS queries for the domain or subdomain name by using the resource record sets that CreateTrafficPolicyInstance created. */
    createTrafficPolicyInstance: bindOperation(
      createTrafficPolicyInstanceOperation(),
    ),
    /** Creates a new version of an existing traffic policy. When you create a new version of a traffic policy, you specify the ID of the traffic policy that you want to update and a JSON-formatted document that describes the new version. You use traffic policies to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). You can create a maximum of 1000 versions of a traffic policy. If you reach the limit and need to create another version, you'll need to start a new traffic policy. */
    createTrafficPolicyVersion: bindOperation(
      createTrafficPolicyVersionOperation(),
    ),
    /** Authorizes the Amazon Web Services account that created a specified VPC to submit an AssociateVPCWithHostedZone request to associate the VPC with a specified hosted zone that was created by a different account. To submit a CreateVPCAssociationAuthorization request, you must use the account that created the hosted zone. After you authorize the association, use the account that created the VPC to submit an AssociateVPCWithHostedZone request. */
    createVPCAssociationAuthorization: bindOperation(
      createVPCAssociationAuthorizationOperation(),
    ),
    /** Deactivates a key-signing key (KSK) so that it will not be used for signing by DNSSEC. This operation changes the KSK status to INACTIVE. */
    deactivateKeySigningKey: bindOperation(deactivateKeySigningKeyOperation()),
    /** Deletes a CIDR collection in the current Amazon Web Services account. The collection must be empty before it can be deleted. */
    deleteCidrCollection: bindOperation(deleteCidrCollectionOperation()),
    /** Deletes a health check. */
    deleteHealthCheck: bindOperation(deleteHealthCheckOperation()),
    /** Deletes a health check source. Before you delete a health check source, delete or update any health checks that reference it. Otherwise, the request fails with InvalidInput. The request also fails with InvalidInput if the status of the health check source is CREATE_PENDING or CREATE_IN_PROGRESS. Wait until the status is CREATE_COMPLETED or CREATE_FAILED, and then try again. */
    deleteHealthCheckSource: bindOperation(deleteHealthCheckSourceOperation()),
    /** Deletes a hosted zone. */
    deleteHostedZone: bindOperation(deleteHostedZoneOperation()),
    /** Deletes a key-signing key (KSK). Before you can delete a KSK, you must deactivate it. The KSK must be deactivated before you can delete it regardless of whether the hosted zone is enabled for DNSSEC signing. */
    deleteKeySigningKey: bindOperation(deleteKeySigningKeyOperation()),
    /** Deletes a configuration for DNS query logging. If you delete a configuration, Amazon Route 53 stops sending query logs to CloudWatch Logs. Route 53 doesn't delete any logs that are already in CloudWatch Logs. */
    deleteQueryLoggingConfig: bindOperation(
      deleteQueryLoggingConfigOperation(),
    ),
    /** Deletes one or more resource record set protections from a hosted zone. After a protection is deleted, you can change the resource record sets that have that name and type by using ChangeResourceRecordSets. */
    deleteResourceRecordSetProtections: bindOperation(
      deleteResourceRecordSetProtectionsOperation(),
    ),
    /** Deletes a reusable delegation set. */
    deleteReusableDelegationSet: bindOperation(
      deleteReusableDelegationSetOperation(),
    ),
    /** Deletes a traffic policy. */
    deleteTrafficPolicy: bindOperation(deleteTrafficPolicyOperation()),
    /** Deletes a traffic policy instance and all of the resource record sets that Amazon Route 53 created when you created the instance. */
    deleteTrafficPolicyInstance: bindOperation(
      deleteTrafficPolicyInstanceOperation(),
    ),
    /** Removes authorization to submit an AssociateVPCWithHostedZone request to associate a specified VPC with a hosted zone that was created by a different account. You must use the account that created the hosted zone to submit a DeleteVPCAssociationAuthorization request. */
    deleteVPCAssociationAuthorization: bindOperation(
      deleteVPCAssociationAuthorizationOperation(),
    ),
    /** Disables DNSSEC signing in a specific hosted zone. This action does not deactivate any key-signing keys (KSKs) that are active in the hosted zone. */
    disableHostedZoneDNSSEC: bindOperation(disableHostedZoneDNSSECOperation()),
    /** Disassociates an Amazon Virtual Private Cloud (Amazon VPC) from an Amazon Route 53 private hosted zone. Note the following: */
    disassociateVPCFromHostedZone: bindOperation(
      disassociateVPCFromHostedZoneOperation(),
    ),
    /** Enables DNSSEC signing in a specific hosted zone. */
    enableHostedZoneDNSSEC: bindOperation(enableHostedZoneDNSSECOperation()),
    /** Gets the specified limit for the current account, for example, the maximum number of health checks that you can create using the account. */
    getAccountLimit: bindOperation(getAccountLimitOperation()),
    /** Returns the current status of a change batch request. The status is one of the following values: */
    getChange: bindOperation(getChangeOperation()),
    /** Route 53 does not perform authorization for this API because it retrieves information that is already available to the public. */
    getCheckerIpRanges: bindOperation(getCheckerIpRangesOperation()),
    /** Returns information about DNSSEC for a specific hosted zone, including the key-signing keys (KSKs) in the hosted zone. */
    getDNSSEC: bindOperation(getDNSSECOperation()),
    /** Gets information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets. */
    getGeoLocation: bindOperation(getGeoLocationOperation()),
    /** Gets information about a specified health check. */
    getHealthCheck: bindOperation(getHealthCheckOperation()),
    /** Retrieves the number of health checks that are associated with the current Amazon Web Services account. */
    getHealthCheckCount: bindOperation(getHealthCheckCountOperation()),
    /** Gets the reason that a specified health check failed most recently. */
    getHealthCheckLastFailureReason: bindOperation(
      getHealthCheckLastFailureReasonOperation(),
    ),
    /** Gets information about a specified health check source, including its status and the virtual private cloud (VPC), subnets, and security groups that it uses. */
    getHealthCheckSource: bindOperation(getHealthCheckSourceOperation()),
    /** Gets status of a specified health check. */
    getHealthCheckStatus: bindOperation(getHealthCheckStatusOperation()),
    /** Gets information about a specified hosted zone including the four name servers assigned to the hosted zone. */
    getHostedZone: bindOperation(getHostedZoneOperation()),
    /** Returns one change batch from the change history of a hosted zone, including every change in the batch. Each resource record set is in the same form that ListResourceRecordSets returns. For example, the name is in lowercase and ends with a dot. For an UPSERT or a DELETE, the response doesn't contain the values that the resource record set had before the change. */
    getHostedZoneChangeBatch: bindOperation(
      getHostedZoneChangeBatchOperation(),
    ),
    /** Retrieves the number of hosted zones that are associated with the current Amazon Web Services account. */
    getHostedZoneCount: bindOperation(getHostedZoneCountOperation()),
    /** Gets the specified limit for a specified hosted zone, for example, the maximum number of records that you can create in the hosted zone. */
    getHostedZoneLimit: bindOperation(getHostedZoneLimitOperation()),
    /** Gets information about a specified configuration for DNS query logging. */
    getQueryLoggingConfig: bindOperation(getQueryLoggingConfigOperation()),
    /** Retrieves information about a specified reusable delegation set, including the four name servers that are assigned to the delegation set. */
    getReusableDelegationSet: bindOperation(
      getReusableDelegationSetOperation(),
    ),
    /** Gets the maximum number of hosted zones that you can associate with the specified reusable delegation set. */
    getReusableDelegationSetLimit: bindOperation(
      getReusableDelegationSetLimitOperation(),
    ),
    /** Gets information about a specific traffic policy version. */
    getTrafficPolicy: bindOperation(getTrafficPolicyOperation()),
    /** Gets information about a specified traffic policy instance. */
    getTrafficPolicyInstance: bindOperation(
      getTrafficPolicyInstanceOperation(),
    ),
    /** Gets the number of traffic policy instances that are associated with the current Amazon Web Services account. */
    getTrafficPolicyInstanceCount: bindOperation(
      getTrafficPolicyInstanceCountOperation(),
    ),
    /** Returns a paginated list of location objects and their CIDR blocks. This call returns one page. Use listCidrBlocksPages to read subsequent pages. */
    listCidrBlocks: bindOperation(listCidrBlocksOperationDefinition),
    /** Returns a paginated list of CIDR collections in the Amazon Web Services account (metadata only). This call returns one page. Use listCidrCollectionsPages to read subsequent pages. */
    listCidrCollections: bindOperation(listCidrCollectionsOperationDefinition),
    /** Returns a paginated list of CIDR locations for the given collection (metadata only, does not include CIDR blocks). This call returns one page. Use listCidrLocationsPages to read subsequent pages. */
    listCidrLocations: bindOperation(listCidrLocationsOperationDefinition),
    /** Retrieves a list of supported geographic locations. */
    listGeoLocations: bindOperation(listGeoLocationsOperation()),
    /** Retrieves a list of the health check sources that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthCheckSourcesPages to read subsequent pages. */
    listHealthCheckSources: bindOperation(
      listHealthCheckSourcesOperationDefinition,
    ),
    /** Retrieve a list of the health checks that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthChecksPages to read subsequent pages. */
    listHealthChecks: bindOperation(listHealthChecksOperationDefinition),
    /** Retrieves a list of the health checks that use a specified health check source. This call returns one page. Use listHealthChecksBySourcePages to read subsequent pages. */
    listHealthChecksBySource: bindOperation(
      listHealthChecksBySourceOperationDefinition,
    ),
    /** Lists the change batches in an Amazon Route 53 hosted zone. For each change batch, the response contains its change ID, the operation that submitted it, and when and by whom it was submitted. It also contains the request ID, the comment if there is one, and the number of changes. Use this list to review who changed the hosted zone and when. This call returns one page. Use listHostedZoneChangeBatchesPages to read subsequent pages. */
    listHostedZoneChangeBatches: bindOperation(
      listHostedZoneChangeBatchesOperationDefinition,
    ),
    /** Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account. The response includes a HostedZones child element for each hosted zone. This call returns one page. Use listHostedZonesPages to read subsequent pages. */
    listHostedZones: bindOperation(listHostedZonesOperationDefinition),
    /** Retrieves a list of your hosted zones in lexicographic order. The response includes a HostedZones child element for each hosted zone created by the current Amazon Web Services account. */
    listHostedZonesByName: bindOperation(listHostedZonesByNameOperation()),
    /** Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account or Amazon Web Services service owns the hosted zones. The HostedZoneOwner structure in the response contains one of the following values: This call returns one page. Use listHostedZonesByVPCPages to read subsequent pages. */
    listHostedZonesByVPC: bindOperation(
      listHostedZonesByVPCOperationDefinition,
    ),
    /** Lists the configurations for DNS query logging that are associated with the current Amazon Web Services account or the configuration that is associated with a specified hosted zone. This call returns one page. Use listQueryLoggingConfigsPages to read subsequent pages. */
    listQueryLoggingConfigs: bindOperation(
      listQueryLoggingConfigsOperationDefinition,
    ),
    /** Lists the individual changes in the change history of a hosted zone. Each entry is one change, with the full resource record set that the change wrote or deleted. To list only the changes to the resource record sets that have a specific name and type, specify RecordName and RecordType. Weighted, latency, and other resource record sets that have the same name and type appear as separate entries, each with its SetIdentifier. This call returns one page. Use listResourceRecordSetChangesPages to read subsequent pages. */
    listResourceRecordSetChanges: bindOperation(
      listResourceRecordSetChangesOperationDefinition,
    ),
    /** Lists the resource record set protections in a hosted zone. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listResourceRecordSetProtectionsPages to read subsequent pages. */
    listResourceRecordSetProtections: bindOperation(
      listResourceRecordSetProtectionsOperationDefinition,
    ),
    /** Lists the resource record sets in a specified hosted zone. */
    listResourceRecordSets: bindOperation(listResourceRecordSetsOperation()),
    /** Retrieves a list of the reusable delegation sets that are associated with the current Amazon Web Services account. */
    listReusableDelegationSets: bindOperation(
      listReusableDelegationSetsOperation(),
    ),
    /** Lists tags for one health check or hosted zone. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists tags for up to 10 health checks or hosted zones. */
    listTagsForResources: bindOperation(listTagsForResourcesOperation()),
    /** Gets information about the latest version for every traffic policy that is associated with the current Amazon Web Services account. Policies are listed in the order that they were created in. */
    listTrafficPolicies: bindOperation(listTrafficPoliciesOperation()),
    /** Gets information about the traffic policy instances that you created by using the current Amazon Web Services account. */
    listTrafficPolicyInstances: bindOperation(
      listTrafficPolicyInstancesOperation(),
    ),
    /** Gets information about the traffic policy instances that you created in a specified hosted zone. */
    listTrafficPolicyInstancesByHostedZone: bindOperation(
      listTrafficPolicyInstancesByHostedZoneOperation(),
    ),
    /** Gets information about the traffic policy instances that you created by using a specify traffic policy version. */
    listTrafficPolicyInstancesByPolicy: bindOperation(
      listTrafficPolicyInstancesByPolicyOperation(),
    ),
    /** Gets information about all of the versions for a specified traffic policy. */
    listTrafficPolicyVersions: bindOperation(
      listTrafficPolicyVersionsOperation(),
    ),
    /** Gets a list of the VPCs that were created by other accounts and that can be associated with a specified hosted zone because you've submitted one or more CreateVPCAssociationAuthorization requests. */
    listVPCAssociationAuthorizations: bindOperation(
      listVPCAssociationAuthorizationsOperation(),
    ),
    /** Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. */
    testDNSAnswer: bindOperation(testDNSAnswerOperation()),
    /** Updates an existing health check. Note that some values can't be updated. */
    updateHealthCheck: bindOperation(updateHealthCheckOperation()),
    /** Updates the comment for a specified hosted zone. */
    updateHostedZoneComment: bindOperation(updateHostedZoneCommentOperation()),
    /** Updates the features configuration for a hosted zone. This operation allows you to enable or disable specific features for your hosted zone, such as accelerated recovery and public DNS fallback. */
    updateHostedZoneFeatures: bindOperation(
      updateHostedZoneFeaturesOperation(),
    ),
    /** Changes the tier of a hosted zone. The tier determines which features the hosted zone includes and which optional features you can turn on. For pricing information, see Amazon Route 53 pricing on the AWS website. */
    updateHostedZoneTier: bindOperation(updateHostedZoneTierOperation()),
    /** Updates the comment for a specified traffic policy version. */
    updateTrafficPolicyComment: bindOperation(
      updateTrafficPolicyCommentOperation(),
    ),
    /** After you submit a UpdateTrafficPolicyInstance request, there's a brief delay while Route 53 creates the resource record sets that are specified in the traffic policy definition. Use GetTrafficPolicyInstance with the id of updated traffic policy instance confirm that the UpdateTrafficPolicyInstance request completed successfully. For more information, see the State response element. */
    updateTrafficPolicyInstance: bindOperation(
      updateTrafficPolicyInstanceOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCidrBlocksPages: bindOperationPages(listCidrBlocksOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCidrCollectionsPages: bindOperationPages(
      listCidrCollectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCidrLocationsPages: bindOperationPages(
      listCidrLocationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHealthCheckSourcesPages: bindOperationPages(
      listHealthCheckSourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHealthChecksPages: bindOperationPages(
      listHealthChecksOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHealthChecksBySourcePages: bindOperationPages(
      listHealthChecksBySourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHostedZoneChangeBatchesPages: bindOperationPages(
      listHostedZoneChangeBatchesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHostedZonesPages: bindOperationPages(
      listHostedZonesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHostedZonesByVPCPages: bindOperationPages(
      listHostedZonesByVPCOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueryLoggingConfigsPages: bindOperationPages(
      listQueryLoggingConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceRecordSetChangesPages: bindOperationPages(
      listResourceRecordSetChangesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceRecordSetProtectionsPages: bindOperationPages(
      listResourceRecordSetProtectionsOperationDefinition,
    ),
  };
});
