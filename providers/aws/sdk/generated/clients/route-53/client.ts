import { AwsClient } from "@nomoss/aws";
import * as AwsXml from "@nomoss/aws/rest-xml-codecs";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";
import { route53Service } from "./service.js";

const route53Errors = {
  ConcurrentModification: {
    name: "ConcurrentModification",
    retryable: null,
    schema: Schemas.ConcurrentModification,
  },
  InvalidInput: {
    name: "InvalidInput",
    retryable: null,
    schema: Schemas.InvalidInput,
  },
  InvalidKeySigningKeyStatus: {
    name: "InvalidKeySigningKeyStatus",
    retryable: null,
    schema: Schemas.InvalidKeySigningKeyStatus,
  },
  InvalidKMSArn: {
    name: "InvalidKMSArn",
    retryable: null,
    schema: Schemas.InvalidKMSArn,
  },
  InvalidSigningStatus: {
    name: "InvalidSigningStatus",
    retryable: null,
    schema: Schemas.InvalidSigningStatus,
  },
  NoSuchKeySigningKey: {
    name: "NoSuchKeySigningKey",
    retryable: null,
    schema: Schemas.NoSuchKeySigningKey,
  },
  ConflictingDomainExists: {
    name: "ConflictingDomainExists",
    retryable: null,
    schema: Schemas.ConflictingDomainExists,
  },
  InvalidVPCId: {
    name: "InvalidVPCId",
    retryable: null,
    schema: Schemas.InvalidVPCId,
  },
  LimitsExceeded: {
    name: "LimitsExceeded",
    retryable: null,
    schema: Schemas.LimitsExceeded,
  },
  NoSuchHostedZone: {
    name: "NoSuchHostedZone",
    retryable: null,
    schema: Schemas.NoSuchHostedZone,
  },
  NotAuthorizedException: {
    name: "NotAuthorizedException",
    retryable: null,
    schema: Schemas.NotAuthorizedException,
  },
  PriorRequestNotComplete: {
    name: "PriorRequestNotComplete",
    retryable: null,
    schema: Schemas.PriorRequestNotComplete,
  },
  PublicZoneVPCAssociation: {
    name: "PublicZoneVPCAssociation",
    retryable: null,
    schema: Schemas.PublicZoneVPCAssociation,
  },
  CidrBlockInUseException: {
    name: "CidrBlockInUseException",
    retryable: null,
    schema: Schemas.CidrBlockInUseException,
  },
  CidrCollectionVersionMismatchException: {
    name: "CidrCollectionVersionMismatchException",
    retryable: null,
    schema: Schemas.CidrCollectionVersionMismatchException,
  },
  NoSuchCidrCollectionException: {
    name: "NoSuchCidrCollectionException",
    retryable: null,
    schema: Schemas.NoSuchCidrCollectionException,
  },
  InvalidChangeBatch: {
    name: "InvalidChangeBatch",
    retryable: null,
    schema: Schemas.InvalidChangeBatch,
  },
  NoSuchHealthCheck: {
    name: "NoSuchHealthCheck",
    retryable: null,
    schema: Schemas.NoSuchHealthCheck,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    retryable: null,
    schema: Schemas.ThrottlingException,
  },
  CidrCollectionAlreadyExistsException: {
    name: "CidrCollectionAlreadyExistsException",
    retryable: null,
    schema: Schemas.CidrCollectionAlreadyExistsException,
  },
  HealthCheckAlreadyExists: {
    name: "HealthCheckAlreadyExists",
    retryable: null,
    schema: Schemas.HealthCheckAlreadyExists,
  },
  TooManyHealthChecks: {
    name: "TooManyHealthChecks",
    retryable: null,
    schema: Schemas.TooManyHealthChecks,
  },
  DelegationSetNotAvailable: {
    name: "DelegationSetNotAvailable",
    retryable: null,
    schema: Schemas.DelegationSetNotAvailable,
  },
  DelegationSetNotReusable: {
    name: "DelegationSetNotReusable",
    retryable: null,
    schema: Schemas.DelegationSetNotReusable,
  },
  HostedZoneAlreadyExists: {
    name: "HostedZoneAlreadyExists",
    retryable: null,
    schema: Schemas.HostedZoneAlreadyExists,
  },
  InvalidDomainName: {
    name: "InvalidDomainName",
    retryable: null,
    schema: Schemas.InvalidDomainName,
  },
  NoSuchDelegationSet: {
    name: "NoSuchDelegationSet",
    retryable: null,
    schema: Schemas.NoSuchDelegationSet,
  },
  TooManyHostedZones: {
    name: "TooManyHostedZones",
    retryable: null,
    schema: Schemas.TooManyHostedZones,
  },
  InvalidArgument: {
    name: "InvalidArgument",
    retryable: null,
    schema: Schemas.InvalidArgument,
  },
  InvalidKeySigningKeyName: {
    name: "InvalidKeySigningKeyName",
    retryable: null,
    schema: Schemas.InvalidKeySigningKeyName,
  },
  KeySigningKeyAlreadyExists: {
    name: "KeySigningKeyAlreadyExists",
    retryable: null,
    schema: Schemas.KeySigningKeyAlreadyExists,
  },
  TooManyKeySigningKeys: {
    name: "TooManyKeySigningKeys",
    retryable: null,
    schema: Schemas.TooManyKeySigningKeys,
  },
  InsufficientCloudWatchLogsResourcePolicy: {
    name: "InsufficientCloudWatchLogsResourcePolicy",
    retryable: null,
    schema: Schemas.InsufficientCloudWatchLogsResourcePolicy,
  },
  NoSuchCloudWatchLogsLogGroup: {
    name: "NoSuchCloudWatchLogsLogGroup",
    retryable: null,
    schema: Schemas.NoSuchCloudWatchLogsLogGroup,
  },
  QueryLoggingConfigAlreadyExists: {
    name: "QueryLoggingConfigAlreadyExists",
    retryable: null,
    schema: Schemas.QueryLoggingConfigAlreadyExists,
  },
  DelegationSetAlreadyCreated: {
    name: "DelegationSetAlreadyCreated",
    retryable: null,
    schema: Schemas.DelegationSetAlreadyCreated,
  },
  DelegationSetAlreadyReusable: {
    name: "DelegationSetAlreadyReusable",
    retryable: null,
    schema: Schemas.DelegationSetAlreadyReusable,
  },
  HostedZoneNotFound: {
    name: "HostedZoneNotFound",
    retryable: null,
    schema: Schemas.HostedZoneNotFound,
  },
  InvalidTrafficPolicyDocument: {
    name: "InvalidTrafficPolicyDocument",
    retryable: null,
    schema: Schemas.InvalidTrafficPolicyDocument,
  },
  TooManyTrafficPolicies: {
    name: "TooManyTrafficPolicies",
    retryable: null,
    schema: Schemas.TooManyTrafficPolicies,
  },
  TrafficPolicyAlreadyExists: {
    name: "TrafficPolicyAlreadyExists",
    retryable: null,
    schema: Schemas.TrafficPolicyAlreadyExists,
  },
  NoSuchTrafficPolicy: {
    name: "NoSuchTrafficPolicy",
    retryable: null,
    schema: Schemas.NoSuchTrafficPolicy,
  },
  TooManyTrafficPolicyInstances: {
    name: "TooManyTrafficPolicyInstances",
    retryable: null,
    schema: Schemas.TooManyTrafficPolicyInstances,
  },
  TrafficPolicyInstanceAlreadyExists: {
    name: "TrafficPolicyInstanceAlreadyExists",
    retryable: null,
    schema: Schemas.TrafficPolicyInstanceAlreadyExists,
  },
  TooManyTrafficPolicyVersionsForCurrentPolicy: {
    name: "TooManyTrafficPolicyVersionsForCurrentPolicy",
    retryable: null,
    schema: Schemas.TooManyTrafficPolicyVersionsForCurrentPolicy,
  },
  TooManyVPCAssociationAuthorizations: {
    name: "TooManyVPCAssociationAuthorizations",
    retryable: null,
    schema: Schemas.TooManyVPCAssociationAuthorizations,
  },
  KeySigningKeyInParentDSRecord: {
    name: "KeySigningKeyInParentDSRecord",
    retryable: null,
    schema: Schemas.KeySigningKeyInParentDSRecord,
  },
  KeySigningKeyInUse: {
    name: "KeySigningKeyInUse",
    retryable: null,
    schema: Schemas.KeySigningKeyInUse,
  },
  CidrCollectionInUseException: {
    name: "CidrCollectionInUseException",
    retryable: null,
    schema: Schemas.CidrCollectionInUseException,
  },
  HealthCheckInUse: {
    name: "HealthCheckInUse",
    retryable: null,
    schema: Schemas.HealthCheckInUse,
  },
  HostedZoneNotEmpty: {
    name: "HostedZoneNotEmpty",
    retryable: null,
    schema: Schemas.HostedZoneNotEmpty,
  },
  NoSuchQueryLoggingConfig: {
    name: "NoSuchQueryLoggingConfig",
    retryable: null,
    schema: Schemas.NoSuchQueryLoggingConfig,
  },
  DelegationSetInUse: {
    name: "DelegationSetInUse",
    retryable: null,
    schema: Schemas.DelegationSetInUse,
  },
  TrafficPolicyInUse: {
    name: "TrafficPolicyInUse",
    retryable: null,
    schema: Schemas.TrafficPolicyInUse,
  },
  NoSuchTrafficPolicyInstance: {
    name: "NoSuchTrafficPolicyInstance",
    retryable: null,
    schema: Schemas.NoSuchTrafficPolicyInstance,
  },
  VPCAssociationAuthorizationNotFound: {
    name: "VPCAssociationAuthorizationNotFound",
    retryable: null,
    schema: Schemas.VPCAssociationAuthorizationNotFound,
  },
  DNSSECNotFound: {
    name: "DNSSECNotFound",
    retryable: null,
    schema: Schemas.DNSSECNotFound,
  },
  LastVPCAssociation: {
    name: "LastVPCAssociation",
    retryable: null,
    schema: Schemas.LastVPCAssociation,
  },
  VPCAssociationNotFound: {
    name: "VPCAssociationNotFound",
    retryable: null,
    schema: Schemas.VPCAssociationNotFound,
  },
  HostedZonePartiallyDelegated: {
    name: "HostedZonePartiallyDelegated",
    retryable: null,
    schema: Schemas.HostedZonePartiallyDelegated,
  },
  KeySigningKeyWithActiveStatusNotFound: {
    name: "KeySigningKeyWithActiveStatusNotFound",
    retryable: null,
    schema: Schemas.KeySigningKeyWithActiveStatusNotFound,
  },
  NoSuchChange: {
    name: "NoSuchChange",
    retryable: null,
    schema: Schemas.NoSuchChange,
  },
  NoSuchGeoLocation: {
    name: "NoSuchGeoLocation",
    retryable: null,
    schema: Schemas.NoSuchGeoLocation,
  },
  IncompatibleVersion: {
    name: "IncompatibleVersion",
    retryable: null,
    schema: Schemas.IncompatibleVersion,
  },
  HostedZoneNotPrivate: {
    name: "HostedZoneNotPrivate",
    retryable: null,
    schema: Schemas.HostedZoneNotPrivate,
  },
  NoSuchCidrLocationException: {
    name: "NoSuchCidrLocationException",
    retryable: null,
    schema: Schemas.NoSuchCidrLocationException,
  },
  InvalidPaginationToken: {
    name: "InvalidPaginationToken",
    retryable: null,
    schema: Schemas.InvalidPaginationToken,
  },
  HealthCheckVersionMismatch: {
    name: "HealthCheckVersionMismatch",
    retryable: null,
    schema: Schemas.HealthCheckVersionMismatch,
  },
  ConflictingTypes: {
    name: "ConflictingTypes",
    retryable: null,
    schema: Schemas.ConflictingTypes,
  },
};

const activateKeySigningKeyOperation = {
  name: "ActivateKeySigningKey",
  method: "POST",
  path: "/2013-04-01/keysigningkey/:HostedZoneId/:Name/activate",
  requestFields: {
    params: Schemas.ActivateKeySigningKeyRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "Name"]),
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
  requestFields: {
    params: Schemas.AssociateVPCWithHostedZoneRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.AssociateVPCWithHostedZoneRequest.mapFields(
        Fx.Struct.pick(["Comment", "VPC"]),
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
  requestFields: {
    params: Schemas.ChangeCidrCollectionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.ChangeCidrCollectionRequest.mapFields(
        Fx.Struct.pick(["Changes", "CollectionVersion"]),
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
  requestFields: {
    params: Schemas.ChangeResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.ChangeResourceRecordSetsRequest.mapFields(
        Fx.Struct.pick(["ChangeBatch"]),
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
  requestFields: {
    params: Schemas.ChangeTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceId", "ResourceType"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.ChangeTagsForResourceRequest.mapFields(
        Fx.Struct.pick(["RemoveTagKeys", "AddTags"]),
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateCidrCollectionRequest.mapFields(
        Fx.Struct.pick(["CallerReference", "Name"]),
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateCidrCollectionResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateHealthCheckRequest.mapFields(
        Fx.Struct.pick(["CallerReference", "HealthCheckConfig"]),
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateHealthCheckResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateHostedZoneRequest.mapFields(
        Fx.Struct.pick([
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateHostedZoneResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateKeySigningKeyRequest.mapFields(
        Fx.Struct.pick([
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateKeySigningKeyResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateQueryLoggingConfigRequest.mapFields(
        Fx.Struct.pick(["CloudWatchLogsLogGroupArn", "HostedZoneId"]),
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateQueryLoggingConfigResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateReusableDelegationSetRequest.mapFields(
        Fx.Struct.pick(["HostedZoneId", "CallerReference"]),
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateReusableDelegationSetResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateTrafficPolicyRequest.mapFields(
        Fx.Struct.pick(["Comment", "Document", "Name"]),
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateTrafficPolicyResponse.fields.Location,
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
  requestFields: {
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateTrafficPolicyInstanceRequest.mapFields(
        Fx.Struct.pick([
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateTrafficPolicyInstanceResponse.fields.Location,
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
  requestFields: {
    params: Schemas.CreateTrafficPolicyVersionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateTrafficPolicyVersionRequest.mapFields(
        Fx.Struct.pick(["Comment", "Document"]),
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
          location: Fx.Schema.toCodecStringTree(
            Schemas.CreateTrafficPolicyVersionResponse.fields.Location,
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
  requestFields: {
    params: Schemas.CreateVPCAssociationAuthorizationRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.CreateVPCAssociationAuthorizationRequest.mapFields(
        Fx.Struct.pick(["VPC"]),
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
  requestFields: {
    params: Schemas.DeactivateKeySigningKeyRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "Name"]),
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
  requestFields: {
    params: Schemas.DeleteCidrCollectionRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
  requestFields: {
    params: Schemas.DeleteHealthCheckRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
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
    route53Errors.HealthCheckInUse,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
  ],
} as const;

const deleteHostedZoneOperation = {
  name: "DeleteHostedZone",
  method: "DELETE",
  path: "/2013-04-01/hostedzone/:Id",
  requestFields: {
    params: Schemas.DeleteHostedZoneRequest.mapFields(Fx.Struct.pick(["Id"])),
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
  requestFields: {
    params: Schemas.DeleteKeySigningKeyRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "Name"]),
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
  requestFields: {
    params: Schemas.DeleteQueryLoggingConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.NoSuchQueryLoggingConfig,
  ],
} as const;

const deleteReusableDelegationSetOperation = {
  name: "DeleteReusableDelegationSet",
  method: "DELETE",
  path: "/2013-04-01/delegationset/:Id",
  requestFields: {
    params: Schemas.DeleteReusableDelegationSetRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
  requestFields: {
    params: Schemas.DeleteTrafficPolicyRequest.mapFields(
      Fx.Struct.pick(["Version", "Id"]),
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
  requestFields: {
    params: Schemas.DeleteTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicyInstance,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const deleteVPCAssociationAuthorizationOperation = {
  name: "DeleteVPCAssociationAuthorization",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/deauthorizevpcassociation",
  requestFields: {
    params: Schemas.DeleteVPCAssociationAuthorizationRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.DeleteVPCAssociationAuthorizationRequest.mapFields(
        Fx.Struct.pick(["VPC"]),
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
  requestFields: {
    params: Schemas.DisableHostedZoneDNSSECRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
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
  requestFields: {
    params: Schemas.DisassociateVPCFromHostedZoneRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.DisassociateVPCFromHostedZoneRequest.mapFields(
        Fx.Struct.pick(["Comment", "VPC"]),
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
  requestFields: {
    params: Schemas.EnableHostedZoneDNSSECRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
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
  requestFields: {
    params: Schemas.GetAccountLimitRequest.mapFields(Fx.Struct.pick(["Type"])),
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
  errors: [route53Errors.InvalidInput],
} as const;

const getChangeOperation = {
  name: "GetChange",
  method: "GET",
  path: "/2013-04-01/change/:Id",
  requestFields: {
    params: Schemas.GetChangeRequest.mapFields(Fx.Struct.pick(["Id"])),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchChange],
} as const;

const getCheckerIpRangesOperation = {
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
} as const;

const getDNSSECOperation = {
  name: "GetDNSSEC",
  method: "GET",
  path: "/2013-04-01/hostedzone/:HostedZoneId/dnssec",
  requestFields: {
    params: Schemas.GetDNSSECRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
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
    route53Errors.InvalidArgument,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const getGeoLocationOperation = {
  name: "GetGeoLocation",
  method: "GET",
  path: "/2013-04-01/geolocation",
  requestFields: {
    query: Schemas.GetGeoLocationRequest.mapFields(
      Fx.Struct.pick(["ContinentCode", "CountryCode", "SubdivisionCode"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchGeoLocation],
} as const;

const getHealthCheckOperation = {
  name: "GetHealthCheck",
  method: "GET",
  path: "/2013-04-01/healthcheck/:HealthCheckId",
  requestFields: {
    params: Schemas.GetHealthCheckRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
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
    route53Errors.IncompatibleVersion,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
  ],
} as const;

const getHealthCheckCountOperation = {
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
} as const;

const getHealthCheckLastFailureReasonOperation = {
  name: "GetHealthCheckLastFailureReason",
  method: "GET",
  path: "/2013-04-01/healthcheck/:HealthCheckId/lastfailurereason",
  requestFields: {
    params: Schemas.GetHealthCheckLastFailureReasonRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHealthCheck],
} as const;

const getHealthCheckStatusOperation = {
  name: "GetHealthCheckStatus",
  method: "GET",
  path: "/2013-04-01/healthcheck/:HealthCheckId/status",
  requestFields: {
    params: Schemas.GetHealthCheckStatusRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHealthCheck],
} as const;

const getHostedZoneOperation = {
  name: "GetHostedZone",
  method: "GET",
  path: "/2013-04-01/hostedzone/:Id",
  requestFields: {
    params: Schemas.GetHostedZoneRequest.mapFields(Fx.Struct.pick(["Id"])),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHostedZone],
} as const;

const getHostedZoneCountOperation = {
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
  errors: [route53Errors.InvalidInput],
} as const;

const getHostedZoneLimitOperation = {
  name: "GetHostedZoneLimit",
  method: "GET",
  path: "/2013-04-01/hostedzonelimit/:HostedZoneId/:Type",
  requestFields: {
    params: Schemas.GetHostedZoneLimitRequest.mapFields(
      Fx.Struct.pick(["Type", "HostedZoneId"]),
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
    route53Errors.HostedZoneNotPrivate,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const getQueryLoggingConfigOperation = {
  name: "GetQueryLoggingConfig",
  method: "GET",
  path: "/2013-04-01/queryloggingconfig/:Id",
  requestFields: {
    params: Schemas.GetQueryLoggingConfigRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchQueryLoggingConfig],
} as const;

const getReusableDelegationSetOperation = {
  name: "GetReusableDelegationSet",
  method: "GET",
  path: "/2013-04-01/delegationset/:Id",
  requestFields: {
    params: Schemas.GetReusableDelegationSetRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
    route53Errors.DelegationSetNotReusable,
    route53Errors.InvalidInput,
    route53Errors.NoSuchDelegationSet,
  ],
} as const;

const getReusableDelegationSetLimitOperation = {
  name: "GetReusableDelegationSetLimit",
  method: "GET",
  path: "/2013-04-01/reusabledelegationsetlimit/:DelegationSetId/:Type",
  requestFields: {
    params: Schemas.GetReusableDelegationSetLimitRequest.mapFields(
      Fx.Struct.pick(["DelegationSetId", "Type"]),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchDelegationSet],
} as const;

const getTrafficPolicyOperation = {
  name: "GetTrafficPolicy",
  method: "GET",
  path: "/2013-04-01/trafficpolicy/:Id/:Version",
  requestFields: {
    params: Schemas.GetTrafficPolicyRequest.mapFields(
      Fx.Struct.pick(["Version", "Id"]),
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchTrafficPolicy],
} as const;

const getTrafficPolicyInstanceOperation = {
  name: "GetTrafficPolicyInstance",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstance/:Id",
  requestFields: {
    params: Schemas.GetTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick(["Id"]),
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
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const getTrafficPolicyInstanceCountOperation = {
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
} as const;

const listCidrBlocksOperation = {
  name: "ListCidrBlocks",
  method: "GET",
  path: "/2013-04-01/cidrcollection/:CollectionId/cidrblocks",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    params: Schemas.ListCidrBlocksRequest.mapFields(
      Fx.Struct.pick(["CollectionId"]),
    ),
    query: Schemas.ListCidrBlocksRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "LocationName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.InvalidInput,
    route53Errors.NoSuchCidrCollectionException,
    route53Errors.NoSuchCidrLocationException,
  ],
} as const;

const listCidrCollectionsOperation = {
  name: "ListCidrCollections",
  method: "GET",
  path: "/2013-04-01/cidrcollection",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListCidrCollectionsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput],
} as const;

const listCidrLocationsOperation = {
  name: "ListCidrLocations",
  method: "GET",
  path: "/2013-04-01/cidrcollection/:CollectionId",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    params: Schemas.ListCidrLocationsRequest.mapFields(
      Fx.Struct.pick(["CollectionId"]),
    ),
    query: Schemas.ListCidrLocationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.InvalidInput,
    route53Errors.NoSuchCidrCollectionException,
  ],
} as const;

const listGeoLocationsOperation = {
  name: "ListGeoLocations",
  method: "GET",
  path: "/2013-04-01/geolocations",
  requestFields: {
    query: Schemas.ListGeoLocationsRequest.mapFields(
      Fx.Struct.pick([
        "StartContinentCode",
        "StartCountryCode",
        "MaxItems",
        "StartSubdivisionCode",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput],
} as const;

const listHealthChecksOperation = {
  name: "ListHealthChecks",
  method: "GET",
  path: "/2013-04-01/healthcheck",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    query: Schemas.ListHealthChecksRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.IncompatibleVersion, route53Errors.InvalidInput],
} as const;

const listHostedZonesOperation = {
  name: "ListHostedZones",
  method: "GET",
  path: "/2013-04-01/hostedzone",
  pagination: {
    inputToken: "Marker",
    outputToken: "NextMarker",
  },
  requestFields: {
    query: Schemas.ListHostedZonesRequest.mapFields(
      Fx.Struct.pick([
        "DelegationSetId",
        "HostedZoneType",
        "Marker",
        "MaxItems",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.DelegationSetNotReusable,
    route53Errors.InvalidInput,
    route53Errors.NoSuchDelegationSet,
  ],
} as const;

const listHostedZonesByNameOperation = {
  name: "ListHostedZonesByName",
  method: "GET",
  path: "/2013-04-01/hostedzonesbyname",
  requestFields: {
    query: Schemas.ListHostedZonesByNameRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId", "MaxItems", "DNSName"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidDomainName, route53Errors.InvalidInput],
} as const;

const listHostedZonesByVPCOperation = {
  name: "ListHostedZonesByVPC",
  method: "GET",
  path: "/2013-04-01/hostedzonesbyvpc",
  requestFields: {
    query: Schemas.ListHostedZonesByVPCRequest.mapFields(
      Fx.Struct.pick(["VPCRegion", "NextToken", "VPCId", "MaxItems"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput, route53Errors.InvalidPaginationToken],
} as const;

const listQueryLoggingConfigsOperation = {
  name: "ListQueryLoggingConfigs",
  method: "GET",
  path: "/2013-04-01/queryloggingconfig",
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    query: Schemas.ListQueryLoggingConfigsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "HostedZoneId", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.InvalidInput,
    route53Errors.InvalidPaginationToken,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const listResourceRecordSetsOperation = {
  name: "ListResourceRecordSets",
  method: "GET",
  path: "/2013-04-01/hostedzone/:HostedZoneId/rrset",
  requestFields: {
    params: Schemas.ListResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    query: Schemas.ListResourceRecordSetsRequest.mapFields(
      Fx.Struct.pick([
        "StartRecordType",
        "StartRecordIdentifier",
        "MaxItems",
        "StartRecordName",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHostedZone],
} as const;

const listReusableDelegationSetsOperation = {
  name: "ListReusableDelegationSets",
  method: "GET",
  path: "/2013-04-01/delegationset",
  requestFields: {
    query: Schemas.ListReusableDelegationSetsRequest.mapFields(
      Fx.Struct.pick(["Marker", "MaxItems"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/2013-04-01/tags/:ResourceType/:ResourceId",
  requestFields: {
    params: Schemas.ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceId", "ResourceType"]),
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
  requestFields: {
    params: Schemas.ListTagsForResourcesRequest.mapFields(
      Fx.Struct.pick(["ResourceType"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.ListTagsForResourcesRequest.mapFields(
        Fx.Struct.pick(["ResourceIds"]),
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
  requestFields: {
    query: Schemas.ListTrafficPoliciesRequest.mapFields(
      Fx.Struct.pick(["TrafficPolicyIdMarker", "MaxItems"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput],
} as const;

const listTrafficPolicyInstancesOperation = {
  name: "ListTrafficPolicyInstances",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstances",
  requestFields: {
    query: Schemas.ListTrafficPolicyInstancesRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyInstanceNameMarker",
        "TrafficPolicyInstanceTypeMarker",
        "HostedZoneIdMarker",
        "MaxItems",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const listTrafficPolicyInstancesByHostedZoneOperation = {
  name: "ListTrafficPolicyInstancesByHostedZone",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstances/hostedzone",
  requestFields: {
    query: Schemas.ListTrafficPolicyInstancesByHostedZoneRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyInstanceNameMarker",
        "HostedZoneId",
        "TrafficPolicyInstanceTypeMarker",
        "MaxItems",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const listTrafficPolicyInstancesByPolicyOperation = {
  name: "ListTrafficPolicyInstancesByPolicy",
  method: "GET",
  path: "/2013-04-01/trafficpolicyinstances/trafficpolicy",
  requestFields: {
    query: Schemas.ListTrafficPolicyInstancesByPolicyRequest.mapFields(
      Fx.Struct.pick([
        "TrafficPolicyInstanceNameMarker",
        "TrafficPolicyId",
        "TrafficPolicyInstanceTypeMarker",
        "HostedZoneIdMarker",
        "MaxItems",
        "TrafficPolicyVersion",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicy,
    route53Errors.NoSuchTrafficPolicyInstance,
  ],
} as const;

const listTrafficPolicyVersionsOperation = {
  name: "ListTrafficPolicyVersions",
  method: "GET",
  path: "/2013-04-01/trafficpolicies/:Id/versions",
  requestFields: {
    params: Schemas.ListTrafficPolicyVersionsRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    query: Schemas.ListTrafficPolicyVersionsRequest.mapFields(
      Fx.Struct.pick(["TrafficPolicyVersionMarker", "MaxItems"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchTrafficPolicy],
} as const;

const listVPCAssociationAuthorizationsOperation = {
  name: "ListVPCAssociationAuthorizations",
  method: "GET",
  path: "/2013-04-01/hostedzone/:HostedZoneId/authorizevpcassociation",
  requestFields: {
    params: Schemas.ListVPCAssociationAuthorizationsRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    query: Schemas.ListVPCAssociationAuthorizationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
    route53Errors.InvalidInput,
    route53Errors.InvalidPaginationToken,
    route53Errors.NoSuchHostedZone,
  ],
} as const;

const testDNSAnswerOperation = {
  name: "TestDNSAnswer",
  method: "GET",
  path: "/2013-04-01/testdnsanswer",
  requestFields: {
    query: Schemas.TestDNSAnswerRequest.mapFields(
      Fx.Struct.pick([
        "RecordName",
        "EDNS0ClientSubnetIP",
        "RecordType",
        "HostedZoneId",
        "ResolverIP",
        "EDNS0ClientSubnetMask",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
  errors: [route53Errors.InvalidInput, route53Errors.NoSuchHostedZone],
} as const;

const updateHealthCheckOperation = {
  name: "UpdateHealthCheck",
  method: "POST",
  path: "/2013-04-01/healthcheck/:HealthCheckId",
  requestFields: {
    params: Schemas.UpdateHealthCheckRequest.mapFields(
      Fx.Struct.pick(["HealthCheckId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateHealthCheckRequest.mapFields(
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
    route53Errors.HealthCheckVersionMismatch,
    route53Errors.InvalidInput,
    route53Errors.NoSuchHealthCheck,
  ],
} as const;

const updateHostedZoneCommentOperation = {
  name: "UpdateHostedZoneComment",
  method: "POST",
  path: "/2013-04-01/hostedzone/:Id",
  requestFields: {
    params: Schemas.UpdateHostedZoneCommentRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateHostedZoneCommentRequest.mapFields(
        Fx.Struct.pick(["Comment"]),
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
    route53Errors.InvalidInput,
    route53Errors.NoSuchHostedZone,
    route53Errors.PriorRequestNotComplete,
  ],
} as const;

const updateHostedZoneFeaturesOperation = {
  name: "UpdateHostedZoneFeatures",
  method: "POST",
  path: "/2013-04-01/hostedzone/:HostedZoneId/features",
  requestFields: {
    params: Schemas.UpdateHostedZoneFeaturesRequest.mapFields(
      Fx.Struct.pick(["HostedZoneId"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateHostedZoneFeaturesRequest.mapFields(
        Fx.Struct.pick(["EnableAcceleratedRecovery"]),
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
  requestFields: {
    params: Schemas.UpdateTrafficPolicyCommentRequest.mapFields(
      Fx.Struct.pick(["Version", "Id"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateTrafficPolicyCommentRequest.mapFields(
        Fx.Struct.pick(["Comment"]),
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
    route53Errors.ConcurrentModification,
    route53Errors.InvalidInput,
    route53Errors.NoSuchTrafficPolicy,
  ],
} as const;

const updateTrafficPolicyInstanceOperation = {
  name: "UpdateTrafficPolicyInstance",
  method: "POST",
  path: "/2013-04-01/trafficpolicyinstance/:Id",
  requestFields: {
    params: Schemas.UpdateTrafficPolicyInstanceRequest.mapFields(
      Fx.Struct.pick(["Id"]),
    ),
    payload: AwsXml.awsRestXmlRequest(
      Schemas.UpdateTrafficPolicyInstanceRequest.mapFields(
        Fx.Struct.pick(["TrafficPolicyId", "TTL", "TrafficPolicyVersion"]),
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
