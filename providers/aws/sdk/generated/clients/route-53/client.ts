import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import * as AwsXml from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";
import { route53Service } from "./service.js";

const route53ErrorConcurrentModification = {
  name: "ConcurrentModification",
  retryable: null,
  schema: Schemas.ConcurrentModification,
};

const route53ErrorInvalidInput = {
  name: "InvalidInput",
  retryable: null,
  schema: Schemas.InvalidInput,
};

const route53ErrorInvalidKeySigningKeyStatus = {
  name: "InvalidKeySigningKeyStatus",
  retryable: null,
  schema: Schemas.InvalidKeySigningKeyStatus,
};

const route53ErrorInvalidKMSArn = {
  name: "InvalidKMSArn",
  retryable: null,
  schema: Schemas.InvalidKMSArn,
};

const route53ErrorInvalidSigningStatus = {
  name: "InvalidSigningStatus",
  retryable: null,
  schema: Schemas.InvalidSigningStatus,
};

const route53ErrorNoSuchKeySigningKey = {
  name: "NoSuchKeySigningKey",
  retryable: null,
  schema: Schemas.NoSuchKeySigningKey,
};

const route53ErrorConflictingDomainExists = {
  name: "ConflictingDomainExists",
  retryable: null,
  schema: Schemas.ConflictingDomainExists,
};

const route53ErrorInvalidVPCId = {
  name: "InvalidVPCId",
  retryable: null,
  schema: Schemas.InvalidVPCId,
};

const route53ErrorLimitsExceeded = {
  name: "LimitsExceeded",
  retryable: null,
  schema: Schemas.LimitsExceeded,
};

const route53ErrorNoSuchHostedZone = {
  name: "NoSuchHostedZone",
  retryable: null,
  schema: Schemas.NoSuchHostedZone,
};

const route53ErrorNotAuthorizedException = {
  name: "NotAuthorizedException",
  retryable: null,
  schema: Schemas.NotAuthorizedException,
};

const route53ErrorPriorRequestNotComplete = {
  name: "PriorRequestNotComplete",
  retryable: null,
  schema: Schemas.PriorRequestNotComplete,
};

const route53ErrorPublicZoneVPCAssociation = {
  name: "PublicZoneVPCAssociation",
  retryable: null,
  schema: Schemas.PublicZoneVPCAssociation,
};

const route53ErrorCidrBlockInUseException = {
  name: "CidrBlockInUseException",
  retryable: null,
  schema: Schemas.CidrBlockInUseException,
};

const route53ErrorCidrCollectionVersionMismatchException = {
  name: "CidrCollectionVersionMismatchException",
  retryable: null,
  schema: Schemas.CidrCollectionVersionMismatchException,
};

const route53ErrorNoSuchCidrCollectionException = {
  name: "NoSuchCidrCollectionException",
  retryable: null,
  schema: Schemas.NoSuchCidrCollectionException,
};

const route53ErrorInvalidChangeBatch = {
  name: "InvalidChangeBatch",
  retryable: null,
  schema: Schemas.InvalidChangeBatch,
};

const route53ErrorNoSuchHealthCheck = {
  name: "NoSuchHealthCheck",
  retryable: null,
  schema: Schemas.NoSuchHealthCheck,
};

const route53ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const route53ErrorCidrCollectionAlreadyExistsException = {
  name: "CidrCollectionAlreadyExistsException",
  retryable: null,
  schema: Schemas.CidrCollectionAlreadyExistsException,
};

const route53ErrorHealthCheckAlreadyExists = {
  name: "HealthCheckAlreadyExists",
  retryable: null,
  schema: Schemas.HealthCheckAlreadyExists,
};

const route53ErrorTooManyHealthChecks = {
  name: "TooManyHealthChecks",
  retryable: null,
  schema: Schemas.TooManyHealthChecks,
};

const route53ErrorDelegationSetNotAvailable = {
  name: "DelegationSetNotAvailable",
  retryable: null,
  schema: Schemas.DelegationSetNotAvailable,
};

const route53ErrorDelegationSetNotReusable = {
  name: "DelegationSetNotReusable",
  retryable: null,
  schema: Schemas.DelegationSetNotReusable,
};

const route53ErrorHostedZoneAlreadyExists = {
  name: "HostedZoneAlreadyExists",
  retryable: null,
  schema: Schemas.HostedZoneAlreadyExists,
};

const route53ErrorInvalidDomainName = {
  name: "InvalidDomainName",
  retryable: null,
  schema: Schemas.InvalidDomainName,
};

const route53ErrorNoSuchDelegationSet = {
  name: "NoSuchDelegationSet",
  retryable: null,
  schema: Schemas.NoSuchDelegationSet,
};

const route53ErrorTooManyHostedZones = {
  name: "TooManyHostedZones",
  retryable: null,
  schema: Schemas.TooManyHostedZones,
};

const route53ErrorInvalidArgument = {
  name: "InvalidArgument",
  retryable: null,
  schema: Schemas.InvalidArgument,
};

const route53ErrorInvalidKeySigningKeyName = {
  name: "InvalidKeySigningKeyName",
  retryable: null,
  schema: Schemas.InvalidKeySigningKeyName,
};

const route53ErrorKeySigningKeyAlreadyExists = {
  name: "KeySigningKeyAlreadyExists",
  retryable: null,
  schema: Schemas.KeySigningKeyAlreadyExists,
};

const route53ErrorTooManyKeySigningKeys = {
  name: "TooManyKeySigningKeys",
  retryable: null,
  schema: Schemas.TooManyKeySigningKeys,
};

const route53ErrorInsufficientCloudWatchLogsResourcePolicy = {
  name: "InsufficientCloudWatchLogsResourcePolicy",
  retryable: null,
  schema: Schemas.InsufficientCloudWatchLogsResourcePolicy,
};

const route53ErrorNoSuchCloudWatchLogsLogGroup = {
  name: "NoSuchCloudWatchLogsLogGroup",
  retryable: null,
  schema: Schemas.NoSuchCloudWatchLogsLogGroup,
};

const route53ErrorQueryLoggingConfigAlreadyExists = {
  name: "QueryLoggingConfigAlreadyExists",
  retryable: null,
  schema: Schemas.QueryLoggingConfigAlreadyExists,
};

const route53ErrorDelegationSetAlreadyCreated = {
  name: "DelegationSetAlreadyCreated",
  retryable: null,
  schema: Schemas.DelegationSetAlreadyCreated,
};

const route53ErrorDelegationSetAlreadyReusable = {
  name: "DelegationSetAlreadyReusable",
  retryable: null,
  schema: Schemas.DelegationSetAlreadyReusable,
};

const route53ErrorHostedZoneNotFound = {
  name: "HostedZoneNotFound",
  retryable: null,
  schema: Schemas.HostedZoneNotFound,
};

const route53ErrorInvalidTrafficPolicyDocument = {
  name: "InvalidTrafficPolicyDocument",
  retryable: null,
  schema: Schemas.InvalidTrafficPolicyDocument,
};

const route53ErrorTooManyTrafficPolicies = {
  name: "TooManyTrafficPolicies",
  retryable: null,
  schema: Schemas.TooManyTrafficPolicies,
};

const route53ErrorTrafficPolicyAlreadyExists = {
  name: "TrafficPolicyAlreadyExists",
  retryable: null,
  schema: Schemas.TrafficPolicyAlreadyExists,
};

const route53ErrorNoSuchTrafficPolicy = {
  name: "NoSuchTrafficPolicy",
  retryable: null,
  schema: Schemas.NoSuchTrafficPolicy,
};

const route53ErrorTooManyTrafficPolicyInstances = {
  name: "TooManyTrafficPolicyInstances",
  retryable: null,
  schema: Schemas.TooManyTrafficPolicyInstances,
};

const route53ErrorTrafficPolicyInstanceAlreadyExists = {
  name: "TrafficPolicyInstanceAlreadyExists",
  retryable: null,
  schema: Schemas.TrafficPolicyInstanceAlreadyExists,
};

const route53ErrorTooManyTrafficPolicyVersionsForCurrentPolicy = {
  name: "TooManyTrafficPolicyVersionsForCurrentPolicy",
  retryable: null,
  schema: Schemas.TooManyTrafficPolicyVersionsForCurrentPolicy,
};

const route53ErrorTooManyVPCAssociationAuthorizations = {
  name: "TooManyVPCAssociationAuthorizations",
  retryable: null,
  schema: Schemas.TooManyVPCAssociationAuthorizations,
};

const route53ErrorKeySigningKeyInParentDSRecord = {
  name: "KeySigningKeyInParentDSRecord",
  retryable: null,
  schema: Schemas.KeySigningKeyInParentDSRecord,
};

const route53ErrorKeySigningKeyInUse = {
  name: "KeySigningKeyInUse",
  retryable: null,
  schema: Schemas.KeySigningKeyInUse,
};

const route53ErrorCidrCollectionInUseException = {
  name: "CidrCollectionInUseException",
  retryable: null,
  schema: Schemas.CidrCollectionInUseException,
};

const route53ErrorHealthCheckInUse = {
  name: "HealthCheckInUse",
  retryable: null,
  schema: Schemas.HealthCheckInUse,
};

const route53ErrorHostedZoneNotEmpty = {
  name: "HostedZoneNotEmpty",
  retryable: null,
  schema: Schemas.HostedZoneNotEmpty,
};

const route53ErrorNoSuchQueryLoggingConfig = {
  name: "NoSuchQueryLoggingConfig",
  retryable: null,
  schema: Schemas.NoSuchQueryLoggingConfig,
};

const route53ErrorDelegationSetInUse = {
  name: "DelegationSetInUse",
  retryable: null,
  schema: Schemas.DelegationSetInUse,
};

const route53ErrorTrafficPolicyInUse = {
  name: "TrafficPolicyInUse",
  retryable: null,
  schema: Schemas.TrafficPolicyInUse,
};

const route53ErrorNoSuchTrafficPolicyInstance = {
  name: "NoSuchTrafficPolicyInstance",
  retryable: null,
  schema: Schemas.NoSuchTrafficPolicyInstance,
};

const route53ErrorVPCAssociationAuthorizationNotFound = {
  name: "VPCAssociationAuthorizationNotFound",
  retryable: null,
  schema: Schemas.VPCAssociationAuthorizationNotFound,
};

const route53ErrorDNSSECNotFound = {
  name: "DNSSECNotFound",
  retryable: null,
  schema: Schemas.DNSSECNotFound,
};

const route53ErrorLastVPCAssociation = {
  name: "LastVPCAssociation",
  retryable: null,
  schema: Schemas.LastVPCAssociation,
};

const route53ErrorVPCAssociationNotFound = {
  name: "VPCAssociationNotFound",
  retryable: null,
  schema: Schemas.VPCAssociationNotFound,
};

const route53ErrorHostedZonePartiallyDelegated = {
  name: "HostedZonePartiallyDelegated",
  retryable: null,
  schema: Schemas.HostedZonePartiallyDelegated,
};

const route53ErrorKeySigningKeyWithActiveStatusNotFound = {
  name: "KeySigningKeyWithActiveStatusNotFound",
  retryable: null,
  schema: Schemas.KeySigningKeyWithActiveStatusNotFound,
};

const route53ErrorNoSuchChange = {
  name: "NoSuchChange",
  retryable: null,
  schema: Schemas.NoSuchChange,
};

const route53ErrorNoSuchGeoLocation = {
  name: "NoSuchGeoLocation",
  retryable: null,
  schema: Schemas.NoSuchGeoLocation,
};

const route53ErrorIncompatibleVersion = {
  name: "IncompatibleVersion",
  retryable: null,
  schema: Schemas.IncompatibleVersion,
};

const route53ErrorHostedZoneNotPrivate = {
  name: "HostedZoneNotPrivate",
  retryable: null,
  schema: Schemas.HostedZoneNotPrivate,
};

const route53ErrorNoSuchCidrLocationException = {
  name: "NoSuchCidrLocationException",
  retryable: null,
  schema: Schemas.NoSuchCidrLocationException,
};

const route53ErrorInvalidPaginationToken = {
  name: "InvalidPaginationToken",
  retryable: null,
  schema: Schemas.InvalidPaginationToken,
};

const route53ErrorHealthCheckVersionMismatch = {
  name: "HealthCheckVersionMismatch",
  retryable: null,
  schema: Schemas.HealthCheckVersionMismatch,
};

const route53ErrorConflictingTypes = {
  name: "ConflictingTypes",
  retryable: null,
  schema: Schemas.ConflictingTypes,
};

const activateKeySigningKeyOperation = () =>
  ({
    name: "ActivateKeySigningKey",
    method: "POST",
    path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/activate",
    requestFields: {
      params: Schemas.ActivateKeySigningKeyRequest.mapFields(
        FxStruct.pick(["HostedZoneId", "Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ActivateKeySigningKeyRequest,
    output: AwsXml.awsRestXmlDocument(
      "ActivateKeySigningKeyResponse",
      Schemas.ActivateKeySigningKeyResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorInvalidSigningStatus,
      route53ErrorNoSuchKeySigningKey,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const associateVPCWithHostedZoneOperation = () =>
  ({
    name: "AssociateVPCWithHostedZone",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/associatevpc",
    requestFields: {
      params: Schemas.AssociateVPCWithHostedZoneRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.AssociateVPCWithHostedZoneRequest.mapFields(
          FxStruct.pick(["Comment", "VPC"]),
        ),
        Schemas.AssociateVPCWithHostedZoneRequest.xmlFields(["Comment", "VPC"]),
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
    input: Schemas.AssociateVPCWithHostedZoneRequest,
    output: AwsXml.awsRestXmlDocument(
      "AssociateVPCWithHostedZoneResponse",
      Schemas.AssociateVPCWithHostedZoneResponse,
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const changeCidrCollectionOperation = () =>
  ({
    name: "ChangeCidrCollection",
    method: "POST",
    path: "/2013-04-01/cidrcollection/:Id",
    requestFields: {
      params: Schemas.ChangeCidrCollectionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ChangeCidrCollectionRequest.mapFields(
          FxStruct.pick(["Changes", "CollectionVersion"]),
        ),
        Schemas.ChangeCidrCollectionRequest.xmlFields([
          "Changes",
          "CollectionVersion",
        ]),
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
    input: Schemas.ChangeCidrCollectionRequest,
    output: AwsXml.awsRestXmlDocument(
      "ChangeCidrCollectionResponse",
      Schemas.ChangeCidrCollectionResponse,
    ),
    errors: [
      route53ErrorCidrBlockInUseException,
      route53ErrorCidrCollectionVersionMismatchException,
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorLimitsExceeded,
      route53ErrorNoSuchCidrCollectionException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const changeResourceRecordSetsOperation = () =>
  ({
    name: "ChangeResourceRecordSets",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
    requestFields: {
      params: Schemas.ChangeResourceRecordSetsRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ChangeResourceRecordSetsRequest.mapFields(
          FxStruct.pick(["ChangeBatch"]),
        ),
        Schemas.ChangeResourceRecordSetsRequest.xmlFields(["ChangeBatch"]),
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
    input: Schemas.ChangeResourceRecordSetsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ChangeResourceRecordSetsResponse",
      Schemas.ChangeResourceRecordSetsResponse,
    ),
    errors: [
      route53ErrorInvalidChangeBatch,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const changeTagsForResourceOperation = () =>
  ({
    name: "ChangeTagsForResource",
    method: "POST",
    path: "/2013-04-01/tags/:ResourceType/:ResourceId",
    requestFields: {
      params: Schemas.ChangeTagsForResourceRequest.mapFields(
        FxStruct.pick(["ResourceId", "ResourceType"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ChangeTagsForResourceRequest.mapFields(
          FxStruct.pick(["RemoveTagKeys", "AddTags"]),
        ),
        Schemas.ChangeTagsForResourceRequest.xmlFields([
          "RemoveTagKeys",
          "AddTags",
        ]),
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
    input: Schemas.ChangeTagsForResourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorThrottlingException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createCidrCollectionOperation = () =>
  ({
    name: "CreateCidrCollection",
    method: "POST",
    path: "/2013-04-01/cidrcollection",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateCidrCollectionRequest.mapFields(
          FxStruct.pick(["CallerReference", "Name"]),
        ),
        Schemas.CreateCidrCollectionRequest.xmlFields([
          "CallerReference",
          "Name",
        ]),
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
    input: Schemas.CreateCidrCollectionRequest,
    output: Schemas.CreateCidrCollectionResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateCidrCollectionResponse",
            Schemas.CreateCidrCollectionResponse.xmlFields(["Collection"]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateCidrCollectionResponse.fields.Location,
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
            body: FxStruct.pick(value, ["Collection"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createHealthCheckOperation = () =>
  ({
    name: "CreateHealthCheck",
    method: "POST",
    path: "/2013-04-01/healthcheck",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateHealthCheckRequest.mapFields(
          FxStruct.pick(["CallerReference", "HealthCheckConfig"]),
        ),
        Schemas.CreateHealthCheckRequest.xmlFields([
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
    input: Schemas.CreateHealthCheckRequest,
    output: Schemas.CreateHealthCheckResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateHealthCheckResponse",
            Schemas.CreateHealthCheckResponse.xmlFields(["HealthCheck"]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateHealthCheckResponse.fields.Location,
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
            body: FxStruct.pick(value, ["HealthCheck"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createHostedZoneOperation = () =>
  ({
    name: "CreateHostedZone",
    method: "POST",
    path: "/2013-04-01/hostedzone",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateHostedZoneRequest.mapFields(
          FxStruct.pick([
            "DelegationSetId",
            "VPC",
            "CallerReference",
            "HostedZoneConfig",
            "Name",
          ]),
        ),
        Schemas.CreateHostedZoneRequest.xmlFields([
          "DelegationSetId",
          "VPC",
          "CallerReference",
          "HostedZoneConfig",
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
    input: Schemas.CreateHostedZoneRequest,
    output: Schemas.CreateHostedZoneResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateHostedZoneResponse",
            Schemas.CreateHostedZoneResponse.xmlFields([
              "HostedZone",
              "ChangeInfo",
              "DelegationSet",
              "VPC",
            ]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateHostedZoneResponse.fields.Location,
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
            body: FxStruct.pick(value, [
              "HostedZone",
              "ChangeInfo",
              "DelegationSet",
              "VPC",
            ]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createKeySigningKeyOperation = () =>
  ({
    name: "CreateKeySigningKey",
    method: "POST",
    path: "/2013-04-01/keysigningkey",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateKeySigningKeyRequest.mapFields(
          FxStruct.pick([
            "KeyManagementServiceArn",
            "Status",
            "HostedZoneId",
            "CallerReference",
            "Name",
          ]),
        ),
        Schemas.CreateKeySigningKeyRequest.xmlFields([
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
    input: Schemas.CreateKeySigningKeyRequest,
    output: Schemas.CreateKeySigningKeyResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateKeySigningKeyResponse",
            Schemas.CreateKeySigningKeyResponse.xmlFields([
              "ChangeInfo",
              "KeySigningKey",
            ]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateKeySigningKeyResponse.fields.Location,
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
            body: FxStruct.pick(value, ["ChangeInfo", "KeySigningKey"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createQueryLoggingConfigOperation = () =>
  ({
    name: "CreateQueryLoggingConfig",
    method: "POST",
    path: "/2013-04-01/queryloggingconfig",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateQueryLoggingConfigRequest.mapFields(
          FxStruct.pick(["CloudWatchLogsLogGroupArn", "HostedZoneId"]),
        ),
        Schemas.CreateQueryLoggingConfigRequest.xmlFields([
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
    input: Schemas.CreateQueryLoggingConfigRequest,
    output: Schemas.CreateQueryLoggingConfigResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateQueryLoggingConfigResponse",
            Schemas.CreateQueryLoggingConfigResponse.xmlFields([
              "QueryLoggingConfig",
            ]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateQueryLoggingConfigResponse.fields.Location,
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
            body: FxStruct.pick(value, ["QueryLoggingConfig"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createReusableDelegationSetOperation = () =>
  ({
    name: "CreateReusableDelegationSet",
    method: "POST",
    path: "/2013-04-01/delegationset",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateReusableDelegationSetRequest.mapFields(
          FxStruct.pick(["HostedZoneId", "CallerReference"]),
        ),
        Schemas.CreateReusableDelegationSetRequest.xmlFields([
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
    input: Schemas.CreateReusableDelegationSetRequest,
    output: Schemas.CreateReusableDelegationSetResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateReusableDelegationSetResponse",
            Schemas.CreateReusableDelegationSetResponse.xmlFields([
              "DelegationSet",
            ]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateReusableDelegationSetResponse.fields.Location,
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
            body: FxStruct.pick(value, ["DelegationSet"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createTrafficPolicyOperation = () =>
  ({
    name: "CreateTrafficPolicy",
    method: "POST",
    path: "/2013-04-01/trafficpolicy",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateTrafficPolicyRequest.mapFields(
          FxStruct.pick(["Comment", "Document", "Name"]),
        ),
        Schemas.CreateTrafficPolicyRequest.xmlFields([
          "Comment",
          "Document",
          "Name",
        ]),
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
    input: Schemas.CreateTrafficPolicyRequest,
    output: Schemas.CreateTrafficPolicyResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateTrafficPolicyResponse",
            Schemas.CreateTrafficPolicyResponse.xmlFields(["TrafficPolicy"]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateTrafficPolicyResponse.fields.Location,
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
            body: FxStruct.pick(value, ["TrafficPolicy"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createTrafficPolicyInstanceOperation = () =>
  ({
    name: "CreateTrafficPolicyInstance",
    method: "POST",
    path: "/2013-04-01/trafficpolicyinstance",
    requestFields: {
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateTrafficPolicyInstanceRequest.mapFields(
          FxStruct.pick([
            "TrafficPolicyId",
            "HostedZoneId",
            "TTL",
            "TrafficPolicyVersion",
            "Name",
          ]),
        ),
        Schemas.CreateTrafficPolicyInstanceRequest.xmlFields([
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
    input: Schemas.CreateTrafficPolicyInstanceRequest,
    output: Schemas.CreateTrafficPolicyInstanceResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateTrafficPolicyInstanceResponse",
            Schemas.CreateTrafficPolicyInstanceResponse.xmlFields([
              "TrafficPolicyInstance",
            ]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateTrafficPolicyInstanceResponse.fields.Location,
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
            body: FxStruct.pick(value, ["TrafficPolicyInstance"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createTrafficPolicyVersionOperation = () =>
  ({
    name: "CreateTrafficPolicyVersion",
    method: "POST",
    path: "/2013-04-01/trafficpolicy/:Id",
    requestFields: {
      params: Schemas.CreateTrafficPolicyVersionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateTrafficPolicyVersionRequest.mapFields(
          FxStruct.pick(["Comment", "Document"]),
        ),
        Schemas.CreateTrafficPolicyVersionRequest.xmlFields([
          "Comment",
          "Document",
        ]),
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
    input: Schemas.CreateTrafficPolicyVersionRequest,
    output: Schemas.CreateTrafficPolicyVersionResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: AwsXml.awsRestXmlDocument(
            "CreateTrafficPolicyVersionResponse",
            Schemas.CreateTrafficPolicyVersionResponse.xmlFields([
              "TrafficPolicy",
            ]),
          ),
          headers: {
            location: FxSchema.toCodecStringTree(
              Schemas.CreateTrafficPolicyVersionResponse.fields.Location,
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
            body: FxStruct.pick(value, ["TrafficPolicy"]),
            headers: FxStruct.renameKeys(value, {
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const createVPCAssociationAuthorizationOperation = () =>
  ({
    name: "CreateVPCAssociationAuthorization",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
    requestFields: {
      params: Schemas.CreateVPCAssociationAuthorizationRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.CreateVPCAssociationAuthorizationRequest.mapFields(
          FxStruct.pick(["VPC"]),
        ),
        Schemas.CreateVPCAssociationAuthorizationRequest.xmlFields(["VPC"]),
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
    input: Schemas.CreateVPCAssociationAuthorizationRequest,
    output: AwsXml.awsRestXmlDocument(
      "CreateVPCAssociationAuthorizationResponse",
      Schemas.CreateVPCAssociationAuthorizationResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorNoSuchHostedZone,
      route53ErrorTooManyVPCAssociationAuthorizations,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deactivateKeySigningKeyOperation = () =>
  ({
    name: "DeactivateKeySigningKey",
    method: "POST",
    path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/deactivate",
    requestFields: {
      params: Schemas.DeactivateKeySigningKeyRequest.mapFields(
        FxStruct.pick(["HostedZoneId", "Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DeactivateKeySigningKeyRequest,
    output: AwsXml.awsRestXmlDocument(
      "DeactivateKeySigningKeyResponse",
      Schemas.DeactivateKeySigningKeyResponse,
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteCidrCollectionOperation = () =>
  ({
    name: "DeleteCidrCollection",
    method: "DELETE",
    path: "/2013-04-01/cidrcollection/:Id",
    requestFields: {
      params: Schemas.DeleteCidrCollectionRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteCidrCollectionRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorCidrCollectionInUseException,
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchCidrCollectionException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteHealthCheckOperation = () =>
  ({
    name: "DeleteHealthCheck",
    method: "DELETE",
    path: "/2013-04-01/healthcheck/:HealthCheckId",
    requestFields: {
      params: Schemas.DeleteHealthCheckRequest.mapFields(
        FxStruct.pick(["HealthCheckId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteHealthCheckRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorHealthCheckInUse,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteHostedZoneOperation = () =>
  ({
    name: "DeleteHostedZone",
    method: "DELETE",
    path: "/2013-04-01/hostedzone/:Id",
    requestFields: {
      params: Schemas.DeleteHostedZoneRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DeleteHostedZoneRequest,
    output: AwsXml.awsRestXmlDocument(
      "DeleteHostedZoneResponse",
      Schemas.DeleteHostedZoneResponse,
    ),
    errors: [
      route53ErrorHostedZoneNotEmpty,
      route53ErrorInvalidDomainName,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteKeySigningKeyOperation = () =>
  ({
    name: "DeleteKeySigningKey",
    method: "DELETE",
    path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name",
    requestFields: {
      params: Schemas.DeleteKeySigningKeyRequest.mapFields(
        FxStruct.pick(["HostedZoneId", "Name"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DeleteKeySigningKeyRequest,
    output: AwsXml.awsRestXmlDocument(
      "DeleteKeySigningKeyResponse",
      Schemas.DeleteKeySigningKeyResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidKeySigningKeyStatus,
      route53ErrorInvalidKMSArn,
      route53ErrorInvalidSigningStatus,
      route53ErrorNoSuchKeySigningKey,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteQueryLoggingConfigOperation = () =>
  ({
    name: "DeleteQueryLoggingConfig",
    method: "DELETE",
    path: "/2013-04-01/queryloggingconfig/:Id",
    requestFields: {
      params: Schemas.DeleteQueryLoggingConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteQueryLoggingConfigRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchQueryLoggingConfig,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteReusableDelegationSetOperation = () =>
  ({
    name: "DeleteReusableDelegationSet",
    method: "DELETE",
    path: "/2013-04-01/delegationset/:Id",
    requestFields: {
      params: Schemas.DeleteReusableDelegationSetRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteReusableDelegationSetRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorDelegationSetInUse,
      route53ErrorDelegationSetNotReusable,
      route53ErrorInvalidInput,
      route53ErrorNoSuchDelegationSet,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteTrafficPolicyOperation = () =>
  ({
    name: "DeleteTrafficPolicy",
    method: "DELETE",
    path: "/2013-04-01/trafficpolicy/:Id/:Version",
    requestFields: {
      params: Schemas.DeleteTrafficPolicyRequest.mapFields(
        FxStruct.pick(["Version", "Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteTrafficPolicyRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorTrafficPolicyInUse,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteTrafficPolicyInstanceOperation = () =>
  ({
    name: "DeleteTrafficPolicyInstance",
    method: "DELETE",
    path: "/2013-04-01/trafficpolicyinstance/:Id",
    requestFields: {
      params: Schemas.DeleteTrafficPolicyInstanceRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "empty",
      status: 200,
    },
    input: Schemas.DeleteTrafficPolicyInstanceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicyInstance,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const deleteVPCAssociationAuthorizationOperation = () =>
  ({
    name: "DeleteVPCAssociationAuthorization",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/deauthorizevpcassociation",
    requestFields: {
      params: Schemas.DeleteVPCAssociationAuthorizationRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.DeleteVPCAssociationAuthorizationRequest.mapFields(
          FxStruct.pick(["VPC"]),
        ),
        Schemas.DeleteVPCAssociationAuthorizationRequest.xmlFields(["VPC"]),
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
    input: Schemas.DeleteVPCAssociationAuthorizationRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorNoSuchHostedZone,
      route53ErrorVPCAssociationAuthorizationNotFound,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const disableHostedZoneDNSSECOperation = () =>
  ({
    name: "DisableHostedZoneDNSSEC",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/disable-dnssec",
    requestFields: {
      params: Schemas.DisableHostedZoneDNSSECRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.DisableHostedZoneDNSSECRequest,
    output: AwsXml.awsRestXmlDocument(
      "DisableHostedZoneDNSSECResponse",
      Schemas.DisableHostedZoneDNSSECResponse,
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const disassociateVPCFromHostedZoneOperation = () =>
  ({
    name: "DisassociateVPCFromHostedZone",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/disassociatevpc",
    requestFields: {
      params: Schemas.DisassociateVPCFromHostedZoneRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.DisassociateVPCFromHostedZoneRequest.mapFields(
          FxStruct.pick(["Comment", "VPC"]),
        ),
        Schemas.DisassociateVPCFromHostedZoneRequest.xmlFields([
          "Comment",
          "VPC",
        ]),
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
    input: Schemas.DisassociateVPCFromHostedZoneRequest,
    output: AwsXml.awsRestXmlDocument(
      "DisassociateVPCFromHostedZoneResponse",
      Schemas.DisassociateVPCFromHostedZoneResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidVPCId,
      route53ErrorLastVPCAssociation,
      route53ErrorNoSuchHostedZone,
      route53ErrorVPCAssociationNotFound,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const enableHostedZoneDNSSECOperation = () =>
  ({
    name: "EnableHostedZoneDNSSEC",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/enable-dnssec",
    requestFields: {
      params: Schemas.EnableHostedZoneDNSSECRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.EnableHostedZoneDNSSECRequest,
    output: AwsXml.awsRestXmlDocument(
      "EnableHostedZoneDNSSECResponse",
      Schemas.EnableHostedZoneDNSSECResponse,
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
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getAccountLimitOperation = () =>
  ({
    name: "GetAccountLimit",
    method: "GET",
    path: "/2013-04-01/accountlimit/:Type",
    requestFields: {
      params: Schemas.GetAccountLimitRequest.mapFields(FxStruct.pick(["Type"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetAccountLimitRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetAccountLimitResponse",
      Schemas.GetAccountLimitResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getChangeOperation = () =>
  ({
    name: "GetChange",
    method: "GET",
    path: "/2013-04-01/change/:Id",
    requestFields: {
      params: Schemas.GetChangeRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetChangeRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetChangeResponse",
      Schemas.GetChangeResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchChange],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
    input: Schemas.GetCheckerIpRangesRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetCheckerIpRangesResponse",
      Schemas.GetCheckerIpRangesResponse,
    ),
    errors: [],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getDNSSECOperation = () =>
  ({
    name: "GetDNSSEC",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/dnssec",
    requestFields: {
      params: Schemas.GetDNSSECRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetDNSSECRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetDNSSECResponse",
      Schemas.GetDNSSECResponse,
    ),
    errors: [
      route53ErrorInvalidArgument,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getGeoLocationOperation = () =>
  ({
    name: "GetGeoLocation",
    method: "GET",
    path: "/2013-04-01/geolocation",
    requestFields: {
      query: Schemas.GetGeoLocationRequest.mapFields(
        FxStruct.pick(["ContinentCode", "CountryCode", "SubdivisionCode"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.GetGeoLocationRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetGeoLocationResponse",
      Schemas.GetGeoLocationResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchGeoLocation],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckOperation = () =>
  ({
    name: "GetHealthCheck",
    method: "GET",
    path: "/2013-04-01/healthcheck/:HealthCheckId",
    requestFields: {
      params: Schemas.GetHealthCheckRequest.mapFields(
        FxStruct.pick(["HealthCheckId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetHealthCheckRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHealthCheckResponse",
      Schemas.GetHealthCheckResponse,
    ),
    errors: [
      route53ErrorIncompatibleVersion,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
    input: Schemas.GetHealthCheckCountRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHealthCheckCountResponse",
      Schemas.GetHealthCheckCountResponse,
    ),
    errors: [],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckLastFailureReasonOperation = () =>
  ({
    name: "GetHealthCheckLastFailureReason",
    method: "GET",
    path: "/2013-04-01/healthcheck/:HealthCheckId/lastfailurereason",
    requestFields: {
      params: Schemas.GetHealthCheckLastFailureReasonRequest.mapFields(
        FxStruct.pick(["HealthCheckId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetHealthCheckLastFailureReasonRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHealthCheckLastFailureReasonResponse",
      Schemas.GetHealthCheckLastFailureReasonResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHealthCheck],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getHealthCheckStatusOperation = () =>
  ({
    name: "GetHealthCheckStatus",
    method: "GET",
    path: "/2013-04-01/healthcheck/:HealthCheckId/status",
    requestFields: {
      params: Schemas.GetHealthCheckStatusRequest.mapFields(
        FxStruct.pick(["HealthCheckId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetHealthCheckStatusRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHealthCheckStatusResponse",
      Schemas.GetHealthCheckStatusResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHealthCheck],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getHostedZoneOperation = () =>
  ({
    name: "GetHostedZone",
    method: "GET",
    path: "/2013-04-01/hostedzone/:Id",
    requestFields: {
      params: Schemas.GetHostedZoneRequest.mapFields(FxStruct.pick(["Id"])),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetHostedZoneRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHostedZoneResponse",
      Schemas.GetHostedZoneResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHostedZone],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
    input: Schemas.GetHostedZoneCountRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHostedZoneCountResponse",
      Schemas.GetHostedZoneCountResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getHostedZoneLimitOperation = () =>
  ({
    name: "GetHostedZoneLimit",
    method: "GET",
    path: "/2013-04-01/hostedzonelimit/:HostedZoneId/:Type",
    requestFields: {
      params: Schemas.GetHostedZoneLimitRequest.mapFields(
        FxStruct.pick(["Type", "HostedZoneId"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetHostedZoneLimitRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetHostedZoneLimitResponse",
      Schemas.GetHostedZoneLimitResponse,
    ),
    errors: [
      route53ErrorHostedZoneNotPrivate,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getQueryLoggingConfigOperation = () =>
  ({
    name: "GetQueryLoggingConfig",
    method: "GET",
    path: "/2013-04-01/queryloggingconfig/:Id",
    requestFields: {
      params: Schemas.GetQueryLoggingConfigRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetQueryLoggingConfigRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetQueryLoggingConfigResponse",
      Schemas.GetQueryLoggingConfigResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchQueryLoggingConfig],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getReusableDelegationSetOperation = () =>
  ({
    name: "GetReusableDelegationSet",
    method: "GET",
    path: "/2013-04-01/delegationset/:Id",
    requestFields: {
      params: Schemas.GetReusableDelegationSetRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetReusableDelegationSetRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetReusableDelegationSetResponse",
      Schemas.GetReusableDelegationSetResponse,
    ),
    errors: [
      route53ErrorDelegationSetNotReusable,
      route53ErrorInvalidInput,
      route53ErrorNoSuchDelegationSet,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getReusableDelegationSetLimitOperation = () =>
  ({
    name: "GetReusableDelegationSetLimit",
    method: "GET",
    path: "/2013-04-01/reusabledelegationsetlimit/:DelegationSetId/:Type",
    requestFields: {
      params: Schemas.GetReusableDelegationSetLimitRequest.mapFields(
        FxStruct.pick(["DelegationSetId", "Type"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetReusableDelegationSetLimitRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetReusableDelegationSetLimitResponse",
      Schemas.GetReusableDelegationSetLimitResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchDelegationSet],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getTrafficPolicyOperation = () =>
  ({
    name: "GetTrafficPolicy",
    method: "GET",
    path: "/2013-04-01/trafficpolicy/:Id/:Version",
    requestFields: {
      params: Schemas.GetTrafficPolicyRequest.mapFields(
        FxStruct.pick(["Version", "Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetTrafficPolicyRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetTrafficPolicyResponse",
      Schemas.GetTrafficPolicyResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicy],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const getTrafficPolicyInstanceOperation = () =>
  ({
    name: "GetTrafficPolicyInstance",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstance/:Id",
    requestFields: {
      params: Schemas.GetTrafficPolicyInstanceRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.GetTrafficPolicyInstanceRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetTrafficPolicyInstanceResponse",
      Schemas.GetTrafficPolicyInstanceResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicyInstance],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
    input: Schemas.GetTrafficPolicyInstanceCountRequest,
    output: AwsXml.awsRestXmlDocument(
      "GetTrafficPolicyInstanceCountResponse",
      Schemas.GetTrafficPolicyInstanceCountResponse,
    ),
    errors: [],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
      params: Schemas.ListCidrBlocksRequest.mapFields(
        FxStruct.pick(["CollectionId"]),
      ),
      query: Schemas.ListCidrBlocksRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults", "LocationName"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListCidrBlocksRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListCidrBlocksResponse",
      Schemas.ListCidrBlocksResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchCidrCollectionException,
      route53ErrorNoSuchCidrLocationException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
      query: Schemas.ListCidrCollectionsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListCidrCollectionsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListCidrCollectionsResponse",
      Schemas.ListCidrCollectionsResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
      params: Schemas.ListCidrLocationsRequest.mapFields(
        FxStruct.pick(["CollectionId"]),
      ),
      query: Schemas.ListCidrLocationsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListCidrLocationsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListCidrLocationsResponse",
      Schemas.ListCidrLocationsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchCidrCollectionException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listGeoLocationsOperation = () =>
  ({
    name: "ListGeoLocations",
    method: "GET",
    path: "/2013-04-01/geolocations",
    requestFields: {
      query: Schemas.ListGeoLocationsRequest.mapFields(
        FxStruct.pick([
          "StartContinentCode",
          "StartCountryCode",
          "MaxItems",
          "StartSubdivisionCode",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListGeoLocationsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListGeoLocationsResponse",
      Schemas.ListGeoLocationsResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
      query: Schemas.ListHealthChecksRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListHealthChecksRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListHealthChecksResponse",
      Schemas.ListHealthChecksResponse,
    ),
    errors: [route53ErrorIncompatibleVersion, route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
      query: Schemas.ListHostedZonesRequest.mapFields(
        FxStruct.pick([
          "DelegationSetId",
          "HostedZoneType",
          "Marker",
          "MaxItems",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListHostedZonesRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListHostedZonesResponse",
      Schemas.ListHostedZonesResponse,
    ),
    errors: [
      route53ErrorDelegationSetNotReusable,
      route53ErrorInvalidInput,
      route53ErrorNoSuchDelegationSet,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listHostedZonesByNameOperation = () =>
  ({
    name: "ListHostedZonesByName",
    method: "GET",
    path: "/2013-04-01/hostedzonesbyname",
    requestFields: {
      query: Schemas.ListHostedZonesByNameRequest.mapFields(
        FxStruct.pick(["HostedZoneId", "MaxItems", "DNSName"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListHostedZonesByNameRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListHostedZonesByNameResponse",
      Schemas.ListHostedZonesByNameResponse,
    ),
    errors: [route53ErrorInvalidDomainName, route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listHostedZonesByVPCOperation = () =>
  ({
    name: "ListHostedZonesByVPC",
    method: "GET",
    path: "/2013-04-01/hostedzonesbyvpc",
    requestFields: {
      query: Schemas.ListHostedZonesByVPCRequest.mapFields(
        FxStruct.pick(["VPCRegion", "NextToken", "VPCId", "MaxItems"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListHostedZonesByVPCRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListHostedZonesByVPCResponse",
      Schemas.ListHostedZonesByVPCResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorInvalidPaginationToken],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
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
      query: Schemas.ListQueryLoggingConfigsRequest.mapFields(
        FxStruct.pick(["NextToken", "HostedZoneId", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListQueryLoggingConfigsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListQueryLoggingConfigsResponse",
      Schemas.ListQueryLoggingConfigsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listResourceRecordSetsOperation = () =>
  ({
    name: "ListResourceRecordSets",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
    requestFields: {
      params: Schemas.ListResourceRecordSetsRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      query: Schemas.ListResourceRecordSetsRequest.mapFields(
        FxStruct.pick([
          "StartRecordType",
          "StartRecordIdentifier",
          "MaxItems",
          "StartRecordName",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListResourceRecordSetsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListResourceRecordSetsResponse",
      Schemas.ListResourceRecordSetsResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHostedZone],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listReusableDelegationSetsOperation = () =>
  ({
    name: "ListReusableDelegationSets",
    method: "GET",
    path: "/2013-04-01/delegationset",
    requestFields: {
      query: Schemas.ListReusableDelegationSetsRequest.mapFields(
        FxStruct.pick(["Marker", "MaxItems"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListReusableDelegationSetsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListReusableDelegationSetsResponse",
      Schemas.ListReusableDelegationSetsResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/2013-04-01/tags/:ResourceType/:ResourceId",
    requestFields: {
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["ResourceId", "ResourceType"]),
      ),
    },
    restXml: {
      query: {},
      successBody: "application/xml",
      status: 200,
    },
    input: Schemas.ListTagsForResourceRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTagsForResourceResponse",
      Schemas.ListTagsForResourceResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorThrottlingException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTagsForResourcesOperation = () =>
  ({
    name: "ListTagsForResources",
    method: "POST",
    path: "/2013-04-01/tags/:ResourceType",
    requestFields: {
      params: Schemas.ListTagsForResourcesRequest.mapFields(
        FxStruct.pick(["ResourceType"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.ListTagsForResourcesRequest.mapFields(
          FxStruct.pick(["ResourceIds"]),
        ),
        Schemas.ListTagsForResourcesRequest.xmlFields(["ResourceIds"]),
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
    input: Schemas.ListTagsForResourcesRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTagsForResourcesResponse",
      Schemas.ListTagsForResourcesResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
      route53ErrorThrottlingException,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPoliciesOperation = () =>
  ({
    name: "ListTrafficPolicies",
    method: "GET",
    path: "/2013-04-01/trafficpolicies",
    requestFields: {
      query: Schemas.ListTrafficPoliciesRequest.mapFields(
        FxStruct.pick(["TrafficPolicyIdMarker", "MaxItems"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListTrafficPoliciesRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTrafficPoliciesResponse",
      Schemas.ListTrafficPoliciesResponse,
    ),
    errors: [route53ErrorInvalidInput],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyInstancesOperation = () =>
  ({
    name: "ListTrafficPolicyInstances",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstances",
    requestFields: {
      query: Schemas.ListTrafficPolicyInstancesRequest.mapFields(
        FxStruct.pick([
          "TrafficPolicyInstanceNameMarker",
          "TrafficPolicyInstanceTypeMarker",
          "HostedZoneIdMarker",
          "MaxItems",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListTrafficPolicyInstancesRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTrafficPolicyInstancesResponse",
      Schemas.ListTrafficPolicyInstancesResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicyInstance],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyInstancesByHostedZoneOperation = () =>
  ({
    name: "ListTrafficPolicyInstancesByHostedZone",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstances/hostedzone",
    requestFields: {
      query: Schemas.ListTrafficPolicyInstancesByHostedZoneRequest.mapFields(
        FxStruct.pick([
          "TrafficPolicyInstanceNameMarker",
          "HostedZoneId",
          "TrafficPolicyInstanceTypeMarker",
          "MaxItems",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListTrafficPolicyInstancesByHostedZoneRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTrafficPolicyInstancesByHostedZoneResponse",
      Schemas.ListTrafficPolicyInstancesByHostedZoneResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorNoSuchTrafficPolicyInstance,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyInstancesByPolicyOperation = () =>
  ({
    name: "ListTrafficPolicyInstancesByPolicy",
    method: "GET",
    path: "/2013-04-01/trafficpolicyinstances/trafficpolicy",
    requestFields: {
      query: Schemas.ListTrafficPolicyInstancesByPolicyRequest.mapFields(
        FxStruct.pick([
          "TrafficPolicyInstanceNameMarker",
          "TrafficPolicyId",
          "TrafficPolicyInstanceTypeMarker",
          "HostedZoneIdMarker",
          "MaxItems",
          "TrafficPolicyVersion",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListTrafficPolicyInstancesByPolicyRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTrafficPolicyInstancesByPolicyResponse",
      Schemas.ListTrafficPolicyInstancesByPolicyResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorNoSuchTrafficPolicyInstance,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listTrafficPolicyVersionsOperation = () =>
  ({
    name: "ListTrafficPolicyVersions",
    method: "GET",
    path: "/2013-04-01/trafficpolicies/:Id/versions",
    requestFields: {
      params: Schemas.ListTrafficPolicyVersionsRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      query: Schemas.ListTrafficPolicyVersionsRequest.mapFields(
        FxStruct.pick(["TrafficPolicyVersionMarker", "MaxItems"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListTrafficPolicyVersionsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListTrafficPolicyVersionsResponse",
      Schemas.ListTrafficPolicyVersionsResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchTrafficPolicy],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const listVPCAssociationAuthorizationsOperation = () =>
  ({
    name: "ListVPCAssociationAuthorizations",
    method: "GET",
    path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
    requestFields: {
      params: Schemas.ListVPCAssociationAuthorizationsRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      query: Schemas.ListVPCAssociationAuthorizationsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.ListVPCAssociationAuthorizationsRequest,
    output: AwsXml.awsRestXmlDocument(
      "ListVPCAssociationAuthorizationsResponse",
      Schemas.ListVPCAssociationAuthorizationsResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorInvalidPaginationToken,
      route53ErrorNoSuchHostedZone,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const testDNSAnswerOperation = () =>
  ({
    name: "TestDNSAnswer",
    method: "GET",
    path: "/2013-04-01/testdnsanswer",
    requestFields: {
      query: Schemas.TestDNSAnswerRequest.mapFields(
        FxStruct.pick([
          "RecordName",
          "EDNS0ClientSubnetIP",
          "RecordType",
          "HostedZoneId",
          "ResolverIP",
          "EDNS0ClientSubnetMask",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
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
    input: Schemas.TestDNSAnswerRequest,
    output: AwsXml.awsRestXmlDocument(
      "TestDNSAnswerResponse",
      Schemas.TestDNSAnswerResponse,
    ),
    errors: [route53ErrorInvalidInput, route53ErrorNoSuchHostedZone],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateHealthCheckOperation = () =>
  ({
    name: "UpdateHealthCheck",
    method: "POST",
    path: "/2013-04-01/healthcheck/:HealthCheckId",
    requestFields: {
      params: Schemas.UpdateHealthCheckRequest.mapFields(
        FxStruct.pick(["HealthCheckId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateHealthCheckRequest.mapFields(
          FxStruct.pick([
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
        ),
        Schemas.UpdateHealthCheckRequest.xmlFields([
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
    input: Schemas.UpdateHealthCheckRequest,
    output: AwsXml.awsRestXmlDocument(
      "UpdateHealthCheckResponse",
      Schemas.UpdateHealthCheckResponse,
    ),
    errors: [
      route53ErrorHealthCheckVersionMismatch,
      route53ErrorInvalidInput,
      route53ErrorNoSuchHealthCheck,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateHostedZoneCommentOperation = () =>
  ({
    name: "UpdateHostedZoneComment",
    method: "POST",
    path: "/2013-04-01/hostedzone/:Id",
    requestFields: {
      params: Schemas.UpdateHostedZoneCommentRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateHostedZoneCommentRequest.mapFields(
          FxStruct.pick(["Comment"]),
        ),
        Schemas.UpdateHostedZoneCommentRequest.xmlFields(["Comment"]),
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
    input: Schemas.UpdateHostedZoneCommentRequest,
    output: AwsXml.awsRestXmlDocument(
      "UpdateHostedZoneCommentResponse",
      Schemas.UpdateHostedZoneCommentResponse,
    ),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateHostedZoneFeaturesOperation = () =>
  ({
    name: "UpdateHostedZoneFeatures",
    method: "POST",
    path: "/2013-04-01/hostedzone/:HostedZoneId/features",
    requestFields: {
      params: Schemas.UpdateHostedZoneFeaturesRequest.mapFields(
        FxStruct.pick(["HostedZoneId"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateHostedZoneFeaturesRequest.mapFields(
          FxStruct.pick(["EnableAcceleratedRecovery"]),
        ),
        Schemas.UpdateHostedZoneFeaturesRequest.xmlFields([
          "EnableAcceleratedRecovery",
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
    input: Schemas.UpdateHostedZoneFeaturesRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      route53ErrorInvalidInput,
      route53ErrorLimitsExceeded,
      route53ErrorNoSuchHostedZone,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateTrafficPolicyCommentOperation = () =>
  ({
    name: "UpdateTrafficPolicyComment",
    method: "POST",
    path: "/2013-04-01/trafficpolicy/:Id/:Version",
    requestFields: {
      params: Schemas.UpdateTrafficPolicyCommentRequest.mapFields(
        FxStruct.pick(["Version", "Id"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateTrafficPolicyCommentRequest.mapFields(
          FxStruct.pick(["Comment"]),
        ),
        Schemas.UpdateTrafficPolicyCommentRequest.xmlFields(["Comment"]),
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
    input: Schemas.UpdateTrafficPolicyCommentRequest,
    output: AwsXml.awsRestXmlDocument(
      "UpdateTrafficPolicyCommentResponse",
      Schemas.UpdateTrafficPolicyCommentResponse,
    ),
    errors: [
      route53ErrorConcurrentModification,
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

const updateTrafficPolicyInstanceOperation = () =>
  ({
    name: "UpdateTrafficPolicyInstance",
    method: "POST",
    path: "/2013-04-01/trafficpolicyinstance/:Id",
    requestFields: {
      params: Schemas.UpdateTrafficPolicyInstanceRequest.mapFields(
        FxStruct.pick(["Id"]),
      ),
      payload: AwsXml.awsRestXmlRequest(
        Schemas.UpdateTrafficPolicyInstanceRequest.mapFields(
          FxStruct.pick(["TrafficPolicyId", "TTL", "TrafficPolicyVersion"]),
        ),
        Schemas.UpdateTrafficPolicyInstanceRequest.xmlFields([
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
    input: Schemas.UpdateTrafficPolicyInstanceRequest,
    output: AwsXml.awsRestXmlDocument(
      "UpdateTrafficPolicyInstanceResponse",
      Schemas.UpdateTrafficPolicyInstanceResponse,
    ),
    errors: [
      route53ErrorConflictingTypes,
      route53ErrorInvalidInput,
      route53ErrorNoSuchTrafficPolicy,
      route53ErrorNoSuchTrafficPolicyInstance,
      route53ErrorPriorRequestNotComplete,
    ],
    readErrorDocument: AwsXml.readWrappedRestXmlErrorDocument,
  }) as const;

/** Activates a key-signing key (KSK) so that it can be used for signing by DNSSEC. This operation changes the KSK status to ACTIVE. */
export const makeActivateKeySigningKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(activateKeySigningKeyOperation()),
  );

/** Associates an Amazon VPC with a private hosted zone. */
export const makeAssociateVPCWithHostedZone = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(associateVPCWithHostedZoneOperation()),
  );

/** Creates, changes, or deletes CIDR blocks within a collection. Contains authoritative IP information mapping blocks to one or multiple locations. */
export const makeChangeCidrCollection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(changeCidrCollectionOperation()),
  );

/** Creates, changes, or deletes a resource record set, which contains authoritative DNS information for a specified domain name or subdomain name. For example, you can use ChangeResourceRecordSets to create a resource record set that routes traffic for test.example.com to a web server that has an IP address of 192.0.2.44. */
export const makeChangeResourceRecordSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(changeResourceRecordSetsOperation()),
  );

/** Adds, edits, or deletes tags for a health check or a hosted zone. */
export const makeChangeTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(changeTagsForResourceOperation()),
  );

/** Creates a CIDR collection in the current Amazon Web Services account. */
export const makeCreateCidrCollection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createCidrCollectionOperation()),
  );

/** Creates a new health check. */
export const makeCreateHealthCheck = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createHealthCheckOperation()),
  );

/** Creates a new public or private hosted zone. You create records in a public hosted zone to define how you want to route traffic on the internet for a domain, such as example.com, and its subdomains (apex.example.com, acme.example.com). You create records in a private hosted zone to define how you want to route traffic for a domain and its subdomains within one or more Amazon Virtual Private Clouds (Amazon VPCs). */
export const makeCreateHostedZone = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createHostedZoneOperation()),
  );

/** Creates a new key-signing key (KSK) associated with a hosted zone. You can only have two KSKs per hosted zone. */
export const makeCreateKeySigningKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createKeySigningKeyOperation()),
  );

/** Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group. */
export const makeCreateQueryLoggingConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createQueryLoggingConfigOperation()),
  );

/** Creates a delegation set (a group of four name servers) that can be reused by multiple hosted zones that were created by the same Amazon Web Services account. */
export const makeCreateReusableDelegationSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createReusableDelegationSetOperation()),
  );

/** Creates a traffic policy, which you use to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). */
export const makeCreateTrafficPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createTrafficPolicyOperation()),
  );

/** Creates resource record sets in a specified hosted zone based on the settings in a specified traffic policy version. In addition, CreateTrafficPolicyInstance associates the resource record sets with a specified domain name (such as example.com) or subdomain name (such as www.example.com). Amazon Route 53 responds to DNS queries for the domain or subdomain name by using the resource record sets that CreateTrafficPolicyInstance created. */
export const makeCreateTrafficPolicyInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createTrafficPolicyInstanceOperation()),
  );

/** Creates a new version of an existing traffic policy. When you create a new version of a traffic policy, you specify the ID of the traffic policy that you want to update and a JSON-formatted document that describes the new version. You use traffic policies to create multiple DNS resource record sets for one domain name (such as example.com) or one subdomain name (such as www.example.com). You can create a maximum of 1000 versions of a traffic policy. If you reach the limit and need to create another version, you'll need to start a new traffic policy. */
export const makeCreateTrafficPolicyVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(createTrafficPolicyVersionOperation()),
  );

/** Authorizes the Amazon Web Services account that created a specified VPC to submit an AssociateVPCWithHostedZone request to associate the VPC with a specified hosted zone that was created by a different account. To submit a CreateVPCAssociationAuthorization request, you must use the account that created the hosted zone. After you authorize the association, use the account that created the VPC to submit an AssociateVPCWithHostedZone request. */
export const makeCreateVPCAssociationAuthorization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(
      createVPCAssociationAuthorizationOperation(),
    ),
  );

/** Deactivates a key-signing key (KSK) so that it will not be used for signing by DNSSEC. This operation changes the KSK status to INACTIVE. */
export const makeDeactivateKeySigningKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deactivateKeySigningKeyOperation()),
  );

/** Deletes a CIDR collection in the current Amazon Web Services account. The collection must be empty before it can be deleted. */
export const makeDeleteCidrCollection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteCidrCollectionOperation()),
  );

/** Deletes a health check. */
export const makeDeleteHealthCheck = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteHealthCheckOperation()),
  );

/** Deletes a hosted zone. */
export const makeDeleteHostedZone = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteHostedZoneOperation()),
  );

/** Deletes a key-signing key (KSK). Before you can delete a KSK, you must deactivate it. The KSK must be deactivated before you can delete it regardless of whether the hosted zone is enabled for DNSSEC signing. */
export const makeDeleteKeySigningKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteKeySigningKeyOperation()),
  );

/** Deletes a configuration for DNS query logging. If you delete a configuration, Amazon Route 53 stops sending query logs to CloudWatch Logs. Route 53 doesn't delete any logs that are already in CloudWatch Logs. */
export const makeDeleteQueryLoggingConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteQueryLoggingConfigOperation()),
  );

/** Deletes a reusable delegation set. */
export const makeDeleteReusableDelegationSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteReusableDelegationSetOperation()),
  );

/** Deletes a traffic policy. */
export const makeDeleteTrafficPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteTrafficPolicyOperation()),
  );

/** Deletes a traffic policy instance and all of the resource record sets that Amazon Route 53 created when you created the instance. */
export const makeDeleteTrafficPolicyInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(deleteTrafficPolicyInstanceOperation()),
  );

/** Removes authorization to submit an AssociateVPCWithHostedZone request to associate a specified VPC with a hosted zone that was created by a different account. You must use the account that created the hosted zone to submit a DeleteVPCAssociationAuthorization request. */
export const makeDeleteVPCAssociationAuthorization = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(
      deleteVPCAssociationAuthorizationOperation(),
    ),
  );

/** Disables DNSSEC signing in a specific hosted zone. This action does not deactivate any key-signing keys (KSKs) that are active in the hosted zone. */
export const makeDisableHostedZoneDNSSEC = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(disableHostedZoneDNSSECOperation()),
  );

/** Disassociates an Amazon Virtual Private Cloud (Amazon VPC) from an Amazon Route 53 private hosted zone. Note the following: */
export const makeDisassociateVPCFromHostedZone = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(disassociateVPCFromHostedZoneOperation()),
  );

/** Enables DNSSEC signing in a specific hosted zone. */
export const makeEnableHostedZoneDNSSEC = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(enableHostedZoneDNSSECOperation()),
  );

/** Gets the specified limit for the current account, for example, the maximum number of health checks that you can create using the account. */
export const makeGetAccountLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getAccountLimitOperation()),
  );

/** Returns the current status of a change batch request. The status is one of the following values: */
export const makeGetChange = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getChangeOperation()),
  );

/** Route 53 does not perform authorization for this API because it retrieves information that is already available to the public. */
export const makeGetCheckerIpRanges = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getCheckerIpRangesOperation()),
  );

/** Returns information about DNSSEC for a specific hosted zone, including the key-signing keys (KSKs) in the hosted zone. */
export const makeGetDNSSEC = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getDNSSECOperation()),
  );

/** Gets information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets. */
export const makeGetGeoLocation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getGeoLocationOperation()),
  );

/** Gets information about a specified health check. */
export const makeGetHealthCheck = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckOperation()),
  );

/** Retrieves the number of health checks that are associated with the current Amazon Web Services account. */
export const makeGetHealthCheckCount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckCountOperation()),
  );

/** Gets the reason that a specified health check failed most recently. */
export const makeGetHealthCheckLastFailureReason = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(
      getHealthCheckLastFailureReasonOperation(),
    ),
  );

/** Gets status of a specified health check. */
export const makeGetHealthCheckStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getHealthCheckStatusOperation()),
  );

/** Gets information about a specified hosted zone including the four name servers assigned to the hosted zone. */
export const makeGetHostedZone = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneOperation()),
  );

/** Retrieves the number of hosted zones that are associated with the current Amazon Web Services account. */
export const makeGetHostedZoneCount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneCountOperation()),
  );

/** Gets the specified limit for a specified hosted zone, for example, the maximum number of records that you can create in the hosted zone. */
export const makeGetHostedZoneLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getHostedZoneLimitOperation()),
  );

/** Gets information about a specified configuration for DNS query logging. */
export const makeGetQueryLoggingConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getQueryLoggingConfigOperation()),
  );

/** Retrieves information about a specified reusable delegation set, including the four name servers that are assigned to the delegation set. */
export const makeGetReusableDelegationSet = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getReusableDelegationSetOperation()),
  );

/** Gets the maximum number of hosted zones that you can associate with the specified reusable delegation set. */
export const makeGetReusableDelegationSetLimit = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getReusableDelegationSetLimitOperation()),
  );

/** Gets information about a specific traffic policy version. */
export const makeGetTrafficPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getTrafficPolicyOperation()),
  );

/** Gets information about a specified traffic policy instance. */
export const makeGetTrafficPolicyInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getTrafficPolicyInstanceOperation()),
  );

/** Gets the number of traffic policy instances that are associated with the current Amazon Web Services account. */
export const makeGetTrafficPolicyInstanceCount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(getTrafficPolicyInstanceCountOperation()),
  );

/** Returns a paginated list of location objects and their CIDR blocks. This call returns one page. Use listCidrBlocksPages to read subsequent pages. */
export const makeListCidrBlocks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listCidrBlocksOperation()),
  );

/** Returns a paginated list of CIDR collections in the Amazon Web Services account (metadata only). This call returns one page. Use listCidrCollectionsPages to read subsequent pages. */
export const makeListCidrCollections = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listCidrCollectionsOperation()),
  );

/** Returns a paginated list of CIDR locations for the given collection (metadata only, does not include CIDR blocks). This call returns one page. Use listCidrLocationsPages to read subsequent pages. */
export const makeListCidrLocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listCidrLocationsOperation()),
  );

/** Retrieves a list of supported geographic locations. */
export const makeListGeoLocations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listGeoLocationsOperation()),
  );

/** Retrieve a list of the health checks that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthChecksPages to read subsequent pages. */
export const makeListHealthChecks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listHealthChecksOperation()),
  );

/** Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account. The response includes a HostedZones child element for each hosted zone. This call returns one page. Use listHostedZonesPages to read subsequent pages. */
export const makeListHostedZones = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZonesOperation()),
  );

/** Retrieves a list of your hosted zones in lexicographic order. The response includes a HostedZones child element for each hosted zone created by the current Amazon Web Services account. */
export const makeListHostedZonesByName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZonesByNameOperation()),
  );

/** Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account or Amazon Web Services service owns the hosted zones. The HostedZoneOwner structure in the response contains one of the following values: */
export const makeListHostedZonesByVPC = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listHostedZonesByVPCOperation()),
  );

/** Lists the configurations for DNS query logging that are associated with the current Amazon Web Services account or the configuration that is associated with a specified hosted zone. This call returns one page. Use listQueryLoggingConfigsPages to read subsequent pages. */
export const makeListQueryLoggingConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listQueryLoggingConfigsOperation()),
  );

/** Lists the resource record sets in a specified hosted zone. */
export const makeListResourceRecordSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listResourceRecordSetsOperation()),
  );

/** Retrieves a list of the reusable delegation sets that are associated with the current Amazon Web Services account. */
export const makeListReusableDelegationSets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listReusableDelegationSetsOperation()),
  );

/** Lists tags for one health check or hosted zone. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listTagsForResourceOperation()),
  );

/** Lists tags for up to 10 health checks or hosted zones. */
export const makeListTagsForResources = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listTagsForResourcesOperation()),
  );

/** Gets information about the latest version for every traffic policy that is associated with the current Amazon Web Services account. Policies are listed in the order that they were created in. */
export const makeListTrafficPolicies = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listTrafficPoliciesOperation()),
  );

/** Gets information about the traffic policy instances that you created by using the current Amazon Web Services account. */
export const makeListTrafficPolicyInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listTrafficPolicyInstancesOperation()),
  );

/** Gets information about the traffic policy instances that you created in a specified hosted zone. */
export const makeListTrafficPolicyInstancesByHostedZone = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(
      listTrafficPolicyInstancesByHostedZoneOperation(),
    ),
  );

/** Gets information about the traffic policy instances that you created by using a specify traffic policy version. */
export const makeListTrafficPolicyInstancesByPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(
      listTrafficPolicyInstancesByPolicyOperation(),
    ),
  );

/** Gets information about all of the versions for a specified traffic policy. */
export const makeListTrafficPolicyVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(listTrafficPolicyVersionsOperation()),
  );

/** Gets a list of the VPCs that were created by other accounts and that can be associated with a specified hosted zone because you've submitted one or more CreateVPCAssociationAuthorization requests. */
export const makeListVPCAssociationAuthorizations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(
      listVPCAssociationAuthorizationsOperation(),
    ),
  );

/** Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. */
export const makeTestDNSAnswer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(testDNSAnswerOperation()),
  );

/** Updates an existing health check. Note that some values can't be updated. */
export const makeUpdateHealthCheck = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(updateHealthCheckOperation()),
  );

/** Updates the comment for a specified hosted zone. */
export const makeUpdateHostedZoneComment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(updateHostedZoneCommentOperation()),
  );

/** Updates the features configuration for a hosted zone. This operation allows you to enable or disable specific features for your hosted zone, such as accelerated recovery. */
export const makeUpdateHostedZoneFeatures = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(updateHostedZoneFeaturesOperation()),
  );

/** Updates the comment for a specified traffic policy version. */
export const makeUpdateTrafficPolicyComment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(updateTrafficPolicyCommentOperation()),
  );

/** After you submit a UpdateTrafficPolicyInstance request, there's a brief delay while Route 53 creates the resource record sets that are specified in the traffic policy definition. Use GetTrafficPolicyInstance with the id of updated traffic policy instance confirm that the UpdateTrafficPolicyInstance request completed successfully. For more information, see the State response element. */
export const makeUpdateTrafficPolicyInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(route53Service)(updateTrafficPolicyInstanceOperation()),
  );

/** The makeRoute53Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRoute53Client = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(route53Service);
    const bindOperationPages = aws.bindOperationPages(route53Service);
    const listCidrBlocksOperationDefinition = listCidrBlocksOperation();
    const listCidrCollectionsOperationDefinition =
      listCidrCollectionsOperation();
    const listCidrLocationsOperationDefinition = listCidrLocationsOperation();
    const listHealthChecksOperationDefinition = listHealthChecksOperation();
    const listHostedZonesOperationDefinition = listHostedZonesOperation();
    const listQueryLoggingConfigsOperationDefinition =
      listQueryLoggingConfigsOperation();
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
      /** Adds, edits, or deletes tags for a health check or a hosted zone. */
      changeTagsForResource: bindOperation(changeTagsForResourceOperation()),
      /** Creates a CIDR collection in the current Amazon Web Services account. */
      createCidrCollection: bindOperation(createCidrCollectionOperation()),
      /** Creates a new health check. */
      createHealthCheck: bindOperation(createHealthCheckOperation()),
      /** Creates a new public or private hosted zone. You create records in a public hosted zone to define how you want to route traffic on the internet for a domain, such as example.com, and its subdomains (apex.example.com, acme.example.com). You create records in a private hosted zone to define how you want to route traffic for a domain and its subdomains within one or more Amazon Virtual Private Clouds (Amazon VPCs). */
      createHostedZone: bindOperation(createHostedZoneOperation()),
      /** Creates a new key-signing key (KSK) associated with a hosted zone. You can only have two KSKs per hosted zone. */
      createKeySigningKey: bindOperation(createKeySigningKeyOperation()),
      /** Creates a configuration for DNS query logging. After you create a query logging configuration, Amazon Route 53 begins to publish log data to an Amazon CloudWatch Logs log group. */
      createQueryLoggingConfig: bindOperation(
        createQueryLoggingConfigOperation(),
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
      deactivateKeySigningKey: bindOperation(
        deactivateKeySigningKeyOperation(),
      ),
      /** Deletes a CIDR collection in the current Amazon Web Services account. The collection must be empty before it can be deleted. */
      deleteCidrCollection: bindOperation(deleteCidrCollectionOperation()),
      /** Deletes a health check. */
      deleteHealthCheck: bindOperation(deleteHealthCheckOperation()),
      /** Deletes a hosted zone. */
      deleteHostedZone: bindOperation(deleteHostedZoneOperation()),
      /** Deletes a key-signing key (KSK). Before you can delete a KSK, you must deactivate it. The KSK must be deactivated before you can delete it regardless of whether the hosted zone is enabled for DNSSEC signing. */
      deleteKeySigningKey: bindOperation(deleteKeySigningKeyOperation()),
      /** Deletes a configuration for DNS query logging. If you delete a configuration, Amazon Route 53 stops sending query logs to CloudWatch Logs. Route 53 doesn't delete any logs that are already in CloudWatch Logs. */
      deleteQueryLoggingConfig: bindOperation(
        deleteQueryLoggingConfigOperation(),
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
      disableHostedZoneDNSSEC: bindOperation(
        disableHostedZoneDNSSECOperation(),
      ),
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
      /** Gets status of a specified health check. */
      getHealthCheckStatus: bindOperation(getHealthCheckStatusOperation()),
      /** Gets information about a specified hosted zone including the four name servers assigned to the hosted zone. */
      getHostedZone: bindOperation(getHostedZoneOperation()),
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
      listCidrCollections: bindOperation(
        listCidrCollectionsOperationDefinition,
      ),
      /** Returns a paginated list of CIDR locations for the given collection (metadata only, does not include CIDR blocks). This call returns one page. Use listCidrLocationsPages to read subsequent pages. */
      listCidrLocations: bindOperation(listCidrLocationsOperationDefinition),
      /** Retrieves a list of supported geographic locations. */
      listGeoLocations: bindOperation(listGeoLocationsOperation()),
      /** Retrieve a list of the health checks that are associated with the current Amazon Web Services account. This call returns one page. Use listHealthChecksPages to read subsequent pages. */
      listHealthChecks: bindOperation(listHealthChecksOperationDefinition),
      /** Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account. The response includes a HostedZones child element for each hosted zone. This call returns one page. Use listHostedZonesPages to read subsequent pages. */
      listHostedZones: bindOperation(listHostedZonesOperationDefinition),
      /** Retrieves a list of your hosted zones in lexicographic order. The response includes a HostedZones child element for each hosted zone created by the current Amazon Web Services account. */
      listHostedZonesByName: bindOperation(listHostedZonesByNameOperation()),
      /** Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account or Amazon Web Services service owns the hosted zones. The HostedZoneOwner structure in the response contains one of the following values: */
      listHostedZonesByVPC: bindOperation(listHostedZonesByVPCOperation()),
      /** Lists the configurations for DNS query logging that are associated with the current Amazon Web Services account or the configuration that is associated with a specified hosted zone. This call returns one page. Use listQueryLoggingConfigsPages to read subsequent pages. */
      listQueryLoggingConfigs: bindOperation(
        listQueryLoggingConfigsOperationDefinition,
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
      updateHostedZoneComment: bindOperation(
        updateHostedZoneCommentOperation(),
      ),
      /** Updates the features configuration for a hosted zone. This operation allows you to enable or disable specific features for your hosted zone, such as accelerated recovery. */
      updateHostedZoneFeatures: bindOperation(
        updateHostedZoneFeaturesOperation(),
      ),
      /** Updates the comment for a specified traffic policy version. */
      updateTrafficPolicyComment: bindOperation(
        updateTrafficPolicyCommentOperation(),
      ),
      /** After you submit a UpdateTrafficPolicyInstance request, there's a brief delay while Route 53 creates the resource record sets that are specified in the traffic policy definition. Use GetTrafficPolicyInstance with the id of updated traffic policy instance confirm that the UpdateTrafficPolicyInstance request completed successfully. For more information, see the State response element. */
      updateTrafficPolicyInstance: bindOperation(
        updateTrafficPolicyInstanceOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCidrBlocksPages: bindOperationPages(
        listCidrBlocksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCidrCollectionsPages: bindOperationPages(
        listCidrCollectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCidrLocationsPages: bindOperationPages(
        listCidrLocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHealthChecksPages: bindOperationPages(
        listHealthChecksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listHostedZonesPages: bindOperationPages(
        listHostedZonesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQueryLoggingConfigsPages: bindOperationPages(
        listQueryLoggingConfigsOperationDefinition,
      ),
    };
  },
);
