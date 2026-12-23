// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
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
  isPattern(
    new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\p{ASCII}+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9](\\.[0-9]{1,9})?(Z|[+-]([01][0-9]|2[0-3]):[0-5][0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-\\*]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-+]?[0-9]{1,2}(\\.[0-9]{0,2})?$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[-+]?[0-9]{1,3}(\\.[0-9]{0,2})?$", "u")),
);

export const ActivateKeySigningKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
    }),
);

export type ActivateKeySigningKeyRequest =
  typeof ActivateKeySigningKeyRequest.Type;

export const ConcurrentModification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      message: optionalKey(Schema_String),
    }),
  ),
);

export type ConcurrentModification = typeof ConcurrentModification.Type;

export const InvalidInput = ConcurrentModification;

export type InvalidInput = typeof InvalidInput.Type;

export const InvalidKeySigningKeyStatus = ConcurrentModification;

export type InvalidKeySigningKeyStatus = typeof InvalidKeySigningKeyStatus.Type;

export const InvalidKMSArn = ConcurrentModification;

export type InvalidKMSArn = typeof InvalidKMSArn.Type;

export const InvalidSigningStatus = ConcurrentModification;

export type InvalidSigningStatus = typeof InvalidSigningStatus.Type;

export const NoSuchKeySigningKey = ConcurrentModification;

export type NoSuchKeySigningKey = typeof NoSuchKeySigningKey.Type;

export const ConflictingDomainExists = ConcurrentModification;

export type ConflictingDomainExists = typeof ConflictingDomainExists.Type;

export const InvalidVPCId = ConcurrentModification;

export type InvalidVPCId = typeof InvalidVPCId.Type;

export const LimitsExceeded = ConcurrentModification;

export type LimitsExceeded = typeof LimitsExceeded.Type;

export const NoSuchHostedZone = ConcurrentModification;

export type NoSuchHostedZone = typeof NoSuchHostedZone.Type;

export const NotAuthorizedException = ConcurrentModification;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const PriorRequestNotComplete = ConcurrentModification;

export type PriorRequestNotComplete = typeof PriorRequestNotComplete.Type;

export const PublicZoneVPCAssociation = ConcurrentModification;

export type PublicZoneVPCAssociation = typeof PublicZoneVPCAssociation.Type;

export const ChangeCidrCollectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(6500)),
    }),
);

export type ChangeCidrCollectionResponse =
  typeof ChangeCidrCollectionResponse.Type;

export const CidrBlockInUseException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Message: optionalKey(Schema_String),
    }),
  ),
);

export type CidrBlockInUseException = typeof CidrBlockInUseException.Type;

export const CidrCollectionVersionMismatchException = CidrBlockInUseException;

export type CidrCollectionVersionMismatchException =
  typeof CidrCollectionVersionMismatchException.Type;

export const NoSuchCidrCollectionException = CidrBlockInUseException;

export type NoSuchCidrCollectionException =
  typeof NoSuchCidrCollectionException.Type;

export const InvalidChangeBatch = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      messages: optionalKey(awsXmlList(Schema_Array(Schema_String), "Message")),
      message: optionalKey(Schema_String),
    }),
  ),
);

export type InvalidChangeBatch = typeof InvalidChangeBatch.Type;

export const NoSuchHealthCheck = ConcurrentModification;

export type NoSuchHealthCheck = typeof NoSuchHealthCheck.Type;

export const ChangeTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () => awsXmlEmptyStructure(Schema_Record(Schema_String, Never)),
);

export type ChangeTagsForResourceResponse =
  typeof ChangeTagsForResourceResponse.Type;

export const NoSuchHealthCheckSource = ConcurrentModification;

export type NoSuchHealthCheckSource = typeof NoSuchHealthCheckSource.Type;

export const ThrottlingException = ConcurrentModification;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateCidrCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Name: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
        CallerReference: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      }),
    ),
);

export type CreateCidrCollectionRequest =
  typeof CreateCidrCollectionRequest.Type;

export const CidrCollectionAlreadyExistsException = CidrBlockInUseException;

export type CidrCollectionAlreadyExistsException =
  typeof CidrCollectionAlreadyExistsException.Type;

export const HealthCheckAlreadyExists = ConcurrentModification;

export type HealthCheckAlreadyExists = typeof HealthCheckAlreadyExists.Type;

export const TooManyHealthChecks = ConcurrentModification;

export type TooManyHealthChecks = typeof TooManyHealthChecks.Type;

export const HealthCheckSourceAlreadyExists = ConcurrentModification;

export type HealthCheckSourceAlreadyExists =
  typeof HealthCheckSourceAlreadyExists.Type;

export const TooManyHealthCheckSources = ConcurrentModification;

export type TooManyHealthCheckSources = typeof TooManyHealthCheckSources.Type;

export const DelegationSetNotAvailable = ConcurrentModification;

export type DelegationSetNotAvailable = typeof DelegationSetNotAvailable.Type;

export const DelegationSetNotReusable = ConcurrentModification;

export type DelegationSetNotReusable = typeof DelegationSetNotReusable.Type;

export const HostedZoneAlreadyExists = ConcurrentModification;

export type HostedZoneAlreadyExists = typeof HostedZoneAlreadyExists.Type;

export const InvalidDomainName = ConcurrentModification;

export type InvalidDomainName = typeof InvalidDomainName.Type;

export const NoSuchDelegationSet = ConcurrentModification;

export type NoSuchDelegationSet = typeof NoSuchDelegationSet.Type;

export const TooManyHostedZones = ConcurrentModification;

export type TooManyHostedZones = typeof TooManyHostedZones.Type;

export const CreateKeySigningKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CallerReference: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
      ),
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      KeyManagementServiceArn: Schema_String,
      Name: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
      Status: Schema_String.check(isMinCodePoints(5), isMaxCodePoints(150)),
    }),
  ),
);

export type CreateKeySigningKeyRequest = typeof CreateKeySigningKeyRequest.Type;

export const InvalidArgument = ConcurrentModification;

export type InvalidArgument = typeof InvalidArgument.Type;

export const InvalidKeySigningKeyName = ConcurrentModification;

export type InvalidKeySigningKeyName = typeof InvalidKeySigningKeyName.Type;

export const KeySigningKeyAlreadyExists = ConcurrentModification;

export type KeySigningKeyAlreadyExists = typeof KeySigningKeyAlreadyExists.Type;

export const TooManyKeySigningKeys = ConcurrentModification;

export type TooManyKeySigningKeys = typeof TooManyKeySigningKeys.Type;

export const CreateQueryLoggingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        CloudWatchLogsLogGroupArn: Schema_String,
      }),
    ),
);

export type CreateQueryLoggingConfigRequest =
  typeof CreateQueryLoggingConfigRequest.Type;

export const InsufficientCloudWatchLogsResourcePolicy = ConcurrentModification;

export type InsufficientCloudWatchLogsResourcePolicy =
  typeof InsufficientCloudWatchLogsResourcePolicy.Type;

export const NoSuchCloudWatchLogsLogGroup = ConcurrentModification;

export type NoSuchCloudWatchLogsLogGroup =
  typeof NoSuchCloudWatchLogsLogGroup.Type;

export const QueryLoggingConfigAlreadyExists = ConcurrentModification;

export type QueryLoggingConfigAlreadyExists =
  typeof QueryLoggingConfigAlreadyExists.Type;

export const CreateResourceRecordSetProtectionsResponse =
  ChangeTagsForResourceResponse;

export type CreateResourceRecordSetProtectionsResponse =
  typeof CreateResourceRecordSetProtectionsResponse.Type;

export const CreateReusableDelegationSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        CallerReference: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
        ),
        HostedZoneId: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
        ),
      }),
    ),
  );

export type CreateReusableDelegationSetRequest =
  typeof CreateReusableDelegationSetRequest.Type;

export const DelegationSetAlreadyCreated = ConcurrentModification;

export type DelegationSetAlreadyCreated =
  typeof DelegationSetAlreadyCreated.Type;

export const DelegationSetAlreadyReusable = ConcurrentModification;

export type DelegationSetAlreadyReusable =
  typeof DelegationSetAlreadyReusable.Type;

export const HostedZoneNotFound = ConcurrentModification;

export type HostedZoneNotFound = typeof HostedZoneNotFound.Type;

export const CreateTrafficPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      Document: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(102400),
      ),
      Comment: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  ),
);

export type CreateTrafficPolicyRequest = typeof CreateTrafficPolicyRequest.Type;

export const InvalidTrafficPolicyDocument = ConcurrentModification;

export type InvalidTrafficPolicyDocument =
  typeof InvalidTrafficPolicyDocument.Type;

export const TooManyTrafficPolicies = ConcurrentModification;

export type TooManyTrafficPolicies = typeof TooManyTrafficPolicies.Type;

export const TrafficPolicyAlreadyExists = ConcurrentModification;

export type TrafficPolicyAlreadyExists = typeof TrafficPolicyAlreadyExists.Type;

export const CreateTrafficPolicyInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        TTL: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
        TrafficPolicyId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(36),
        ),
        TrafficPolicyVersion: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      }),
    ),
  );

export type CreateTrafficPolicyInstanceRequest =
  typeof CreateTrafficPolicyInstanceRequest.Type;

export const NoSuchTrafficPolicy = ConcurrentModification;

export type NoSuchTrafficPolicy = typeof NoSuchTrafficPolicy.Type;

export const TooManyTrafficPolicyInstances = ConcurrentModification;

export type TooManyTrafficPolicyInstances =
  typeof TooManyTrafficPolicyInstances.Type;

export const TrafficPolicyInstanceAlreadyExists = ConcurrentModification;

export type TrafficPolicyInstanceAlreadyExists =
  typeof TrafficPolicyInstanceAlreadyExists.Type;

export const CreateTrafficPolicyVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        Document: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(102400),
        ),
        Comment: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      }),
    ),
  );

export type CreateTrafficPolicyVersionRequest =
  typeof CreateTrafficPolicyVersionRequest.Type;

export const TooManyTrafficPolicyVersionsForCurrentPolicy =
  ConcurrentModification;

export type TooManyTrafficPolicyVersionsForCurrentPolicy =
  typeof TooManyTrafficPolicyVersionsForCurrentPolicy.Type;

export const TooManyVPCAssociationAuthorizations = ConcurrentModification;

export type TooManyVPCAssociationAuthorizations =
  typeof TooManyVPCAssociationAuthorizations.Type;

export const DeactivateKeySigningKeyRequest = ActivateKeySigningKeyRequest;

export type DeactivateKeySigningKeyRequest =
  typeof DeactivateKeySigningKeyRequest.Type;

export const KeySigningKeyInParentDSRecord = ConcurrentModification;

export type KeySigningKeyInParentDSRecord =
  typeof KeySigningKeyInParentDSRecord.Type;

export const KeySigningKeyInUse = ConcurrentModification;

export type KeySigningKeyInUse = typeof KeySigningKeyInUse.Type;

export const DeleteCidrCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(schemaPattern),
    }),
);

export type DeleteCidrCollectionRequest =
  typeof DeleteCidrCollectionRequest.Type;

export const DeleteCidrCollectionResponse = ChangeTagsForResourceResponse;

export type DeleteCidrCollectionResponse =
  typeof DeleteCidrCollectionResponse.Type;

export const CidrCollectionInUseException = CidrBlockInUseException;

export type CidrCollectionInUseException =
  typeof CidrCollectionInUseException.Type;

export const DeleteHealthCheckRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HealthCheckId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
  }),
);

export type DeleteHealthCheckRequest = typeof DeleteHealthCheckRequest.Type;

export const DeleteHealthCheckResponse = ChangeTagsForResourceResponse;

export type DeleteHealthCheckResponse = typeof DeleteHealthCheckResponse.Type;

export const HealthCheckInUse = ConcurrentModification;

export type HealthCheckInUse = typeof HealthCheckInUse.Type;

export const DeleteHealthCheckSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HealthCheckSourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
    }),
);

export type DeleteHealthCheckSourceRequest =
  typeof DeleteHealthCheckSourceRequest.Type;

export const DeleteHostedZoneRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
  }),
);

export type DeleteHostedZoneRequest = typeof DeleteHostedZoneRequest.Type;

export const HostedZoneNotEmpty = ConcurrentModification;

export type HostedZoneNotEmpty = typeof HostedZoneNotEmpty.Type;

export const DeleteKeySigningKeyRequest = ActivateKeySigningKeyRequest;

export type DeleteKeySigningKeyRequest = typeof DeleteKeySigningKeyRequest.Type;

export const DeleteQueryLoggingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    }),
);

export type DeleteQueryLoggingConfigRequest =
  typeof DeleteQueryLoggingConfigRequest.Type;

export const DeleteQueryLoggingConfigResponse = ChangeTagsForResourceResponse;

export type DeleteQueryLoggingConfigResponse =
  typeof DeleteQueryLoggingConfigResponse.Type;

export const NoSuchQueryLoggingConfig = ConcurrentModification;

export type NoSuchQueryLoggingConfig = typeof NoSuchQueryLoggingConfig.Type;

export const DeleteResourceRecordSetProtectionsResponse =
  ChangeTagsForResourceResponse;

export type DeleteResourceRecordSetProtectionsResponse =
  typeof DeleteResourceRecordSetProtectionsResponse.Type;

export const DeleteReusableDelegationSetRequest = DeleteHostedZoneRequest;

export type DeleteReusableDelegationSetRequest =
  typeof DeleteReusableDelegationSetRequest.Type;

export const DeleteReusableDelegationSetResponse =
  ChangeTagsForResourceResponse;

export type DeleteReusableDelegationSetResponse =
  typeof DeleteReusableDelegationSetResponse.Type;

export const DelegationSetInUse = ConcurrentModification;

export type DelegationSetInUse = typeof DelegationSetInUse.Type;

export const DeleteTrafficPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    Version: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  }),
);

export type DeleteTrafficPolicyRequest = typeof DeleteTrafficPolicyRequest.Type;

export const DeleteTrafficPolicyResponse = ChangeTagsForResourceResponse;

export type DeleteTrafficPolicyResponse =
  typeof DeleteTrafficPolicyResponse.Type;

export const TrafficPolicyInUse = ConcurrentModification;

export type TrafficPolicyInUse = typeof TrafficPolicyInUse.Type;

export const DeleteTrafficPolicyInstanceRequest =
  DeleteQueryLoggingConfigRequest;

export type DeleteTrafficPolicyInstanceRequest =
  typeof DeleteTrafficPolicyInstanceRequest.Type;

export const DeleteTrafficPolicyInstanceResponse =
  ChangeTagsForResourceResponse;

export type DeleteTrafficPolicyInstanceResponse =
  typeof DeleteTrafficPolicyInstanceResponse.Type;

export const NoSuchTrafficPolicyInstance = ConcurrentModification;

export type NoSuchTrafficPolicyInstance =
  typeof NoSuchTrafficPolicyInstance.Type;

export const DeleteVPCAssociationAuthorizationResponse =
  ChangeTagsForResourceResponse;

export type DeleteVPCAssociationAuthorizationResponse =
  typeof DeleteVPCAssociationAuthorizationResponse.Type;

export const VPCAssociationAuthorizationNotFound = ConcurrentModification;

export type VPCAssociationAuthorizationNotFound =
  typeof VPCAssociationAuthorizationNotFound.Type;

export const DisableHostedZoneDNSSECRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
    }),
);

export type DisableHostedZoneDNSSECRequest =
  typeof DisableHostedZoneDNSSECRequest.Type;

export const DNSSECNotFound = ConcurrentModification;

export type DNSSECNotFound = typeof DNSSECNotFound.Type;

export const LastVPCAssociation = ConcurrentModification;

export type LastVPCAssociation = typeof LastVPCAssociation.Type;

export const VPCAssociationNotFound = ConcurrentModification;

export type VPCAssociationNotFound = typeof VPCAssociationNotFound.Type;

export const EnableHostedZoneDNSSECRequest = DisableHostedZoneDNSSECRequest;

export type EnableHostedZoneDNSSECRequest =
  typeof EnableHostedZoneDNSSECRequest.Type;

export const HostedZonePartiallyDelegated = ConcurrentModification;

export type HostedZonePartiallyDelegated =
  typeof HostedZonePartiallyDelegated.Type;

export const KeySigningKeyWithActiveStatusNotFound = ConcurrentModification;

export type KeySigningKeyWithActiveStatusNotFound =
  typeof KeySigningKeyWithActiveStatusNotFound.Type;

export const GetChangeRequest = ChangeCidrCollectionResponse;

export type GetChangeRequest = typeof GetChangeRequest.Type;

export const NoSuchChange = ConcurrentModification;

export type NoSuchChange = typeof NoSuchChange.Type;

export const GetCheckerIpRangesRequest = ChangeTagsForResourceResponse;

export type GetCheckerIpRangesRequest = typeof GetCheckerIpRangesRequest.Type;

export const GetCheckerIpRangesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CheckerIpRanges: awsXmlList(Schema_Array(Schema_String), "member"),
  }),
);

export type GetCheckerIpRangesResponse = typeof GetCheckerIpRangesResponse.Type;

export const GetDNSSECRequest = DisableHostedZoneDNSSECRequest;

export type GetDNSSECRequest = typeof GetDNSSECRequest.Type;

export const GetGeoLocationRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ContinentCode: optionalKey(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(2)),
      ),
      CountryCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2)),
      ),
      SubdivisionCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(3)),
      ),
    }),
  ),
);

export type GetGeoLocationRequest = typeof GetGeoLocationRequest.Type;

export const NoSuchGeoLocation = ConcurrentModification;

export type NoSuchGeoLocation = typeof NoSuchGeoLocation.Type;

export const GetHealthCheckRequest = DeleteHealthCheckRequest;

export type GetHealthCheckRequest = typeof GetHealthCheckRequest.Type;

export const IncompatibleVersion = ConcurrentModification;

export type IncompatibleVersion = typeof IncompatibleVersion.Type;

export const GetHealthCheckCountRequest = ChangeTagsForResourceResponse;

export type GetHealthCheckCountRequest = typeof GetHealthCheckCountRequest.Type;

export const GetHealthCheckCountResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HealthCheckCount: Schema_Number.check(Schema_isFinite()),
    }),
);

export type GetHealthCheckCountResponse =
  typeof GetHealthCheckCountResponse.Type;

export const GetHealthCheckLastFailureReasonRequest = DeleteHealthCheckRequest;

export type GetHealthCheckLastFailureReasonRequest =
  typeof GetHealthCheckLastFailureReasonRequest.Type;

export const GetHealthCheckSourceRequest = DeleteHealthCheckSourceRequest;

export type GetHealthCheckSourceRequest =
  typeof GetHealthCheckSourceRequest.Type;

export const GetHealthCheckStatusRequest = DeleteHealthCheckRequest;

export type GetHealthCheckStatusRequest =
  typeof GetHealthCheckStatusRequest.Type;

export const GetHostedZoneRequest = DeleteHostedZoneRequest;

export type GetHostedZoneRequest = typeof GetHostedZoneRequest.Type;

export const GetHostedZoneChangeBatchRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      ChangeId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    }),
);

export type GetHostedZoneChangeBatchRequest =
  typeof GetHostedZoneChangeBatchRequest.Type;

export const FeatureNotEnabled = ConcurrentModification;

export type FeatureNotEnabled = typeof FeatureNotEnabled.Type;

export const GetHostedZoneCountRequest = ChangeTagsForResourceResponse;

export type GetHostedZoneCountRequest = typeof GetHostedZoneCountRequest.Type;

export const GetHostedZoneCountResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostedZoneCount: Schema_Number.check(Schema_isFinite()),
  }),
);

export type GetHostedZoneCountResponse = typeof GetHostedZoneCountResponse.Type;

export const HostedZoneNotPrivate = ConcurrentModification;

export type HostedZoneNotPrivate = typeof HostedZoneNotPrivate.Type;

export const GetQueryLoggingConfigRequest = DeleteQueryLoggingConfigRequest;

export type GetQueryLoggingConfigRequest =
  typeof GetQueryLoggingConfigRequest.Type;

export const GetReusableDelegationSetRequest = DeleteHostedZoneRequest;

export type GetReusableDelegationSetRequest =
  typeof GetReusableDelegationSetRequest.Type;

export const GetTrafficPolicyRequest = DeleteTrafficPolicyRequest;

export type GetTrafficPolicyRequest = typeof GetTrafficPolicyRequest.Type;

export const GetTrafficPolicyInstanceRequest = DeleteQueryLoggingConfigRequest;

export type GetTrafficPolicyInstanceRequest =
  typeof GetTrafficPolicyInstanceRequest.Type;

export const GetTrafficPolicyInstanceCountRequest =
  ChangeTagsForResourceResponse;

export type GetTrafficPolicyInstanceCountRequest =
  typeof GetTrafficPolicyInstanceCountRequest.Type;

export const GetTrafficPolicyInstanceCountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficPolicyInstanceCount: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type GetTrafficPolicyInstanceCountResponse =
  typeof GetTrafficPolicyInstanceCountResponse.Type;

export const ListCidrBlocksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CollectionId: Schema_String.check(schemaPattern),
    LocationName: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(16), schemaPattern_2),
    ),
    NextToken: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    ),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
  }),
);

export type ListCidrBlocksRequest = typeof ListCidrBlocksRequest.Type;

export const NoSuchCidrLocationException = CidrBlockInUseException;

export type NoSuchCidrLocationException =
  typeof NoSuchCidrLocationException.Type;

export const ListCidrCollectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type ListCidrCollectionsRequest = typeof ListCidrCollectionsRequest.Type;

export const ListCidrLocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CollectionId: Schema_String.check(schemaPattern),
    NextToken: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    ),
    MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
  }),
);

export type ListCidrLocationsRequest = typeof ListCidrLocationsRequest.Type;

export const ListGeoLocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      StartContinentCode: optionalKey(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(2)),
      ),
      StartCountryCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2)),
      ),
      StartSubdivisionCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(3)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type ListGeoLocationsRequest = typeof ListGeoLocationsRequest.Type;

export const ListHealthCheckSourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ),
        MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type ListHealthCheckSourcesRequest =
  typeof ListHealthCheckSourcesRequest.Type;

export const ListHealthChecksRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type ListHealthChecksRequest = typeof ListHealthChecksRequest.Type;

export const ListHealthChecksBySourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HealthCheckSourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      Marker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type ListHealthChecksBySourceRequest =
  typeof ListHealthChecksBySourceRequest.Type;

export const InvalidPaginationToken = ConcurrentModification;

export type InvalidPaginationToken = typeof InvalidPaginationToken.Type;

export const ListHostedZonesByNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DNSName: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
        HostedZoneId: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
        ),
        MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type ListHostedZonesByNameRequest =
  typeof ListHostedZonesByNameRequest.Type;

export const ListQueryLoggingConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        HostedZoneId: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
        ),
        NextToken: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
        MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type ListQueryLoggingConfigsRequest =
  typeof ListQueryLoggingConfigsRequest.Type;

export const ListReusableDelegationSetsRequest = ListHealthChecksRequest;

export type ListReusableDelegationSetsRequest =
  typeof ListReusableDelegationSetsRequest.Type;

export const ListTrafficPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TrafficPolicyIdMarker: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type ListTrafficPoliciesRequest = typeof ListTrafficPoliciesRequest.Type;

export const ListTrafficPolicyVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      TrafficPolicyVersionMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type ListTrafficPolicyVersionsRequest =
  typeof ListTrafficPolicyVersionsRequest.Type;

export const ListVPCAssociationAuthorizationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type ListVPCAssociationAuthorizationsRequest =
  typeof ListVPCAssociationAuthorizationsRequest.Type;

export const HealthCheckVersionMismatch = ConcurrentModification;

export type HealthCheckVersionMismatch = typeof HealthCheckVersionMismatch.Type;

export const UpdateHostedZoneCommentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Id: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
        Comment: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
        ),
      }),
    ),
);

export type UpdateHostedZoneCommentRequest =
  typeof UpdateHostedZoneCommentRequest.Type;

export const UpdateHostedZoneFeaturesResponse = ChangeTagsForResourceResponse;

export type UpdateHostedZoneFeaturesResponse =
  typeof UpdateHostedZoneFeaturesResponse.Type;

export const UpdateHostedZoneTierResponse = ChangeTagsForResourceResponse;

export type UpdateHostedZoneTierResponse =
  typeof UpdateHostedZoneTierResponse.Type;

export const UpdateTrafficPolicyCommentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        Version: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
        Comment: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      }),
    ),
  );

export type UpdateTrafficPolicyCommentRequest =
  typeof UpdateTrafficPolicyCommentRequest.Type;

export const UpdateTrafficPolicyInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
        TTL: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
        TrafficPolicyId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(36),
        ),
        TrafficPolicyVersion: Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      }),
    ),
  );

export type UpdateTrafficPolicyInstanceRequest =
  typeof UpdateTrafficPolicyInstanceRequest.Type;

export const ConflictingTypes = ConcurrentModification;

export type ConflictingTypes = typeof ConflictingTypes.Type;

export const TagResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("healthcheck"),
    Literal("hostedzone"),
    Literal("healthchecksource"),
  ]).annotate({ identifier: "TagResourceType" }),
);

export type TagResourceType = typeof TagResourceType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Key: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
      Value: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const CidrCollection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
      Id: optionalKey(Schema_String.check(schemaPattern)),
      Name: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      Version: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "CidrCollection" }),
  ),
);

export type CidrCollection = typeof CidrCollection.Type;

export const HealthCheckSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_PENDING"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_COMPLETED"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_PENDING"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_COMPLETED"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "HealthCheckSourceStatus" }),
);

export type HealthCheckSourceStatus = typeof HealthCheckSourceStatus.Type;

export const DelegationSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    CallerReference: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    NameServers: awsXmlList(
      Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ).check(isMinLength(1)),
      "NameServer",
    ),
  }).annotate({ identifier: "DelegationSet" }),
);

export type DelegationSet = typeof DelegationSet.Type;

export const KeySigningKey = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(128)),
      ),
      KmsArn: optionalKey(Schema_String),
      Flag: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      SigningAlgorithmMnemonic: optionalKey(Schema_String),
      SigningAlgorithmType: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      DigestAlgorithmMnemonic: optionalKey(Schema_String),
      DigestAlgorithmType: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      KeyTag: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      DigestValue: optionalKey(Schema_String),
      PublicKey: optionalKey(Schema_String),
      DSRecord: optionalKey(Schema_String),
      DNSKEYRecord: optionalKey(Schema_String),
      Status: optionalKey(
        Schema_String.check(isMinCodePoints(5), isMaxCodePoints(150)),
      ),
      StatusMessage: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
      CreatedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      LastModifiedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "KeySigningKey" }),
  ),
);

export type KeySigningKey = typeof KeySigningKey.Type;

export const QueryLoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    HostedZoneId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    CloudWatchLogsLogGroupArn: Schema_String,
  }).annotate({ identifier: "QueryLoggingConfig" }),
);

export type QueryLoggingConfig = typeof QueryLoggingConfig.Type;

export const AccountLimitType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MAX_HEALTH_CHECKS_BY_OWNER"),
    Literal("MAX_HOSTED_ZONES_BY_OWNER"),
    Literal("MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER"),
    Literal("MAX_REUSABLE_DELEGATION_SETS_BY_OWNER"),
    Literal("MAX_TRAFFIC_POLICIES_BY_OWNER"),
    Literal("MAX_HEALTH_CHECK_SOURCES_BY_OWNER"),
  ]).annotate({ identifier: "AccountLimitType" }),
);

export type AccountLimitType = typeof AccountLimitType.Type;

export const DNSSECStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServeSignature: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
      StatusMessage: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    }).annotate({ identifier: "DNSSECStatus" }),
  ),
);

export type DNSSECStatus = typeof DNSSECStatus.Type;

export const GeoLocationDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ContinentCode: optionalKey(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(2)),
      ),
      ContinentName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32)),
      ),
      CountryCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2)),
      ),
      CountryName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      SubdivisionCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(3)),
      ),
      SubdivisionName: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    }).annotate({ identifier: "GeoLocationDetails" }),
  ),
);

export type GeoLocationDetails = typeof GeoLocationDetails.Type;

export const HostedZoneLimitType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MAX_RRSETS_BY_ZONE"),
    Literal("MAX_VPCS_ASSOCIATED_BY_ZONE"),
  ]).annotate({ identifier: "HostedZoneLimitType" }),
);

export type HostedZoneLimitType = typeof HostedZoneLimitType.Type;

export const ReusableDelegationSetLimitType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("MAX_ZONES_BY_REUSABLE_DELEGATION_SET").annotate({
      identifier: "ReusableDelegationSetLimitType",
    }),
);

export type ReusableDelegationSetLimitType =
  typeof ReusableDelegationSetLimitType.Type;

export const CidrBlockSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CidrBlock: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_6,
        ),
      ),
      LocationName: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(16),
          schemaPattern_2,
        ),
      ),
    }).annotate({ identifier: "CidrBlockSummary" }),
  ),
);

export type CidrBlockSummary = typeof CidrBlockSummary.Type;

export const CollectionSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_6,
        ),
      ),
      Id: optionalKey(Schema_String.check(schemaPattern)),
      Name: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
      Version: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "CollectionSummary" }),
  ),
);

export type CollectionSummary = typeof CollectionSummary.Type;

export const LocationSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LocationName: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(16),
          schemaPattern_7,
        ),
      ),
    }).annotate({ identifier: "LocationSummary" }),
  ),
);

export type LocationSummary = typeof LocationSummary.Type;

export const ChangeHistorySortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "ChangeHistorySortOrder",
  }),
);

export type ChangeHistorySortOrder = typeof ChangeHistorySortOrder.Type;

export const HostedZoneType = /* @__PURE__ */ initializeSchema(() =>
  Literal("PrivateHostedZone").annotate({ identifier: "HostedZoneType" }),
);

export type HostedZoneType = typeof HostedZoneType.Type;

export const VPCRegion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("us-east-1"),
    Literal("us-east-2"),
    Literal("us-west-1"),
    Literal("us-west-2"),
    Literal("eu-west-1"),
    Literal("eu-west-2"),
    Literal("eu-west-3"),
    Literal("eu-central-1"),
    Literal("eu-central-2"),
    Literal("ap-east-1"),
    Literal("me-south-1"),
    Literal("us-gov-west-1"),
    Literal("us-gov-east-1"),
    Literal("us-iso-east-1"),
    Literal("us-iso-west-1"),
    Literal("us-isob-east-1"),
    Literal("me-central-1"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-southeast-3"),
    Literal("ap-south-1"),
    Literal("ap-south-2"),
    Literal("ap-northeast-1"),
    Literal("ap-northeast-2"),
    Literal("ap-northeast-3"),
    Literal("eu-north-1"),
    Literal("sa-east-1"),
    Literal("ca-central-1"),
    Literal("cn-north-1"),
    Literal("cn-northwest-1"),
    Literal("af-south-1"),
    Literal("eu-south-1"),
    Literal("eu-south-2"),
    Literal("ap-southeast-4"),
    Literal("il-central-1"),
    Literal("ca-west-1"),
    Literal("ap-southeast-5"),
    Literal("mx-central-1"),
    Literal("us-isof-south-1"),
    Literal("us-isof-east-1"),
    Literal("ap-southeast-7"),
    Literal("ap-east-2"),
    Literal("eu-isoe-west-1"),
    Literal("ap-southeast-6"),
    Literal("us-isob-west-1"),
    Literal("eusc-de-east-1"),
    Literal("sa-west-1"),
  ]).annotate({ identifier: "VPCRegion" }),
);

export type VPCRegion = typeof VPCRegion.Type;

export const RRType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SOA"),
    Literal("A"),
    Literal("TXT"),
    Literal("NS"),
    Literal("CNAME"),
    Literal("MX"),
    Literal("NAPTR"),
    Literal("PTR"),
    Literal("SRV"),
    Literal("SPF"),
    Literal("AAAA"),
    Literal("CAA"),
    Literal("DS"),
    Literal("TLSA"),
    Literal("SSHFP"),
    Literal("SVCB"),
    Literal("HTTPS"),
  ]).annotate({ identifier: "RRType" }),
);

export type RRType = typeof RRType.Type;

export const HealthCheckRegion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("us-east-1"),
    Literal("us-west-1"),
    Literal("us-west-2"),
    Literal("eu-west-1"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-northeast-1"),
    Literal("sa-east-1"),
  ]).annotate({ identifier: "HealthCheckRegion" }),
);

export type HealthCheckRegion = typeof HealthCheckRegion.Type;

export const InsufficientDataHealthStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("Healthy"),
      Literal("Unhealthy"),
      Literal("LastKnownStatus"),
    ]).annotate({ identifier: "InsufficientDataHealthStatus" }),
);

export type InsufficientDataHealthStatus =
  typeof InsufficientDataHealthStatus.Type;

export const ResettableElementName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FullyQualifiedDomainName"),
    Literal("Regions"),
    Literal("ResourcePath"),
    Literal("ChildHealthChecks"),
  ]).annotate({ identifier: "ResettableElementName" }),
);

export type ResettableElementName = typeof ResettableElementName.Type;

export const HostedZoneTier = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STANDARD"), Literal("ADVANCED")]).annotate({
    identifier: "HostedZoneTier",
  }),
);

export type HostedZoneTier = typeof HostedZoneTier.Type;

export const ChangeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING"), Literal("INSYNC")]).annotate({
    identifier: "ChangeStatus",
  }),
);

export type ChangeStatus = typeof ChangeStatus.Type;

export const CidrCollectionChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUT"), Literal("DELETE_IF_EXISTS")]).annotate({
    identifier: "CidrCollectionChangeAction",
  }),
);

export type CidrCollectionChangeAction = typeof CidrCollectionChangeAction.Type;

export const HealthCheckType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("HTTP"),
    Literal("HTTPS"),
    Literal("HTTP_STR_MATCH"),
    Literal("HTTPS_STR_MATCH"),
    Literal("TCP"),
    Literal("CALCULATED"),
    Literal("CLOUDWATCH_METRIC"),
    Literal("RECOVERY_CONTROL"),
  ]).annotate({ identifier: "HealthCheckType" }),
);

export type HealthCheckType = typeof HealthCheckType.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC"), Literal("PRIVATE")]).annotate({
    identifier: "EndpointType",
  }),
);

export type EndpointType = typeof EndpointType.Type;

export const LinkedService = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ServicePrincipal: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
      Description: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    }).annotate({ identifier: "LinkedService" }),
  ),
);

export type LinkedService = typeof LinkedService.Type;

export const SubnetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    AvailabilityZoneId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    SecurityGroupIdList: awsXmlList(
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ).check(isMinLength(1), isMaxLength(10)),
      "SecurityGroupId",
    ),
  }).annotate({ identifier: "SubnetConfiguration" }),
);

export type SubnetConfiguration = typeof SubnetConfiguration.Type;

export const ChangeGuardrailName = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NS_FORMAT_CHECK"),
    Literal("NS_DELEGATION_AUTHORITY_CHECK"),
    Literal("NS_OCCLUSION_CHECK"),
    Literal("ALIAS_TARGET_CHECK"),
    Literal("ACTIVE_RECORD_CHECK"),
    Literal("ACTIVE_DELEGATION_CHECK"),
  ]).annotate({ identifier: "ChangeGuardrailName" }),
);

export type ChangeGuardrailName = typeof ChangeGuardrailName.Type;

export const ChangeGuardrailStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "ChangeGuardrailStatus",
  }),
);

export type ChangeGuardrailStatus = typeof ChangeGuardrailStatus.Type;

export const StatusReport = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(Schema_String),
      CheckedTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "StatusReport" }),
  ),
);

export type StatusReport = typeof StatusReport.Type;

export const HealthCheckSourceStatusReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("INSUFFICIENT_SUBNET_IPS"),
      Literal("EC2_LIMIT_EXCEEDED"),
      Literal("INVALID_SUBNET"),
      Literal("INVALID_SECURITY_GROUP"),
      Literal("INVALID_CONFIGURATION"),
      Literal("SLR_MISSING_OR_NOT_ASSUMABLE"),
      Literal("INTERNAL_ERROR"),
    ]).annotate({ identifier: "HealthCheckSourceStatusReasonCode" }),
  );

export type HealthCheckSourceStatusReasonCode =
  typeof HealthCheckSourceStatusReasonCode.Type;

export const ChangeHistoryOperation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateHostedZone"),
    Literal("DeleteHostedZone"),
    Literal("ChangeResourceRecordSets"),
  ]).annotate({ identifier: "ChangeHistoryOperation" }),
);

export type ChangeHistoryOperation = typeof ChangeHistoryOperation.Type;

export const HostedZoneOwner = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      OwningAccount: optionalKey(Schema_String),
      OwningService: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
      ),
    }).annotate({ identifier: "HostedZoneOwner" }),
  ),
);

export type HostedZoneOwner = typeof HostedZoneOwner.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CREATE"), Literal("DELETE"), Literal("UPSERT")]).annotate({
    identifier: "ChangeAction",
  }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const ResourceRecordSetRegion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("us-east-1"),
    Literal("us-east-2"),
    Literal("us-west-1"),
    Literal("us-west-2"),
    Literal("ca-central-1"),
    Literal("eu-west-1"),
    Literal("eu-west-2"),
    Literal("eu-west-3"),
    Literal("eu-central-1"),
    Literal("eu-central-2"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-southeast-3"),
    Literal("ap-northeast-1"),
    Literal("ap-northeast-2"),
    Literal("ap-northeast-3"),
    Literal("eu-north-1"),
    Literal("sa-east-1"),
    Literal("cn-north-1"),
    Literal("cn-northwest-1"),
    Literal("ap-east-1"),
    Literal("me-south-1"),
    Literal("me-central-1"),
    Literal("ap-south-1"),
    Literal("ap-south-2"),
    Literal("af-south-1"),
    Literal("eu-south-1"),
    Literal("eu-south-2"),
    Literal("ap-southeast-4"),
    Literal("il-central-1"),
    Literal("ca-west-1"),
    Literal("ap-southeast-5"),
    Literal("mx-central-1"),
    Literal("ap-southeast-7"),
    Literal("us-gov-east-1"),
    Literal("us-gov-west-1"),
    Literal("ap-east-2"),
    Literal("ap-southeast-6"),
    Literal("eusc-de-east-1"),
    Literal("sa-west-1"),
  ]).annotate({ identifier: "ResourceRecordSetRegion" }),
);

export type ResourceRecordSetRegion = typeof ResourceRecordSetRegion.Type;

export const GeoLocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ContinentCode: optionalKey(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(2)),
      ),
      CountryCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2)),
      ),
      SubdivisionCode: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(3)),
      ),
    }).annotate({ identifier: "GeoLocation" }),
  ),
);

export type GeoLocation = typeof GeoLocation.Type;

export const ResourceRecordSetFailover = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PRIMARY"), Literal("SECONDARY")]).annotate({
    identifier: "ResourceRecordSetFailover",
  }),
);

export type ResourceRecordSetFailover = typeof ResourceRecordSetFailover.Type;

export const ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4000)),
  }).annotate({ identifier: "ResourceRecord" }),
);

export type ResourceRecord = typeof ResourceRecord.Type;

export const AliasTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostedZoneId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    DNSName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    EvaluateTargetHealth: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "AliasTarget" }),
);

export type AliasTarget = typeof AliasTarget.Type;

export const CidrRoutingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CollectionId: Schema_String.check(schemaPattern),
    LocationName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "CidrRoutingConfig" }),
);

export type CidrRoutingConfig = typeof CidrRoutingConfig.Type;

export const CloudWatchRegion = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("us-east-1"),
    Literal("us-east-2"),
    Literal("us-west-1"),
    Literal("us-west-2"),
    Literal("ca-central-1"),
    Literal("eu-central-1"),
    Literal("eu-central-2"),
    Literal("eu-west-1"),
    Literal("eu-west-2"),
    Literal("eu-west-3"),
    Literal("ap-east-1"),
    Literal("me-south-1"),
    Literal("me-central-1"),
    Literal("ap-south-1"),
    Literal("ap-south-2"),
    Literal("ap-southeast-1"),
    Literal("ap-southeast-2"),
    Literal("ap-southeast-3"),
    Literal("ap-northeast-1"),
    Literal("ap-northeast-2"),
    Literal("ap-northeast-3"),
    Literal("eu-north-1"),
    Literal("sa-east-1"),
    Literal("cn-northwest-1"),
    Literal("cn-north-1"),
    Literal("af-south-1"),
    Literal("eu-south-1"),
    Literal("eu-south-2"),
    Literal("us-gov-west-1"),
    Literal("us-gov-east-1"),
    Literal("us-iso-east-1"),
    Literal("us-iso-west-1"),
    Literal("us-isob-east-1"),
    Literal("ap-southeast-4"),
    Literal("il-central-1"),
    Literal("ca-west-1"),
    Literal("ap-southeast-5"),
    Literal("mx-central-1"),
    Literal("us-isof-south-1"),
    Literal("us-isof-east-1"),
    Literal("ap-southeast-7"),
    Literal("ap-east-2"),
    Literal("eu-isoe-west-1"),
    Literal("ap-southeast-6"),
    Literal("us-isob-west-1"),
    Literal("eusc-de-east-1"),
    Literal("sa-west-1"),
  ]).annotate({ identifier: "CloudWatchRegion" }),
);

export type CloudWatchRegion = typeof CloudWatchRegion.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("GreaterThanOrEqualToThreshold"),
    Literal("GreaterThanThreshold"),
    Literal("LessThanThreshold"),
    Literal("LessThanOrEqualToThreshold"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Average"),
    Literal("Sum"),
    Literal("SampleCount"),
    Literal("Maximum"),
    Literal("Minimum"),
  ]).annotate({ identifier: "Statistic" }),
);

export type Statistic = typeof Statistic.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const AcceleratedRecoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLING"),
    Literal("ENABLE_FAILED"),
    Literal("ENABLING_HOSTED_ZONE_LOCKED"),
    Literal("ENABLED"),
    Literal("DISABLING"),
    Literal("DISABLE_FAILED"),
    Literal("DISABLED"),
    Literal("DISABLING_HOSTED_ZONE_LOCKED"),
  ]).annotate({ identifier: "AcceleratedRecoveryStatus" }),
);

export type AcceleratedRecoveryStatus = typeof AcceleratedRecoveryStatus.Type;

export const FeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENABLED"),
    Literal("DISABLED"),
    Literal("ENABLING"),
    Literal("DISABLING"),
  ]).annotate({ identifier: "FeatureStatus" }),
);

export type FeatureStatus = typeof FeatureStatus.Type;

export const HostedZoneFailureReasons = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AcceleratedRecovery: optionalKey(Schema_String),
    }).annotate({ identifier: "HostedZoneFailureReasons" }),
  ),
);

export type HostedZoneFailureReasons = typeof HostedZoneFailureReasons.Type;

export const Coordinates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Latitude: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(6),
      schemaPattern_8,
    ),
    Longitude: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(7),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Coordinates" }),
);

export type Coordinates = typeof Coordinates.Type;

export const AZAffinityLocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AvailabilityZone"),
    Literal("AvailabilityZoneGroup"),
    Literal("Region"),
    Literal("Partition"),
    Literal("Global"),
  ]).annotate({ identifier: "AZAffinityLocationType" }),
);

export type AZAffinityLocationType = typeof AZAffinityLocationType.Type;

export const FeatureEnablement = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ENABLED"), Literal("DISABLED")]).annotate({
    identifier: "FeatureEnablement",
  }),
);

export type FeatureEnablement = typeof FeatureEnablement.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: TagResourceType,
    ResourceId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTagsForResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ResourceType: TagResourceType,
        ResourceIds: awsXmlList(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
          ).check(isMinLength(1), isMaxLength(10)),
          "ResourceId",
        ),
      }),
    ),
);

export type ListTagsForResourcesRequest =
  typeof ListTagsForResourcesRequest.Type;

export const ChangeTagsForResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ResourceType: TagResourceType,
        ResourceId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(64),
        ),
        AddTags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(1), isMaxLength(10)),
            "Tag",
          ),
        ),
        RemoveTagKeys: optionalKey(
          awsXmlList(
            Schema_Array(
              Schema_String.check(isMinCodePoints(0), isMaxCodePoints(128)),
            ).check(isMinLength(1), isMaxLength(10)),
            "Key",
          ),
        ),
      }),
    ),
);

export type ChangeTagsForResourceRequest =
  typeof ChangeTagsForResourceRequest.Type;

export const ResourceTagSet = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ResourceType: optionalKey(TagResourceType),
      ResourceId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag")),
    }).annotate({ identifier: "ResourceTagSet" }),
  ),
);

export type ResourceTagSet = typeof ResourceTagSet.Type;

export const CreateCidrCollectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Collection: optionalKey(CidrCollection),
        Location: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      }),
    ),
);

export type CreateCidrCollectionResponse =
  typeof CreateCidrCollectionResponse.Type;

export const CreateHealthCheckSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        HealthCheckSourceId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
        HealthCheckSourceStatus: HealthCheckSourceStatus,
        Location: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      }),
    ),
);

export type CreateHealthCheckSourceResponse =
  typeof CreateHealthCheckSourceResponse.Type;

export const DeleteHealthCheckSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HealthCheckSourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      HealthCheckSourceStatus: HealthCheckSourceStatus,
    }),
);

export type DeleteHealthCheckSourceResponse =
  typeof DeleteHealthCheckSourceResponse.Type;

export const CreateReusableDelegationSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DelegationSet: DelegationSet,
        Location: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      }),
    ),
  );

export type CreateReusableDelegationSetResponse =
  typeof CreateReusableDelegationSetResponse.Type;

export const GetReusableDelegationSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DelegationSet: DelegationSet,
    }),
  );

export type GetReusableDelegationSetResponse =
  typeof GetReusableDelegationSetResponse.Type;

export const ListReusableDelegationSetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DelegationSets: awsXmlList(Schema_Array(DelegationSet), "DelegationSet"),
      Marker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      NextMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type ListReusableDelegationSetsResponse =
  typeof ListReusableDelegationSetsResponse.Type;

export const CreateQueryLoggingConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        QueryLoggingConfig: QueryLoggingConfig,
        Location: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      }),
    ),
  );

export type CreateQueryLoggingConfigResponse =
  typeof CreateQueryLoggingConfigResponse.Type;

export const GetQueryLoggingConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueryLoggingConfig: QueryLoggingConfig,
    }),
);

export type GetQueryLoggingConfigResponse =
  typeof GetQueryLoggingConfigResponse.Type;

export const ListQueryLoggingConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      QueryLoggingConfigs: awsXmlList(
        Schema_Array(QueryLoggingConfig),
        "QueryLoggingConfig",
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
);

export type ListQueryLoggingConfigsResponse =
  typeof ListQueryLoggingConfigsResponse.Type;

export const GetAccountLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: AccountLimitType,
  }),
);

export type GetAccountLimitRequest = typeof GetAccountLimitRequest.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: AccountLimitType,
    Value: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "AccountLimit" }),
);

export type AccountLimit = typeof AccountLimit.Type;

export const GetDNSSECResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DNSSECStatus,
    KeySigningKeys: awsXmlList(Schema_Array(KeySigningKey), "member"),
  }),
);

export type GetDNSSECResponse = typeof GetDNSSECResponse.Type;

export const GetGeoLocationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GeoLocationDetails: GeoLocationDetails,
  }),
);

export type GetGeoLocationResponse = typeof GetGeoLocationResponse.Type;

export const ListGeoLocationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GeoLocationDetailsList: awsXmlList(
      Schema_Array(GeoLocationDetails),
      "GeoLocationDetails",
    ),
    IsTruncated: Schema_Boolean.annotate({ default: false }),
    NextContinentCode: optionalKey(
      Schema_String.check(isMinCodePoints(2), isMaxCodePoints(2)),
    ),
    NextCountryCode: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2)),
    ),
    NextSubdivisionCode: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(3)),
    ),
    MaxItems: Schema_Number.check(Schema_isFinite()),
  }),
);

export type ListGeoLocationsResponse = typeof ListGeoLocationsResponse.Type;

export const GetHostedZoneLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: HostedZoneLimitType,
    HostedZoneId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
  }),
);

export type GetHostedZoneLimitRequest = typeof GetHostedZoneLimitRequest.Type;

export const HostedZoneLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: HostedZoneLimitType,
    Value: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "HostedZoneLimit" }),
);

export type HostedZoneLimit = typeof HostedZoneLimit.Type;

export const GetReusableDelegationSetLimitRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: ReusableDelegationSetLimitType,
      DelegationSetId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
    }),
  );

export type GetReusableDelegationSetLimitRequest =
  typeof GetReusableDelegationSetLimitRequest.Type;

export const ReusableDelegationSetLimit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: ReusableDelegationSetLimitType,
    Value: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ReusableDelegationSetLimit" }),
);

export type ReusableDelegationSetLimit = typeof ReusableDelegationSetLimit.Type;

export const ListCidrBlocksResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      CidrBlocks: optionalKey(
        awsXmlList(Schema_Array(CidrBlockSummary), "member"),
      ),
    }),
  ),
);

export type ListCidrBlocksResponse = typeof ListCidrBlocksResponse.Type;

export const ListCidrCollectionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        NextToken: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
        CidrCollections: optionalKey(
          awsXmlList(Schema_Array(CollectionSummary), "member"),
        ),
      }),
    ),
);

export type ListCidrCollectionsResponse =
  typeof ListCidrCollectionsResponse.Type;

export const ListCidrLocationsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      CidrLocations: optionalKey(
        awsXmlList(Schema_Array(LocationSummary), "member"),
      ),
    }),
  ),
);

export type ListCidrLocationsResponse = typeof ListCidrLocationsResponse.Type;

export const ListHostedZoneChangeBatchesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      SubmittedAfter: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
      SubmittedBefore: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
      StartAfterChangeId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      SortOrder: optionalKey(ChangeHistorySortOrder),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListHostedZoneChangeBatchesRequest =
  typeof ListHostedZoneChangeBatchesRequest.Type;

export const ListHostedZonesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
      DelegationSetId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      HostedZoneType: optionalKey(HostedZoneType),
    }),
  ),
);

export type ListHostedZonesRequest = typeof ListHostedZonesRequest.Type;

export const ListHostedZonesByVPCRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VPCId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      VPCRegion: VPCRegion,
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
);

export type ListHostedZonesByVPCRequest =
  typeof ListHostedZonesByVPCRequest.Type;

export const VPC = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      VPCRegion: optionalKey(VPCRegion),
      VPCId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }).annotate({ identifier: "VPC" }),
  ),
);

export type VPC = typeof VPC.Type;

export const ListResourceRecordSetChangesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      RecordName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      RecordType: optionalKey(RRType),
      SubmittedAfter: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
      SubmittedBefore: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(35),
          schemaPattern_4,
        ),
      ),
      SortOrder: optionalKey(ChangeHistorySortOrder),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListResourceRecordSetChangesRequest =
  typeof ListResourceRecordSetChangesRequest.Type;

export const ListResourceRecordSetProtectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      StartRecordName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      StartRecordType: optionalKey(RRType),
      MaxResults: optionalKey(Schema_Number.check(Schema_isFinite())),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListResourceRecordSetProtectionsRequest =
  typeof ListResourceRecordSetProtectionsRequest.Type;

export const ListResourceRecordSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      StartRecordName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      StartRecordType: optionalKey(RRType),
      StartRecordIdentifier: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type ListResourceRecordSetsRequest =
  typeof ListResourceRecordSetsRequest.Type;

export const ListTrafficPolicyInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        HostedZoneIdMarker: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
        ),
        TrafficPolicyInstanceNameMarker: optionalKey(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
        TrafficPolicyInstanceTypeMarker: optionalKey(RRType),
        MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
  );

export type ListTrafficPolicyInstancesRequest =
  typeof ListTrafficPolicyInstancesRequest.Type;

export const ListTrafficPolicyInstancesByHostedZoneRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      TrafficPolicyInstanceNameMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      TrafficPolicyInstanceTypeMarker: optionalKey(RRType),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type ListTrafficPolicyInstancesByHostedZoneRequest =
  typeof ListTrafficPolicyInstancesByHostedZoneRequest.Type;

export const ListTrafficPolicyInstancesByPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficPolicyId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
      TrafficPolicyVersion: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      HostedZoneIdMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      TrafficPolicyInstanceNameMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      TrafficPolicyInstanceTypeMarker: optionalKey(RRType),
      MaxItems: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  );

export type ListTrafficPolicyInstancesByPolicyRequest =
  typeof ListTrafficPolicyInstancesByPolicyRequest.Type;

export const TestDNSAnswerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostedZoneId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    RecordName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    RecordType: RRType,
    ResolverIP: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(45),
        schemaPattern_5,
      ),
    ),
    EDNS0ClientSubnetIP: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(45),
        schemaPattern_5,
      ),
    ),
    EDNS0ClientSubnetMask: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(3)),
    ),
  }),
);

export type TestDNSAnswerRequest = typeof TestDNSAnswerRequest.Type;

export const TestDNSAnswerResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Nameserver: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    RecordName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    RecordType: RRType,
    RecordData: awsXmlList(
      Schema_Array(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
      "RecordDataEntry",
    ),
    ResponseCode: Schema_String,
    Protocol: Schema_String,
  }),
);

export type TestDNSAnswerResponse = typeof TestDNSAnswerResponse.Type;

export const ResourceRecordSetProtectionConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RecordName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
      ),
      RecordType: RRType,
      Comment: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    }).annotate({ identifier: "ResourceRecordSetProtectionConfig" }),
  );

export type ResourceRecordSetProtectionConfig =
  typeof ResourceRecordSetProtectionConfig.Type;

export const ProtectionError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecordName: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    RecordType: RRType,
    Code: Schema_String,
    Message: Schema_String,
  }).annotate({ identifier: "ProtectionError" }),
);

export type ProtectionError = typeof ProtectionError.Type;

export const TrafficPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    Version: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
    Type: RRType,
    Document: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(102400)),
    Comment: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    ),
  }).annotate({ identifier: "TrafficPolicy" }),
);

export type TrafficPolicy = typeof TrafficPolicy.Type;

export const TrafficPolicyInstance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    HostedZoneId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    TTL: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    State: Schema_String,
    Message: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    TrafficPolicyId: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    TrafficPolicyVersion: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    TrafficPolicyType: RRType,
  }).annotate({ identifier: "TrafficPolicyInstance" }),
);

export type TrafficPolicyInstance = typeof TrafficPolicyInstance.Type;

export const ResourceRecordSetProtectionKey = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecordName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
      ),
      RecordType: RRType,
    }).annotate({ identifier: "ResourceRecordSetProtectionKey" }),
);

export type ResourceRecordSetProtectionKey =
  typeof ResourceRecordSetProtectionKey.Type;

export const ResourceRecordSetProtection = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RecordName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
      ),
      RecordType: RRType,
      Comment: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    }).annotate({ identifier: "ResourceRecordSetProtection" }),
);

export type ResourceRecordSetProtection =
  typeof ResourceRecordSetProtection.Type;

export const TrafficPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
    Type: RRType,
    LatestVersion: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    TrafficPolicyCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  }).annotate({ identifier: "TrafficPolicySummary" }),
);

export type TrafficPolicySummary = typeof TrafficPolicySummary.Type;

export const UpdateHostedZoneTierRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        HostedZoneTier: HostedZoneTier,
        DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      }),
    ),
);

export type UpdateHostedZoneTierRequest =
  typeof UpdateHostedZoneTierRequest.Type;

export const HostedZoneConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Comment: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
      PrivateZone: optionalKey(Schema_Boolean.annotate({ default: false })),
      HostedZoneTier: optionalKey(HostedZoneTier),
    }).annotate({ identifier: "HostedZoneConfig" }),
  ),
);

export type HostedZoneConfig = typeof HostedZoneConfig.Type;

export const ChangeInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    Status: ChangeStatus,
    SubmittedAt: Schema_String.annotate({ format: "date-time" }),
    Comment: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ),
  }).annotate({ identifier: "ChangeInfo" }),
);

export type ChangeInfo = typeof ChangeInfo.Type;

export const CidrCollectionChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LocationName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16),
      schemaPattern_2,
    ),
    Action: CidrCollectionChangeAction,
    CidrList: awsXmlList(
      Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_6,
        ),
      ).check(isMinLength(1), isMaxLength(1000)),
      "Cidr",
    ),
  }).annotate({ identifier: "CidrCollectionChange" }),
);

export type CidrCollectionChange = typeof CidrCollectionChange.Type;

export const HealthCheckSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    VpcId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    SubnetConfigurationList: awsXmlList(
      Schema_Array(SubnetConfiguration).check(isMinLength(2), isMaxLength(3)),
      "SubnetConfiguration",
    ),
  }).annotate({ identifier: "HealthCheckSourceConfig" }),
);

export type HealthCheckSourceConfig = typeof HealthCheckSourceConfig.Type;

export const ChangeGuardrail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ChangeGuardrailName,
    Status: ChangeGuardrailStatus,
  }).annotate({ identifier: "ChangeGuardrail" }),
);

export type ChangeGuardrail = typeof ChangeGuardrail.Type;

export const HealthCheckObservation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Region: optionalKey(HealthCheckRegion),
      IPAddress: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(45),
          schemaPattern_5,
        ),
      ),
      StatusReport: optionalKey(StatusReport),
    }).annotate({ identifier: "HealthCheckObservation" }),
  ),
);

export type HealthCheckObservation = typeof HealthCheckObservation.Type;

export const ChangeBatchSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    Operation: ChangeHistoryOperation,
    SubmittedAt: Schema_String.annotate({ format: "date-time" }),
    SubmittedBy: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    RequestId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    Comment: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ),
    ChangeCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ChangeBatchSummary" }),
);

export type ChangeBatchSummary = typeof ChangeBatchSummary.Type;

export const HostedZoneSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostedZoneId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    Owner: HostedZoneOwner,
  }).annotate({ identifier: "HostedZoneSummary" }),
);

export type HostedZoneSummary = typeof HostedZoneSummary.Type;

export const AlarmIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Region: CloudWatchRegion,
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "AlarmIdentifier" }),
);

export type AlarmIdentifier = typeof AlarmIdentifier.Type;

export const CloudWatchAlarmConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EvaluationPeriods: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      Threshold: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ComparisonOperator: ComparisonOperator,
      Period: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ),
      MetricName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Namespace: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      Statistic: Statistic,
      Dimensions: optionalKey(
        awsXmlList(
          Schema_Array(Dimension).check(isMinLength(0), isMaxLength(10)),
          "Dimension",
        ),
      ),
    }).annotate({ identifier: "CloudWatchAlarmConfiguration" }),
);

export type CloudWatchAlarmConfiguration =
  typeof CloudWatchAlarmConfiguration.Type;

export const GeoProximityLocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AWSRegion: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      LocalZoneGroup: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
      Coordinates: optionalKey(Coordinates),
      Bias: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-99).annotate({
            expected: "a value greater than or equal to -99",
          }),
          isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    }).annotate({ identifier: "GeoProximityLocation" }),
  ),
);

export type GeoProximityLocation = typeof GeoProximityLocation.Type;

export const AZAffinity = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LocationType: optionalKey(AZAffinityLocationType),
      LocationId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    }).annotate({ identifier: "AZAffinity" }),
  ),
);

export type AZAffinity = typeof AZAffinity.Type;

export const ChangeHistoryFeature = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Status: optionalKey(FeatureEnablement),
      RetentionStartsAt: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ChangeHistoryFeature" }),
  ),
);

export type ChangeHistoryFeature = typeof ChangeHistoryFeature.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceTagSet: ResourceTagSet,
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const ListTagsForResourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceTagSets: awsXmlList(
        Schema_Array(ResourceTagSet),
        "ResourceTagSet",
      ),
    }),
);

export type ListTagsForResourcesResponse =
  typeof ListTagsForResourcesResponse.Type;

export const GetAccountLimitResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: AccountLimit,
    Count: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }),
);

export type GetAccountLimitResponse = typeof GetAccountLimitResponse.Type;

export const GetHostedZoneLimitResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Limit: HostedZoneLimit,
    Count: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }),
);

export type GetHostedZoneLimitResponse = typeof GetHostedZoneLimitResponse.Type;

export const GetReusableDelegationSetLimitResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Limit: ReusableDelegationSetLimit,
      Count: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    }),
  );

export type GetReusableDelegationSetLimitResponse =
  typeof GetReusableDelegationSetLimitResponse.Type;

export const AssociateVPCWithHostedZoneRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        VPC: VPC,
        Comment: optionalKey(Schema_String),
      }),
    ),
  );

export type AssociateVPCWithHostedZoneRequest =
  typeof AssociateVPCWithHostedZoneRequest.Type;

export const CreateVPCAssociationAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        VPC: VPC,
      }),
    ),
  );

export type CreateVPCAssociationAuthorizationRequest =
  typeof CreateVPCAssociationAuthorizationRequest.Type;

export const CreateVPCAssociationAuthorizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      VPC: VPC,
    }),
  );

export type CreateVPCAssociationAuthorizationResponse =
  typeof CreateVPCAssociationAuthorizationResponse.Type;

export const DeleteVPCAssociationAuthorizationRequest =
  CreateVPCAssociationAuthorizationRequest;

export type DeleteVPCAssociationAuthorizationRequest =
  typeof DeleteVPCAssociationAuthorizationRequest.Type;

export const DisassociateVPCFromHostedZoneRequest =
  AssociateVPCWithHostedZoneRequest;

export type DisassociateVPCFromHostedZoneRequest =
  typeof DisassociateVPCFromHostedZoneRequest.Type;

export const ListVPCAssociationAuthorizationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HostedZoneId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(32),
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      VPCs: awsXmlList(Schema_Array(VPC).check(isMinLength(1)), "VPC"),
    }),
  );

export type ListVPCAssociationAuthorizationsResponse =
  typeof ListVPCAssociationAuthorizationsResponse.Type;

export const CreateResourceRecordSetProtectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        Protections: awsXmlList(
          Schema_Array(ResourceRecordSetProtectionConfig).check(isMinLength(1)),
          "ResourceRecordSetProtectionConfig",
        ),
      }),
    ),
  );

export type CreateResourceRecordSetProtectionsRequest =
  typeof CreateResourceRecordSetProtectionsRequest.Type;

export const InvalidResourceRecordSetProtectionBatch =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
      Errors: awsXmlList(Schema_Array(ProtectionError), "ProtectionError"),
    }),
  );

export type InvalidResourceRecordSetProtectionBatch =
  typeof InvalidResourceRecordSetProtectionBatch.Type;

export const ProtectionAlreadyExists = InvalidResourceRecordSetProtectionBatch;

export type ProtectionAlreadyExists = typeof ProtectionAlreadyExists.Type;

export const CreateTrafficPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        TrafficPolicy: TrafficPolicy,
        Location: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      }),
    ),
);

export type CreateTrafficPolicyResponse =
  typeof CreateTrafficPolicyResponse.Type;

export const CreateTrafficPolicyVersionResponse = CreateTrafficPolicyResponse;

export type CreateTrafficPolicyVersionResponse =
  typeof CreateTrafficPolicyVersionResponse.Type;

export const GetTrafficPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TrafficPolicy: TrafficPolicy,
  }),
);

export type GetTrafficPolicyResponse = typeof GetTrafficPolicyResponse.Type;

export const ListTrafficPolicyVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficPolicies: awsXmlList(Schema_Array(TrafficPolicy), "TrafficPolicy"),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      TrafficPolicyVersionMarker: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(4),
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type ListTrafficPolicyVersionsResponse =
  typeof ListTrafficPolicyVersionsResponse.Type;

export const UpdateTrafficPolicyCommentResponse = GetTrafficPolicyResponse;

export type UpdateTrafficPolicyCommentResponse =
  typeof UpdateTrafficPolicyCommentResponse.Type;

export const CreateTrafficPolicyInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        TrafficPolicyInstance: TrafficPolicyInstance,
        Location: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      }),
    ),
  );

export type CreateTrafficPolicyInstanceResponse =
  typeof CreateTrafficPolicyInstanceResponse.Type;

export const GetTrafficPolicyInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficPolicyInstance: TrafficPolicyInstance,
    }),
  );

export type GetTrafficPolicyInstanceResponse =
  typeof GetTrafficPolicyInstanceResponse.Type;

export const ListTrafficPolicyInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficPolicyInstances: awsXmlList(
        Schema_Array(TrafficPolicyInstance),
        "TrafficPolicyInstance",
      ),
      HostedZoneIdMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      TrafficPolicyInstanceNameMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      TrafficPolicyInstanceTypeMarker: optionalKey(RRType),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type ListTrafficPolicyInstancesResponse =
  typeof ListTrafficPolicyInstancesResponse.Type;

export const ListTrafficPolicyInstancesByHostedZoneResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TrafficPolicyInstances: awsXmlList(
        Schema_Array(TrafficPolicyInstance),
        "TrafficPolicyInstance",
      ),
      TrafficPolicyInstanceNameMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      TrafficPolicyInstanceTypeMarker: optionalKey(RRType),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type ListTrafficPolicyInstancesByHostedZoneResponse =
  typeof ListTrafficPolicyInstancesByHostedZoneResponse.Type;

export const ListTrafficPolicyInstancesByPolicyResponse =
  ListTrafficPolicyInstancesResponse;

export type ListTrafficPolicyInstancesByPolicyResponse =
  typeof ListTrafficPolicyInstancesByPolicyResponse.Type;

export const UpdateTrafficPolicyInstanceResponse =
  GetTrafficPolicyInstanceResponse;

export type UpdateTrafficPolicyInstanceResponse =
  typeof UpdateTrafficPolicyInstanceResponse.Type;

export const DeleteResourceRecordSetProtectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        Protections: awsXmlList(
          Schema_Array(ResourceRecordSetProtectionKey).check(isMinLength(1)),
          "ResourceRecordSetProtectionKey",
        ),
      }),
    ),
  );

export type DeleteResourceRecordSetProtectionsRequest =
  typeof DeleteResourceRecordSetProtectionsRequest.Type;

export const ListResourceRecordSetProtectionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceRecordSetProtections: awsXmlList(
        Schema_Array(ResourceRecordSetProtection),
        "ResourceRecordSetProtection",
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListResourceRecordSetProtectionsResponse =
  typeof ListResourceRecordSetProtectionsResponse.Type;

export const ListTrafficPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TrafficPolicySummaries: awsXmlList(
        Schema_Array(TrafficPolicySummary),
        "TrafficPolicySummary",
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      TrafficPolicyIdMarker: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(36),
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
);

export type ListTrafficPoliciesResponse =
  typeof ListTrafficPoliciesResponse.Type;

export const ActivateKeySigningKeyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChangeInfo: ChangeInfo,
    }),
);

export type ActivateKeySigningKeyResponse =
  typeof ActivateKeySigningKeyResponse.Type;

export const AssociateVPCWithHostedZoneResponse = ActivateKeySigningKeyResponse;

export type AssociateVPCWithHostedZoneResponse =
  typeof AssociateVPCWithHostedZoneResponse.Type;

export const ChangeResourceRecordSetsResponse = ActivateKeySigningKeyResponse;

export type ChangeResourceRecordSetsResponse =
  typeof ChangeResourceRecordSetsResponse.Type;

export const CreateKeySigningKeyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ChangeInfo: ChangeInfo,
        KeySigningKey: KeySigningKey,
        Location: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
        ),
      }),
    ),
);

export type CreateKeySigningKeyResponse =
  typeof CreateKeySigningKeyResponse.Type;

export const DeactivateKeySigningKeyResponse = ActivateKeySigningKeyResponse;

export type DeactivateKeySigningKeyResponse =
  typeof DeactivateKeySigningKeyResponse.Type;

export const DeleteHostedZoneResponse = ActivateKeySigningKeyResponse;

export type DeleteHostedZoneResponse = typeof DeleteHostedZoneResponse.Type;

export const DeleteKeySigningKeyResponse = ActivateKeySigningKeyResponse;

export type DeleteKeySigningKeyResponse =
  typeof DeleteKeySigningKeyResponse.Type;

export const DisableHostedZoneDNSSECResponse = ActivateKeySigningKeyResponse;

export type DisableHostedZoneDNSSECResponse =
  typeof DisableHostedZoneDNSSECResponse.Type;

export const DisassociateVPCFromHostedZoneResponse =
  ActivateKeySigningKeyResponse;

export type DisassociateVPCFromHostedZoneResponse =
  typeof DisassociateVPCFromHostedZoneResponse.Type;

export const EnableHostedZoneDNSSECResponse = ActivateKeySigningKeyResponse;

export type EnableHostedZoneDNSSECResponse =
  typeof EnableHostedZoneDNSSECResponse.Type;

export const GetChangeResponse = ActivateKeySigningKeyResponse;

export type GetChangeResponse = typeof GetChangeResponse.Type;

export const ChangeCidrCollectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Id: Schema_String.check(schemaPattern),
        CollectionVersion: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        Changes: awsXmlList(
          Schema_Array(CidrCollectionChange).check(
            isMinLength(1),
            isMaxLength(1000),
          ),
          "member",
        ),
      }),
    ),
);

export type ChangeCidrCollectionRequest =
  typeof ChangeCidrCollectionRequest.Type;

export const CreateHealthCheckSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        CallerReference: optionalKey(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
        HealthCheckSourceConfig: HealthCheckSourceConfig,
        Tags: optionalKey(awsXmlList(Schema_Array(Tag), "Tag")),
      }),
    ),
);

export type CreateHealthCheckSourceRequest =
  typeof CreateHealthCheckSourceRequest.Type;

export const HealthCheckSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HealthCheckSourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    HealthCheckSourceStatus: HealthCheckSourceStatus,
    HealthCheckSourceConfig: HealthCheckSourceConfig,
    StatusReasonCode: optionalKey(HealthCheckSourceStatusReasonCode),
    StatusReason: optionalKey(Schema_String),
  }).annotate({ identifier: "HealthCheckSource" }),
);

export type HealthCheckSource = typeof HealthCheckSource.Type;

export const CreateHostedZoneRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      VPC: optionalKey(VPC),
      CallerReference: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
      ),
      HostedZoneConfig: optionalKey(HostedZoneConfig),
      DelegationSetId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      EnablePublicDNSFallback: optionalKey(Schema_Boolean),
      ChangeGuardrails: optionalKey(
        awsXmlList(
          Schema_Array(ChangeGuardrail).check(isMinLength(1)),
          "ChangeGuardrail",
        ),
      ),
    }),
  ),
);

export type CreateHostedZoneRequest = typeof CreateHostedZoneRequest.Type;

export const UpdateHostedZoneFeaturesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        EnableAcceleratedRecovery: optionalKey(Schema_Boolean),
        EnablePublicDNSFallback: optionalKey(Schema_Boolean),
        ChangeGuardrails: optionalKey(
          awsXmlList(
            Schema_Array(ChangeGuardrail).check(isMinLength(1)),
            "ChangeGuardrail",
          ),
        ),
        DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
      }),
    ),
);

export type UpdateHostedZoneFeaturesRequest =
  typeof UpdateHostedZoneFeaturesRequest.Type;

export const GetHealthCheckLastFailureReasonResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HealthCheckObservations: awsXmlList(
        Schema_Array(HealthCheckObservation),
        "HealthCheckObservation",
      ),
    }),
  );

export type GetHealthCheckLastFailureReasonResponse =
  typeof GetHealthCheckLastFailureReasonResponse.Type;

export const GetHealthCheckStatusResponse =
  GetHealthCheckLastFailureReasonResponse;

export type GetHealthCheckStatusResponse =
  typeof GetHealthCheckStatusResponse.Type;

export const ListHostedZoneChangeBatchesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChangeBatchSummaries: awsXmlList(
        Schema_Array(ChangeBatchSummary),
        "ChangeBatchSummary",
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListHostedZoneChangeBatchesResponse =
  typeof ListHostedZoneChangeBatchesResponse.Type;

export const ListHostedZonesByVPCResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZoneSummaries: awsXmlList(
        Schema_Array(HostedZoneSummary),
        "HostedZoneSummary",
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
);

export type ListHostedZonesByVPCResponse =
  typeof ListHostedZonesByVPCResponse.Type;

export const UpdateHealthCheckRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HealthCheckId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(64),
      ),
      HealthCheckVersion: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      IPAddress: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(45),
          schemaPattern_5,
        ),
      ),
      Port: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ResourcePath: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
      FullyQualifiedDomainName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
      SearchString: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
      FailureThreshold: optionalKey(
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
      Inverted: optionalKey(Schema_Boolean),
      Disabled: optionalKey(Schema_Boolean),
      HealthThreshold: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(256).annotate({
            expected: "a value less than or equal to 256",
          }),
        ),
      ),
      ChildHealthChecks: optionalKey(
        awsXmlList(
          Schema_Array(
            Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
          ).check(isMinLength(0), isMaxLength(256)),
          "ChildHealthCheck",
        ),
      ),
      EnableSNI: optionalKey(Schema_Boolean),
      Regions: optionalKey(
        awsXmlList(
          Schema_Array(HealthCheckRegion).check(
            isMinLength(3),
            isMaxLength(64),
          ),
          "Region",
        ),
      ),
      AlarmIdentifier: optionalKey(AlarmIdentifier),
      InsufficientDataHealthStatus: optionalKey(InsufficientDataHealthStatus),
      ResetElements: optionalKey(
        awsXmlList(
          Schema_Array(ResettableElementName).check(
            isMinLength(0),
            isMaxLength(64),
          ),
          "ResettableElementName",
        ),
      ),
      HealthCheckSourceId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    }),
  ),
);

export type UpdateHealthCheckRequest = typeof UpdateHealthCheckRequest.Type;

export const HealthCheckConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IPAddress: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(45),
        schemaPattern_5,
      ),
    ),
    Port: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Type: HealthCheckType,
    ResourcePath: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    FullyQualifiedDomainName: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    SearchString: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    ),
    RequestInterval: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    FailureThreshold: optionalKey(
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
    MeasureLatency: optionalKey(Schema_Boolean),
    Inverted: optionalKey(Schema_Boolean),
    Disabled: optionalKey(Schema_Boolean),
    HealthThreshold: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(256).annotate({
          expected: "a value less than or equal to 256",
        }),
      ),
    ),
    ChildHealthChecks: optionalKey(
      awsXmlList(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
        ).check(isMinLength(0), isMaxLength(256)),
        "ChildHealthCheck",
      ),
    ),
    EnableSNI: optionalKey(Schema_Boolean),
    Regions: optionalKey(
      awsXmlList(
        Schema_Array(HealthCheckRegion).check(isMinLength(3), isMaxLength(64)),
        "Region",
      ),
    ),
    AlarmIdentifier: optionalKey(AlarmIdentifier),
    InsufficientDataHealthStatus: optionalKey(InsufficientDataHealthStatus),
    RoutingControlArn: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    EndpointType: optionalKey(EndpointType),
    HealthCheckSourceId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
  }).annotate({ identifier: "HealthCheckConfig" }),
);

export type HealthCheckConfig = typeof HealthCheckConfig.Type;

export const ResourceRecordSet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    Type: RRType,
    SetIdentifier: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    Weight: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(255).annotate({
          expected: "a value less than or equal to 255",
        }),
      ),
    ),
    Region: optionalKey(ResourceRecordSetRegion),
    GeoLocation: optionalKey(GeoLocation),
    Failover: optionalKey(ResourceRecordSetFailover),
    MultiValueAnswer: optionalKey(Schema_Boolean),
    TTL: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    ResourceRecords: optionalKey(
      awsXmlList(
        Schema_Array(ResourceRecord).check(isMinLength(1)),
        "ResourceRecord",
      ),
    ),
    AliasTarget: optionalKey(AliasTarget),
    HealthCheckId: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
    ),
    TrafficPolicyInstanceId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(36)),
    ),
    CidrRoutingConfig: optionalKey(CidrRoutingConfig),
    GeoProximityLocation: optionalKey(GeoProximityLocation),
    AZAffinity: optionalKey(AZAffinity),
  }).annotate({ identifier: "ResourceRecordSet" }),
);

export type ResourceRecordSet = typeof ResourceRecordSet.Type;

export const HostedZoneFeatures = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      AcceleratedRecoveryStatus: optionalKey(AcceleratedRecoveryStatus),
      PublicDNSFallbackStatus: optionalKey(FeatureStatus),
      ChangeHistory: optionalKey(ChangeHistoryFeature),
      FailureReasons: optionalKey(HostedZoneFailureReasons),
      ChangeGuardrails: optionalKey(
        awsXmlList(
          Schema_Array(ChangeGuardrail).check(isMinLength(1)),
          "ChangeGuardrail",
        ),
      ),
    }).annotate({ identifier: "HostedZoneFeatures" }),
  ),
);

export type HostedZoneFeatures = typeof HostedZoneFeatures.Type;

export const GetHealthCheckSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HealthCheckSource: HealthCheckSource,
    }),
);

export type GetHealthCheckSourceResponse =
  typeof GetHealthCheckSourceResponse.Type;

export const ListHealthCheckSourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HealthCheckSources: awsXmlList(
        Schema_Array(HealthCheckSource),
        "HealthCheckSource",
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
    }),
);

export type ListHealthCheckSourcesResponse =
  typeof ListHealthCheckSourcesResponse.Type;

export const CreateHealthCheckRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      CallerReference: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      HealthCheckConfig: HealthCheckConfig,
    }),
  ),
);

export type CreateHealthCheckRequest = typeof CreateHealthCheckRequest.Type;

export const HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
    CallerReference: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    LinkedService: optionalKey(LinkedService),
    HealthCheckConfig: HealthCheckConfig,
    HealthCheckVersion: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    CloudWatchAlarmConfiguration: optionalKey(CloudWatchAlarmConfiguration),
  }).annotate({ identifier: "HealthCheck" }),
);

export type HealthCheck = typeof HealthCheck.Type;

export const ListResourceRecordSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceRecordSets: awsXmlList(
        Schema_Array(ResourceRecordSet),
        "ResourceRecordSet",
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      NextRecordName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      NextRecordType: optionalKey(RRType),
      NextRecordIdentifier: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
);

export type ListResourceRecordSetsResponse =
  typeof ListResourceRecordSetsResponse.Type;

export const ResourceRecordSetChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeId: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
    Operation: ChangeHistoryOperation,
    SubmittedAt: Schema_String.annotate({ format: "date-time" }),
    SubmittedBy: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
    RequestId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    ),
    Action: ChangeAction,
    ResourceRecordSet: ResourceRecordSet,
  }).annotate({ identifier: "ResourceRecordSetChange" }),
);

export type ResourceRecordSetChange = typeof ResourceRecordSetChange.Type;

export const Change = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: ChangeAction,
    ResourceRecordSet: ResourceRecordSet,
  }).annotate({ identifier: "Change" }),
);

export type Change = typeof Change.Type;

export const HostedZone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
    Name: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    CallerReference: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Config: optionalKey(HostedZoneConfig),
    ResourceRecordSetCount: optionalKey(Schema_Number.check(Schema_isFinite())),
    LinkedService: optionalKey(LinkedService),
    Features: optionalKey(HostedZoneFeatures),
  }).annotate({ identifier: "HostedZone" }),
);

export type HostedZone = typeof HostedZone.Type;

export const CreateHealthCheckResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HealthCheck: HealthCheck,
      Location: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    }),
  ),
);

export type CreateHealthCheckResponse = typeof CreateHealthCheckResponse.Type;

export const GetHealthCheckResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HealthCheck: HealthCheck,
  }),
);

export type GetHealthCheckResponse = typeof GetHealthCheckResponse.Type;

export const ListHealthChecksResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HealthChecks: awsXmlList(Schema_Array(HealthCheck), "HealthCheck"),
    Marker: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
    IsTruncated: Schema_Boolean.annotate({ default: false }),
    NextMarker: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
    ),
    MaxItems: Schema_Number.check(Schema_isFinite()),
  }),
);

export type ListHealthChecksResponse = typeof ListHealthChecksResponse.Type;

export const ListHealthChecksBySourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      HealthChecks: awsXmlList(Schema_Array(HealthCheck), "HealthCheck"),
      Marker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      NextMarker: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type ListHealthChecksBySourceResponse =
  typeof ListHealthChecksBySourceResponse.Type;

export const UpdateHealthCheckResponse = GetHealthCheckResponse;

export type UpdateHealthCheckResponse = typeof UpdateHealthCheckResponse.Type;

export const ListResourceRecordSetChangesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceRecordSetChanges: awsXmlList(
        Schema_Array(ResourceRecordSetChange),
        "ResourceRecordSetChange",
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    }),
  );

export type ListResourceRecordSetChangesResponse =
  typeof ListResourceRecordSetChangesResponse.Type;

export const ChangeBatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comment: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
    ),
    Changes: awsXmlList(Schema_Array(Change).check(isMinLength(1)), "Change"),
  }).annotate({ identifier: "ChangeBatch" }),
);

export type ChangeBatch = typeof ChangeBatch.Type;

export const CreateHostedZoneResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      HostedZone: HostedZone,
      ChangeInfo: ChangeInfo,
      DelegationSet: DelegationSet,
      VPC: optionalKey(VPC),
      Location: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    }),
  ),
);

export type CreateHostedZoneResponse = typeof CreateHostedZoneResponse.Type;

export const GetHostedZoneResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostedZone: HostedZone,
    DelegationSet: optionalKey(DelegationSet),
    VPCs: optionalKey(
      awsXmlList(Schema_Array(VPC).check(isMinLength(1)), "VPC"),
    ),
  }),
);

export type GetHostedZoneResponse = typeof GetHostedZoneResponse.Type;

export const ListHostedZonesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HostedZones: awsXmlList(Schema_Array(HostedZone), "HostedZone"),
    Marker: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
    ),
    IsTruncated: Schema_Boolean.annotate({ default: false }),
    NextMarker: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64)),
    ),
    MaxItems: Schema_Number.check(Schema_isFinite()),
  }),
);

export type ListHostedZonesResponse = typeof ListHostedZonesResponse.Type;

export const ListHostedZonesByNameResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZones: awsXmlList(Schema_Array(HostedZone), "HostedZone"),
      DNSName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      HostedZoneId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      NextDNSName: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
      NextHostedZoneId: optionalKey(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(32)),
      ),
      MaxItems: Schema_Number.check(Schema_isFinite()),
    }),
);

export type ListHostedZonesByNameResponse =
  typeof ListHostedZonesByNameResponse.Type;

export const UpdateHostedZoneCommentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      HostedZone: HostedZone,
    }),
);

export type UpdateHostedZoneCommentResponse =
  typeof UpdateHostedZoneCommentResponse.Type;

export const ChangeResourceRecordSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        HostedZoneId: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(32),
        ),
        ChangeBatch: ChangeBatch,
      }),
    ),
);

export type ChangeResourceRecordSetsRequest =
  typeof ChangeResourceRecordSetsRequest.Type;

export const GetHostedZoneChangeBatchResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChangeBatchSummary: ChangeBatchSummary,
      ChangeBatch: ChangeBatch,
    }),
  );

export type GetHostedZoneChangeBatchResponse =
  typeof GetHostedZoneChangeBatchResponse.Type;
