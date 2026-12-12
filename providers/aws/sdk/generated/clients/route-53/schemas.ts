// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlEmptyStructure,
  awsXmlList,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-\\*]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[-+]?[0-9]{1,2}(\\.[0-9]{0,2})?$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[-+]?[0-9]{1,3}(\\.[0-9]{0,2})?$", "u"),
  ),
);

export const ActivateKeySigningKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    }),
);

export type ActivateKeySigningKeyRequest =
  typeof ActivateKeySigningKeyRequest.Type;

export const ConcurrentModification = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Id: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(6500).annotate({
          expected: "a string with at most 6500 code points",
        }),
      ),
    }),
);

export type ChangeCidrCollectionResponse =
  typeof ChangeCidrCollectionResponse.Type;

export const CidrBlockInUseException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Message: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      messages: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "Message"),
      ),
      message: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type InvalidChangeBatch = typeof InvalidChangeBatch.Type;

export const NoSuchHealthCheck = ConcurrentModification;

export type NoSuchHealthCheck = typeof NoSuchHealthCheck.Type;

export const ChangeTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () => awsXmlEmptyStructure(Schema.Record(Schema.String, Schema.Never)),
);

export type ChangeTagsForResourceResponse =
  typeof ChangeTagsForResourceResponse.Type;

export const ThrottlingException = ConcurrentModification;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateCidrCollectionRequest = /* @__PURE__ */ initializeSchema(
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
          schemaPattern_2,
        ),
        CallerReference: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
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
    Schema.Struct({
      CallerReference: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
      KeyManagementServiceArn: Schema.String,
      Name: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
      Status: Schema.String.check(
        Schema.isMinCodePoints(5).annotate({
          expected: "a string with at least 5 code points",
        }),
        Schema.isMaxCodePoints(150).annotate({
          expected: "a string with at most 150 code points",
        }),
      ),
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
      Schema.Struct({
        HostedZoneId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        CloudWatchLogsLogGroupArn: Schema.String,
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

export const CreateReusableDelegationSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        CallerReference: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
        HostedZoneId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(32).annotate({
              expected: "a string with at most 32 code points",
            }),
          ),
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
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
      Document: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(102400).annotate({
          expected: "a string with at most 102400 code points",
        }),
      ),
      Comment: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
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
      Schema.Struct({
        HostedZoneId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        Name: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
        TTL: Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
        TrafficPolicyId: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
        TrafficPolicyVersion: Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
      Schema.Struct({
        Id: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
        Document: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(102400).annotate({
            expected: "a string with at most 102400 code points",
          }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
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
    Schema.Struct({
      Id: Schema.String.check(schemaPattern),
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
  Schema.Struct({
    HealthCheckId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  }),
);

export type DeleteHealthCheckRequest = typeof DeleteHealthCheckRequest.Type;

export const DeleteHealthCheckResponse = ChangeTagsForResourceResponse;

export type DeleteHealthCheckResponse = typeof DeleteHealthCheckResponse.Type;

export const HealthCheckInUse = ConcurrentModification;

export type HealthCheckInUse = typeof HealthCheckInUse.Type;

export const DeleteHostedZoneRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  }),
);

export type DeleteHostedZoneRequest = typeof DeleteHostedZoneRequest.Type;

export const HostedZoneNotEmpty = ConcurrentModification;

export type HostedZoneNotEmpty = typeof HostedZoneNotEmpty.Type;

export const DeleteKeySigningKeyRequest = ActivateKeySigningKeyRequest;

export type DeleteKeySigningKeyRequest = typeof DeleteKeySigningKeyRequest.Type;

export const DeleteQueryLoggingConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Id: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
    }),
);

export type DeleteQueryLoggingConfigRequest =
  typeof DeleteQueryLoggingConfigRequest.Type;

export const DeleteQueryLoggingConfigResponse = ChangeTagsForResourceResponse;

export type DeleteQueryLoggingConfigResponse =
  typeof DeleteQueryLoggingConfigResponse.Type;

export const NoSuchQueryLoggingConfig = ConcurrentModification;

export type NoSuchQueryLoggingConfig = typeof NoSuchQueryLoggingConfig.Type;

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
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    Version: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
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
  Schema.Struct({
    CheckerIpRanges: awsXmlList(Schema.Array(Schema.String), "member"),
  }),
);

export type GetCheckerIpRangesResponse = typeof GetCheckerIpRangesResponse.Type;

export const GetDNSSECRequest = DisableHostedZoneDNSSECRequest;

export type GetDNSSECRequest = typeof GetDNSSECRequest.Type;

export const GetGeoLocationRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ContinentCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      CountryCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      SubdivisionCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(3).annotate({
            expected: "a string with at most 3 code points",
          }),
        ),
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
    Schema.Struct({
      HealthCheckCount: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
);

export type GetHealthCheckCountResponse =
  typeof GetHealthCheckCountResponse.Type;

export const GetHealthCheckLastFailureReasonRequest = DeleteHealthCheckRequest;

export type GetHealthCheckLastFailureReasonRequest =
  typeof GetHealthCheckLastFailureReasonRequest.Type;

export const GetHealthCheckStatusRequest = DeleteHealthCheckRequest;

export type GetHealthCheckStatusRequest =
  typeof GetHealthCheckStatusRequest.Type;

export const GetHostedZoneRequest = DeleteHostedZoneRequest;

export type GetHostedZoneRequest = typeof GetHostedZoneRequest.Type;

export const GetHostedZoneCountRequest = ChangeTagsForResourceResponse;

export type GetHostedZoneCountRequest = typeof GetHostedZoneCountRequest.Type;

export const GetHostedZoneCountResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostedZoneCount: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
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
    Schema.Struct({
      TrafficPolicyInstanceCount: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type GetTrafficPolicyInstanceCountResponse =
  typeof GetTrafficPolicyInstanceCountResponse.Type;

export const ListCidrBlocksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CollectionId: Schema.String.check(schemaPattern),
    LocationName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(16).annotate({
          expected: "a string with at most 16 code points",
        }),
        schemaPattern_2,
      ),
    ),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type ListCidrBlocksRequest = typeof ListCidrBlocksRequest.Type;

export const NoSuchCidrLocationException = CidrBlockInUseException;

export type NoSuchCidrLocationException =
  typeof NoSuchCidrLocationException.Type;

export const ListCidrCollectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type ListCidrCollectionsRequest = typeof ListCidrCollectionsRequest.Type;

export const ListCidrLocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CollectionId: Schema.String.check(schemaPattern),
    NextToken: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    MaxResults: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type ListCidrLocationsRequest = typeof ListCidrLocationsRequest.Type;

export const ListGeoLocationsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      StartContinentCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      StartCountryCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      StartSubdivisionCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(3).annotate({
            expected: "a string with at most 3 code points",
          }),
        ),
      ),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type ListGeoLocationsRequest = typeof ListGeoLocationsRequest.Type;

export const ListHealthChecksRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type ListHealthChecksRequest = typeof ListHealthChecksRequest.Type;

export const ListHostedZonesByNameRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DNSName: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        HostedZoneId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(32).annotate({
              expected: "a string with at most 32 code points",
            }),
          ),
        ),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
);

export type ListHostedZonesByNameRequest =
  typeof ListHostedZonesByNameRequest.Type;

export const InvalidPaginationToken = ConcurrentModification;

export type InvalidPaginationToken = typeof InvalidPaginationToken.Type;

export const ListQueryLoggingConfigsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        HostedZoneId: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(32).annotate({
              expected: "a string with at most 32 code points",
            }),
          ),
        ),
        NextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        MaxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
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
    Schema.Struct({
      TrafficPolicyIdMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
      ),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  ),
);

export type ListTrafficPoliciesRequest = typeof ListTrafficPoliciesRequest.Type;

export const ListTrafficPolicyVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Id: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
      TrafficPolicyVersionMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(4).annotate({
            expected: "a string with at most 4 code points",
          }),
        ),
      ),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListTrafficPolicyVersionsRequest =
  typeof ListTrafficPolicyVersionsRequest.Type;

export const ListVPCAssociationAuthorizationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListVPCAssociationAuthorizationsRequest =
  typeof ListVPCAssociationAuthorizationsRequest.Type;

export const HealthCheckVersionMismatch = ConcurrentModification;

export type HealthCheckVersionMismatch = typeof HealthCheckVersionMismatch.Type;

export const UpdateHostedZoneCommentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        Comment: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
          ),
        ),
      }),
    ),
);

export type UpdateHostedZoneCommentRequest =
  typeof UpdateHostedZoneCommentRequest.Type;

export const UpdateHostedZoneFeaturesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        HostedZoneId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        EnableAcceleratedRecovery: Schema.optionalKey(Schema.Boolean),
      }),
    ),
);

export type UpdateHostedZoneFeaturesRequest =
  typeof UpdateHostedZoneFeaturesRequest.Type;

export const UpdateHostedZoneFeaturesResponse = ChangeTagsForResourceResponse;

export type UpdateHostedZoneFeaturesResponse =
  typeof UpdateHostedZoneFeaturesResponse.Type;

export const UpdateTrafficPolicyCommentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
        Version: Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
        Comment: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      }),
    ),
  );

export type UpdateTrafficPolicyCommentRequest =
  typeof UpdateTrafficPolicyCommentRequest.Type;

export const UpdateTrafficPolicyInstanceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Id: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
        TTL: Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
        TrafficPolicyId: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(36).annotate({
            expected: "a string with at most 36 code points",
          }),
        ),
        TrafficPolicyVersion: Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
  Schema.Union([
    Schema.Literal("healthcheck"),
    Schema.Literal("hostedzone"),
  ]).annotate({ identifier: "TagResourceType" }),
);

export type TagResourceType = typeof TagResourceType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Key: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      Value: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "Tag" }),
  ),
);

export type Tag = typeof Tag.Type;

export const CidrCollection = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_5,
        ),
      ),
      Id: Schema.optionalKey(Schema.String.check(schemaPattern)),
      Name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_2,
        ),
      ),
      Version: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }).annotate({ identifier: "CidrCollection" }),
  ),
);

export type CidrCollection = typeof CidrCollection.Type;

export const HostedZoneConfig = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Comment: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
      PrivateZone: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "HostedZoneConfig" }),
  ),
);

export type HostedZoneConfig = typeof HostedZoneConfig.Type;

export const DelegationSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    CallerReference: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    NameServers: awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "NameServer",
    ),
  }).annotate({ identifier: "DelegationSet" }),
);

export type DelegationSet = typeof DelegationSet.Type;

export const KeySigningKey = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(3).annotate({
            expected: "a string with at least 3 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      KmsArn: Schema.optionalKey(Schema.String),
      Flag: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      SigningAlgorithmMnemonic: Schema.optionalKey(Schema.String),
      SigningAlgorithmType: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DigestAlgorithmMnemonic: Schema.optionalKey(Schema.String),
      DigestAlgorithmType: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      KeyTag: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(65536).annotate({
            expected: "a value less than or equal to 65536",
          }),
        ),
      ),
      DigestValue: Schema.optionalKey(Schema.String),
      PublicKey: Schema.optionalKey(Schema.String),
      DSRecord: Schema.optionalKey(Schema.String),
      DNSKEYRecord: Schema.optionalKey(Schema.String),
      Status: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(5).annotate({
            expected: "a string with at least 5 code points",
          }),
          Schema.isMaxCodePoints(150).annotate({
            expected: "a string with at most 150 code points",
          }),
        ),
      ),
      StatusMessage: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        ),
      ),
      CreatedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastModifiedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "KeySigningKey" }),
  ),
);

export type KeySigningKey = typeof KeySigningKey.Type;

export const QueryLoggingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    HostedZoneId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
    CloudWatchLogsLogGroupArn: Schema.String,
  }).annotate({ identifier: "QueryLoggingConfig" }),
);

export type QueryLoggingConfig = typeof QueryLoggingConfig.Type;

export const AccountLimitType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MAX_HEALTH_CHECKS_BY_OWNER"),
    Schema.Literal("MAX_HOSTED_ZONES_BY_OWNER"),
    Schema.Literal("MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER"),
    Schema.Literal("MAX_REUSABLE_DELEGATION_SETS_BY_OWNER"),
    Schema.Literal("MAX_TRAFFIC_POLICIES_BY_OWNER"),
  ]).annotate({ identifier: "AccountLimitType" }),
);

export type AccountLimitType = typeof AccountLimitType.Type;

export const DNSSECStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ServeSignature: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      StatusMessage: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "DNSSECStatus" }),
  ),
);

export type DNSSECStatus = typeof DNSSECStatus.Type;

export const GeoLocationDetails = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ContinentCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      ContinentName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      CountryCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      CountryName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      SubdivisionCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(3).annotate({
            expected: "a string with at most 3 code points",
          }),
        ),
      ),
      SubdivisionName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "GeoLocationDetails" }),
  ),
);

export type GeoLocationDetails = typeof GeoLocationDetails.Type;

export const HostedZoneLimitType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("MAX_RRSETS_BY_ZONE"),
    Schema.Literal("MAX_VPCS_ASSOCIATED_BY_ZONE"),
  ]).annotate({ identifier: "HostedZoneLimitType" }),
);

export type HostedZoneLimitType = typeof HostedZoneLimitType.Type;

export const ReusableDelegationSetLimitType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("MAX_ZONES_BY_REUSABLE_DELEGATION_SET").annotate({
      identifier: "ReusableDelegationSetLimitType",
    }),
);

export type ReusableDelegationSetLimitType =
  typeof ReusableDelegationSetLimitType.Type;

export const CidrBlockSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CidrBlock: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
          schemaPattern_5,
        ),
      ),
      LocationName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(16).annotate({
            expected: "a string with at most 16 code points",
          }),
          schemaPattern_2,
        ),
      ),
    }).annotate({ identifier: "CidrBlockSummary" }),
  ),
);

export type CidrBlockSummary = typeof CidrBlockSummary.Type;

export const CollectionSummary = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_5,
        ),
      ),
      Id: Schema.optionalKey(Schema.String.check(schemaPattern)),
      Name: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_2,
        ),
      ),
      Version: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      LocationName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(16).annotate({
            expected: "a string with at most 16 code points",
          }),
          schemaPattern_6,
        ),
      ),
    }).annotate({ identifier: "LocationSummary" }),
  ),
);

export type LocationSummary = typeof LocationSummary.Type;

export const HostedZoneType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("PrivateHostedZone").annotate({
    identifier: "HostedZoneType",
  }),
);

export type HostedZoneType = typeof HostedZoneType.Type;

export const VPCRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("us-east-1"),
    Schema.Literal("us-east-2"),
    Schema.Literal("us-west-1"),
    Schema.Literal("us-west-2"),
    Schema.Literal("eu-west-1"),
    Schema.Literal("eu-west-2"),
    Schema.Literal("eu-west-3"),
    Schema.Literal("eu-central-1"),
    Schema.Literal("eu-central-2"),
    Schema.Literal("ap-east-1"),
    Schema.Literal("me-south-1"),
    Schema.Literal("us-gov-west-1"),
    Schema.Literal("us-gov-east-1"),
    Schema.Literal("us-iso-east-1"),
    Schema.Literal("us-iso-west-1"),
    Schema.Literal("us-isob-east-1"),
    Schema.Literal("me-central-1"),
    Schema.Literal("ap-southeast-1"),
    Schema.Literal("ap-southeast-2"),
    Schema.Literal("ap-southeast-3"),
    Schema.Literal("ap-south-1"),
    Schema.Literal("ap-south-2"),
    Schema.Literal("ap-northeast-1"),
    Schema.Literal("ap-northeast-2"),
    Schema.Literal("ap-northeast-3"),
    Schema.Literal("eu-north-1"),
    Schema.Literal("sa-east-1"),
    Schema.Literal("ca-central-1"),
    Schema.Literal("cn-north-1"),
    Schema.Literal("cn-northwest-1"),
    Schema.Literal("af-south-1"),
    Schema.Literal("eu-south-1"),
    Schema.Literal("eu-south-2"),
    Schema.Literal("ap-southeast-4"),
    Schema.Literal("il-central-1"),
    Schema.Literal("ca-west-1"),
    Schema.Literal("ap-southeast-5"),
    Schema.Literal("mx-central-1"),
    Schema.Literal("us-isof-south-1"),
    Schema.Literal("us-isof-east-1"),
    Schema.Literal("ap-southeast-7"),
    Schema.Literal("ap-east-2"),
    Schema.Literal("eu-isoe-west-1"),
    Schema.Literal("ap-southeast-6"),
    Schema.Literal("us-isob-west-1"),
    Schema.Literal("eusc-de-east-1"),
  ]).annotate({ identifier: "VPCRegion" }),
);

export type VPCRegion = typeof VPCRegion.Type;

export const RRType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SOA"),
    Schema.Literal("A"),
    Schema.Literal("TXT"),
    Schema.Literal("NS"),
    Schema.Literal("CNAME"),
    Schema.Literal("MX"),
    Schema.Literal("NAPTR"),
    Schema.Literal("PTR"),
    Schema.Literal("SRV"),
    Schema.Literal("SPF"),
    Schema.Literal("AAAA"),
    Schema.Literal("CAA"),
    Schema.Literal("DS"),
    Schema.Literal("TLSA"),
    Schema.Literal("SSHFP"),
    Schema.Literal("SVCB"),
    Schema.Literal("HTTPS"),
  ]).annotate({ identifier: "RRType" }),
);

export type RRType = typeof RRType.Type;

export const HealthCheckRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("us-east-1"),
    Schema.Literal("us-west-1"),
    Schema.Literal("us-west-2"),
    Schema.Literal("eu-west-1"),
    Schema.Literal("ap-southeast-1"),
    Schema.Literal("ap-southeast-2"),
    Schema.Literal("ap-northeast-1"),
    Schema.Literal("sa-east-1"),
  ]).annotate({ identifier: "HealthCheckRegion" }),
);

export type HealthCheckRegion = typeof HealthCheckRegion.Type;

export const InsufficientDataHealthStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Healthy"),
      Schema.Literal("Unhealthy"),
      Schema.Literal("LastKnownStatus"),
    ]).annotate({ identifier: "InsufficientDataHealthStatus" }),
);

export type InsufficientDataHealthStatus =
  typeof InsufficientDataHealthStatus.Type;

export const ResettableElementName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FullyQualifiedDomainName"),
    Schema.Literal("Regions"),
    Schema.Literal("ResourcePath"),
    Schema.Literal("ChildHealthChecks"),
  ]).annotate({ identifier: "ResettableElementName" }),
);

export type ResettableElementName = typeof ResettableElementName.Type;

export const ChangeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("PENDING"), Schema.Literal("INSYNC")]).annotate({
    identifier: "ChangeStatus",
  }),
);

export type ChangeStatus = typeof ChangeStatus.Type;

export const CidrCollectionChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PUT"),
    Schema.Literal("DELETE_IF_EXISTS"),
  ]).annotate({ identifier: "CidrCollectionChangeAction" }),
);

export type CidrCollectionChangeAction = typeof CidrCollectionChangeAction.Type;

export const HealthCheckType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HTTP"),
    Schema.Literal("HTTPS"),
    Schema.Literal("HTTP_STR_MATCH"),
    Schema.Literal("HTTPS_STR_MATCH"),
    Schema.Literal("TCP"),
    Schema.Literal("CALCULATED"),
    Schema.Literal("CLOUDWATCH_METRIC"),
    Schema.Literal("RECOVERY_CONTROL"),
  ]).annotate({ identifier: "HealthCheckType" }),
);

export type HealthCheckType = typeof HealthCheckType.Type;

export const LinkedService = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ServicePrincipal: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      Description: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "LinkedService" }),
  ),
);

export type LinkedService = typeof LinkedService.Type;

export const StatusReport = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Status: Schema.optionalKey(Schema.String),
      CheckedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StatusReport" }),
  ),
);

export type StatusReport = typeof StatusReport.Type;

export const HostedZoneOwner = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      OwningAccount: Schema.optionalKey(Schema.String),
      OwningService: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "HostedZoneOwner" }),
  ),
);

export type HostedZoneOwner = typeof HostedZoneOwner.Type;

export const ResourceRecordSetRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("us-east-1"),
    Schema.Literal("us-east-2"),
    Schema.Literal("us-west-1"),
    Schema.Literal("us-west-2"),
    Schema.Literal("ca-central-1"),
    Schema.Literal("eu-west-1"),
    Schema.Literal("eu-west-2"),
    Schema.Literal("eu-west-3"),
    Schema.Literal("eu-central-1"),
    Schema.Literal("eu-central-2"),
    Schema.Literal("ap-southeast-1"),
    Schema.Literal("ap-southeast-2"),
    Schema.Literal("ap-southeast-3"),
    Schema.Literal("ap-northeast-1"),
    Schema.Literal("ap-northeast-2"),
    Schema.Literal("ap-northeast-3"),
    Schema.Literal("eu-north-1"),
    Schema.Literal("sa-east-1"),
    Schema.Literal("cn-north-1"),
    Schema.Literal("cn-northwest-1"),
    Schema.Literal("ap-east-1"),
    Schema.Literal("me-south-1"),
    Schema.Literal("me-central-1"),
    Schema.Literal("ap-south-1"),
    Schema.Literal("ap-south-2"),
    Schema.Literal("af-south-1"),
    Schema.Literal("eu-south-1"),
    Schema.Literal("eu-south-2"),
    Schema.Literal("ap-southeast-4"),
    Schema.Literal("il-central-1"),
    Schema.Literal("ca-west-1"),
    Schema.Literal("ap-southeast-5"),
    Schema.Literal("mx-central-1"),
    Schema.Literal("ap-southeast-7"),
    Schema.Literal("us-gov-east-1"),
    Schema.Literal("us-gov-west-1"),
    Schema.Literal("ap-east-2"),
    Schema.Literal("ap-southeast-6"),
    Schema.Literal("eusc-de-east-1"),
  ]).annotate({ identifier: "ResourceRecordSetRegion" }),
);

export type ResourceRecordSetRegion = typeof ResourceRecordSetRegion.Type;

export const GeoLocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ContinentCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(2).annotate({
            expected: "a string with at least 2 code points",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      CountryCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2).annotate({
            expected: "a string with at most 2 code points",
          }),
        ),
      ),
      SubdivisionCode: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(3).annotate({
            expected: "a string with at most 3 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "GeoLocation" }),
  ),
);

export type GeoLocation = typeof GeoLocation.Type;

export const ResourceRecordSetFailover = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PRIMARY"),
    Schema.Literal("SECONDARY"),
  ]).annotate({ identifier: "ResourceRecordSetFailover" }),
);

export type ResourceRecordSetFailover = typeof ResourceRecordSetFailover.Type;

export const ResourceRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(4000).annotate({
        expected: "a string with at most 4000 code points",
      }),
    ),
  }).annotate({ identifier: "ResourceRecord" }),
);

export type ResourceRecord = typeof ResourceRecord.Type;

export const AliasTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostedZoneId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
    DNSName: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    EvaluateTargetHealth: Schema.Boolean.annotate({ default: false }),
  }).annotate({ identifier: "AliasTarget" }),
);

export type AliasTarget = typeof AliasTarget.Type;

export const CidrRoutingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CollectionId: Schema.String.check(schemaPattern),
    LocationName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "CidrRoutingConfig" }),
);

export type CidrRoutingConfig = typeof CidrRoutingConfig.Type;

export const CloudWatchRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("us-east-1"),
    Schema.Literal("us-east-2"),
    Schema.Literal("us-west-1"),
    Schema.Literal("us-west-2"),
    Schema.Literal("ca-central-1"),
    Schema.Literal("eu-central-1"),
    Schema.Literal("eu-central-2"),
    Schema.Literal("eu-west-1"),
    Schema.Literal("eu-west-2"),
    Schema.Literal("eu-west-3"),
    Schema.Literal("ap-east-1"),
    Schema.Literal("me-south-1"),
    Schema.Literal("me-central-1"),
    Schema.Literal("ap-south-1"),
    Schema.Literal("ap-south-2"),
    Schema.Literal("ap-southeast-1"),
    Schema.Literal("ap-southeast-2"),
    Schema.Literal("ap-southeast-3"),
    Schema.Literal("ap-northeast-1"),
    Schema.Literal("ap-northeast-2"),
    Schema.Literal("ap-northeast-3"),
    Schema.Literal("eu-north-1"),
    Schema.Literal("sa-east-1"),
    Schema.Literal("cn-northwest-1"),
    Schema.Literal("cn-north-1"),
    Schema.Literal("af-south-1"),
    Schema.Literal("eu-south-1"),
    Schema.Literal("eu-south-2"),
    Schema.Literal("us-gov-west-1"),
    Schema.Literal("us-gov-east-1"),
    Schema.Literal("us-iso-east-1"),
    Schema.Literal("us-iso-west-1"),
    Schema.Literal("us-isob-east-1"),
    Schema.Literal("ap-southeast-4"),
    Schema.Literal("il-central-1"),
    Schema.Literal("ca-west-1"),
    Schema.Literal("ap-southeast-5"),
    Schema.Literal("mx-central-1"),
    Schema.Literal("us-isof-south-1"),
    Schema.Literal("us-isof-east-1"),
    Schema.Literal("ap-southeast-7"),
    Schema.Literal("ap-east-2"),
    Schema.Literal("eu-isoe-west-1"),
    Schema.Literal("ap-southeast-6"),
    Schema.Literal("us-isob-west-1"),
    Schema.Literal("eusc-de-east-1"),
  ]).annotate({ identifier: "CloudWatchRegion" }),
);

export type CloudWatchRegion = typeof CloudWatchRegion.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE"),
    Schema.Literal("DELETE"),
    Schema.Literal("UPSERT"),
  ]).annotate({ identifier: "ChangeAction" }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GreaterThanOrEqualToThreshold"),
    Schema.Literal("GreaterThanThreshold"),
    Schema.Literal("LessThanThreshold"),
    Schema.Literal("LessThanOrEqualToThreshold"),
  ]).annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const Statistic = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Average"),
    Schema.Literal("Sum"),
    Schema.Literal("SampleCount"),
    Schema.Literal("Maximum"),
    Schema.Literal("Minimum"),
  ]).annotate({ identifier: "Statistic" }),
);

export type Statistic = typeof Statistic.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    Value: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const AcceleratedRecoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLING"),
    Schema.Literal("ENABLE_FAILED"),
    Schema.Literal("ENABLING_HOSTED_ZONE_LOCKED"),
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLING"),
    Schema.Literal("DISABLE_FAILED"),
    Schema.Literal("DISABLED"),
    Schema.Literal("DISABLING_HOSTED_ZONE_LOCKED"),
  ]).annotate({ identifier: "AcceleratedRecoveryStatus" }),
);

export type AcceleratedRecoveryStatus = typeof AcceleratedRecoveryStatus.Type;

export const HostedZoneFailureReasons = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AcceleratedRecovery: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "HostedZoneFailureReasons" }),
  ),
);

export type HostedZoneFailureReasons = typeof HostedZoneFailureReasons.Type;

export const Coordinates = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Latitude: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(6).annotate({
        expected: "a string with at most 6 code points",
      }),
      schemaPattern_7,
    ),
    Longitude: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(7).annotate({
        expected: "a string with at most 7 code points",
      }),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "Coordinates" }),
);

export type Coordinates = typeof Coordinates.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: TagResourceType,
    ResourceId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTagsForResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ResourceType: TagResourceType,
        ResourceIds: awsXmlList(
          Schema.Array(
            Schema.String.check(
              Schema.isMinCodePoints(0).annotate({
                expected: "a string with at least 0 code points",
              }),
              Schema.isMaxCodePoints(64).annotate({
                expected: "a string with at most 64 code points",
              }),
            ),
          ).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(10).annotate({
              expected: "a value with a length of at most 10",
            }),
          ),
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
      Schema.Struct({
        ResourceType: TagResourceType,
        ResourceId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
        AddTags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxLength(10).annotate({
                expected: "a value with a length of at most 10",
              }),
            ),
            "Tag",
          ),
        ),
        RemoveTagKeys: Schema.optionalKey(
          awsXmlList(
            Schema.Array(
              Schema.String.check(
                Schema.isMinCodePoints(0).annotate({
                  expected: "a string with at least 0 code points",
                }),
                Schema.isMaxCodePoints(128).annotate({
                  expected: "a string with at most 128 code points",
                }),
              ),
            ).check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxLength(10).annotate({
                expected: "a value with a length of at most 10",
              }),
            ),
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
    Schema.Struct({
      ResourceType: Schema.optionalKey(TagResourceType),
      ResourceId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      Tags: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag")),
    }).annotate({ identifier: "ResourceTagSet" }),
  ),
);

export type ResourceTagSet = typeof ResourceTagSet.Type;

export const CreateCidrCollectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Collection: Schema.optionalKey(CidrCollection),
        Location: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
      }),
    ),
);

export type CreateCidrCollectionResponse =
  typeof CreateCidrCollectionResponse.Type;

export const CreateReusableDelegationSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        DelegationSet: DelegationSet,
        Location: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      }),
    ),
  );

export type CreateReusableDelegationSetResponse =
  typeof CreateReusableDelegationSetResponse.Type;

export const GetReusableDelegationSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DelegationSet: DelegationSet,
    }),
  );

export type GetReusableDelegationSetResponse =
  typeof GetReusableDelegationSetResponse.Type;

export const ListReusableDelegationSetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DelegationSets: awsXmlList(Schema.Array(DelegationSet), "DelegationSet"),
      Marker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      NextMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type ListReusableDelegationSetsResponse =
  typeof ListReusableDelegationSetsResponse.Type;

export const CreateQueryLoggingConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        QueryLoggingConfig: QueryLoggingConfig,
        Location: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      }),
    ),
  );

export type CreateQueryLoggingConfigResponse =
  typeof CreateQueryLoggingConfigResponse.Type;

export const GetQueryLoggingConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      QueryLoggingConfig: QueryLoggingConfig,
    }),
);

export type GetQueryLoggingConfigResponse =
  typeof GetQueryLoggingConfigResponse.Type;

export const ListQueryLoggingConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      QueryLoggingConfigs: awsXmlList(
        Schema.Array(QueryLoggingConfig),
        "QueryLoggingConfig",
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }),
);

export type ListQueryLoggingConfigsResponse =
  typeof ListQueryLoggingConfigsResponse.Type;

export const GetAccountLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: AccountLimitType,
  }),
);

export type GetAccountLimitRequest = typeof GetAccountLimitRequest.Type;

export const AccountLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: AccountLimitType,
    Value: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "AccountLimit" }),
);

export type AccountLimit = typeof AccountLimit.Type;

export const GetDNSSECResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: DNSSECStatus,
    KeySigningKeys: awsXmlList(Schema.Array(KeySigningKey), "member"),
  }),
);

export type GetDNSSECResponse = typeof GetDNSSECResponse.Type;

export const GetGeoLocationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GeoLocationDetails: GeoLocationDetails,
  }),
);

export type GetGeoLocationResponse = typeof GetGeoLocationResponse.Type;

export const ListGeoLocationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GeoLocationDetailsList: awsXmlList(
      Schema.Array(GeoLocationDetails),
      "GeoLocationDetails",
    ),
    IsTruncated: Schema.Boolean.annotate({ default: false }),
    NextContinentCode: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(2).annotate({
          expected: "a string with at least 2 code points",
        }),
        Schema.isMaxCodePoints(2).annotate({
          expected: "a string with at most 2 code points",
        }),
      ),
    ),
    NextCountryCode: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2).annotate({
          expected: "a string with at most 2 code points",
        }),
      ),
    ),
    NextSubdivisionCode: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(3).annotate({
          expected: "a string with at most 3 code points",
        }),
      ),
    ),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type ListGeoLocationsResponse = typeof ListGeoLocationsResponse.Type;

export const GetHostedZoneLimitRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: HostedZoneLimitType,
    HostedZoneId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  }),
);

export type GetHostedZoneLimitRequest = typeof GetHostedZoneLimitRequest.Type;

export const HostedZoneLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: HostedZoneLimitType,
    Value: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "HostedZoneLimit" }),
);

export type HostedZoneLimit = typeof HostedZoneLimit.Type;

export const GetReusableDelegationSetLimitRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Type: ReusableDelegationSetLimitType,
      DelegationSetId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    }),
  );

export type GetReusableDelegationSetLimitRequest =
  typeof GetReusableDelegationSetLimitRequest.Type;

export const ReusableDelegationSetLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: ReusableDelegationSetLimitType,
    Value: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ReusableDelegationSetLimit" }),
);

export type ReusableDelegationSetLimit = typeof ReusableDelegationSetLimit.Type;

export const ListCidrBlocksResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      CidrBlocks: Schema.optionalKey(
        awsXmlList(Schema.Array(CidrBlockSummary), "member"),
      ),
    }),
  ),
);

export type ListCidrBlocksResponse = typeof ListCidrBlocksResponse.Type;

export const ListCidrCollectionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        NextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        CidrCollections: Schema.optionalKey(
          awsXmlList(Schema.Array(CollectionSummary), "member"),
        ),
      }),
    ),
);

export type ListCidrCollectionsResponse =
  typeof ListCidrCollectionsResponse.Type;

export const ListCidrLocationsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      CidrLocations: Schema.optionalKey(
        awsXmlList(Schema.Array(LocationSummary), "member"),
      ),
    }),
  ),
);

export type ListCidrLocationsResponse = typeof ListCidrLocationsResponse.Type;

export const ListHostedZonesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Marker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DelegationSetId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      HostedZoneType: Schema.optionalKey(HostedZoneType),
    }),
  ),
);

export type ListHostedZonesRequest = typeof ListHostedZonesRequest.Type;

export const ListHostedZonesByVPCRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VPCId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
      VPCRegion: VPCRegion,
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }),
);

export type ListHostedZonesByVPCRequest =
  typeof ListHostedZonesByVPCRequest.Type;

export const VPC = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      VPCRegion: Schema.optionalKey(VPCRegion),
      VPCId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }).annotate({ identifier: "VPC" }),
  ),
);

export type VPC = typeof VPC.Type;

export const ListResourceRecordSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
      StartRecordName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      StartRecordType: Schema.optionalKey(RRType),
      StartRecordIdentifier: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type ListResourceRecordSetsRequest =
  typeof ListResourceRecordSetsRequest.Type;

export const ListTrafficPolicyInstancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        HostedZoneIdMarker: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(32).annotate({
              expected: "a string with at most 32 code points",
            }),
          ),
        ),
        TrafficPolicyInstanceNameMarker: Schema.optionalKey(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
        TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      }),
    ),
  );

export type ListTrafficPolicyInstancesRequest =
  typeof ListTrafficPolicyInstancesRequest.Type;

export const ListTrafficPolicyInstancesByHostedZoneRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
      TrafficPolicyInstanceNameMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListTrafficPolicyInstancesByHostedZoneRequest =
  typeof ListTrafficPolicyInstancesByHostedZoneRequest.Type;

export const ListTrafficPolicyInstancesByPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficPolicyId: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
      TrafficPolicyVersion: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      HostedZoneIdMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      TrafficPolicyInstanceNameMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
  );

export type ListTrafficPolicyInstancesByPolicyRequest =
  typeof ListTrafficPolicyInstancesByPolicyRequest.Type;

export const TestDNSAnswerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostedZoneId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
    RecordName: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    RecordType: RRType,
    ResolverIP: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
        schemaPattern_4,
      ),
    ),
    EDNS0ClientSubnetIP: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
        schemaPattern_4,
      ),
    ),
    EDNS0ClientSubnetMask: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(3).annotate({
          expected: "a string with at most 3 code points",
        }),
      ),
    ),
  }),
);

export type TestDNSAnswerRequest = typeof TestDNSAnswerRequest.Type;

export const TestDNSAnswerResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Nameserver: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    RecordName: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    RecordType: RRType,
    RecordData: awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        ),
      ),
      "RecordDataEntry",
    ),
    ResponseCode: Schema.String,
    Protocol: Schema.String,
  }),
);

export type TestDNSAnswerResponse = typeof TestDNSAnswerResponse.Type;

export const TrafficPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    Version: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
    Type: RRType,
    Document: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(102400).annotate({
        expected: "a string with at most 102400 code points",
      }),
    ),
    Comment: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "TrafficPolicy" }),
);

export type TrafficPolicy = typeof TrafficPolicy.Type;

export const TrafficPolicyInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    HostedZoneId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    TTL: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema.isLessThanOrEqualTo(2147483647).annotate({
        expected: "a value less than or equal to 2147483647",
      }),
    ),
    State: Schema.String,
    Message: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    TrafficPolicyId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    TrafficPolicyVersion: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    TrafficPolicyType: RRType,
  }).annotate({ identifier: "TrafficPolicyInstance" }),
);

export type TrafficPolicyInstance = typeof TrafficPolicyInstance.Type;

export const TrafficPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
    Type: RRType,
    LatestVersion: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    TrafficPolicyCount: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  }).annotate({ identifier: "TrafficPolicySummary" }),
);

export type TrafficPolicySummary = typeof TrafficPolicySummary.Type;

export const ChangeInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
    Status: ChangeStatus,
    SubmittedAt: Schema.String.annotate({ format: "date-time" }),
    Comment: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "ChangeInfo" }),
);

export type ChangeInfo = typeof ChangeInfo.Type;

export const CidrCollectionChange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LocationName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
      schemaPattern_2,
    ),
    Action: CidrCollectionChangeAction,
    CidrList: awsXmlList(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
          schemaPattern_5,
        ),
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
      "Cidr",
    ),
  }).annotate({ identifier: "CidrCollectionChange" }),
);

export type CidrCollectionChange = typeof CidrCollectionChange.Type;

export const HealthCheckObservation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Region: Schema.optionalKey(HealthCheckRegion),
      IPAddress: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
          schemaPattern_4,
        ),
      ),
      StatusReport: Schema.optionalKey(StatusReport),
    }).annotate({ identifier: "HealthCheckObservation" }),
  ),
);

export type HealthCheckObservation = typeof HealthCheckObservation.Type;

export const HostedZoneSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostedZoneId: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    Owner: HostedZoneOwner,
  }).annotate({ identifier: "HostedZoneSummary" }),
);

export type HostedZoneSummary = typeof HostedZoneSummary.Type;

export const AlarmIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Region: CloudWatchRegion,
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "AlarmIdentifier" }),
);

export type AlarmIdentifier = typeof AlarmIdentifier.Type;

export const CloudWatchAlarmConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EvaluationPeriods: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
      Threshold: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      ComparisonOperator: ComparisonOperator,
      Period: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ),
      MetricName: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      Namespace: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      Statistic: Statistic,
      Dimensions: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Dimension).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(10).annotate({
              expected: "a value with a length of at most 10",
            }),
          ),
          "Dimension",
        ),
      ),
    }).annotate({ identifier: "CloudWatchAlarmConfiguration" }),
);

export type CloudWatchAlarmConfiguration =
  typeof CloudWatchAlarmConfiguration.Type;

export const HostedZoneFeatures = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AcceleratedRecoveryStatus: Schema.optionalKey(AcceleratedRecoveryStatus),
      FailureReasons: Schema.optionalKey(HostedZoneFailureReasons),
    }).annotate({ identifier: "HostedZoneFeatures" }),
  ),
);

export type HostedZoneFeatures = typeof HostedZoneFeatures.Type;

export const GeoProximityLocation = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      AWSRegion: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      LocalZoneGroup: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
      Coordinates: Schema.optionalKey(Coordinates),
      Bias: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(-99).annotate({
            expected: "a value greater than or equal to -99",
          }),
          Schema.isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    }).annotate({ identifier: "GeoProximityLocation" }),
  ),
);

export type GeoProximityLocation = typeof GeoProximityLocation.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceTagSet: ResourceTagSet,
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const ListTagsForResourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceTagSets: awsXmlList(
        Schema.Array(ResourceTagSet),
        "ResourceTagSet",
      ),
    }),
);

export type ListTagsForResourcesResponse =
  typeof ListTagsForResourcesResponse.Type;

export const GetAccountLimitResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: AccountLimit,
    Count: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }),
);

export type GetAccountLimitResponse = typeof GetAccountLimitResponse.Type;

export const GetHostedZoneLimitResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Limit: HostedZoneLimit,
    Count: Schema.Number.annotate({ default: 0 }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }),
);

export type GetHostedZoneLimitResponse = typeof GetHostedZoneLimitResponse.Type;

export const GetReusableDelegationSetLimitResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Limit: ReusableDelegationSetLimit,
      Count: Schema.Number.annotate({ default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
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
      Schema.Struct({
        HostedZoneId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        VPC: VPC,
        Comment: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type AssociateVPCWithHostedZoneRequest =
  typeof AssociateVPCWithHostedZoneRequest.Type;

export const CreateHostedZoneRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
      VPC: Schema.optionalKey(VPC),
      CallerReference: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
      HostedZoneConfig: Schema.optionalKey(HostedZoneConfig),
      DelegationSetId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
    }),
  ),
);

export type CreateHostedZoneRequest = typeof CreateHostedZoneRequest.Type;

export const CreateVPCAssociationAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        HostedZoneId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        VPC: VPC,
      }),
    ),
  );

export type CreateVPCAssociationAuthorizationRequest =
  typeof CreateVPCAssociationAuthorizationRequest.Type;

export const CreateVPCAssociationAuthorizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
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
    Schema.Struct({
      HostedZoneId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      VPCs: awsXmlList(
        Schema.Array(VPC).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "VPC",
      ),
    }),
  );

export type ListVPCAssociationAuthorizationsResponse =
  typeof ListVPCAssociationAuthorizationsResponse.Type;

export const CreateTrafficPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        TrafficPolicy: TrafficPolicy,
        Location: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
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
  Schema.Struct({
    TrafficPolicy: TrafficPolicy,
  }),
);

export type GetTrafficPolicyResponse = typeof GetTrafficPolicyResponse.Type;

export const ListTrafficPolicyVersionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficPolicies: awsXmlList(Schema.Array(TrafficPolicy), "TrafficPolicy"),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      TrafficPolicyVersionMarker: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(4).annotate({
          expected: "a string with at most 4 code points",
        }),
      ),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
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
      Schema.Struct({
        TrafficPolicyInstance: TrafficPolicyInstance,
        Location: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      }),
    ),
  );

export type CreateTrafficPolicyInstanceResponse =
  typeof CreateTrafficPolicyInstanceResponse.Type;

export const GetTrafficPolicyInstanceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficPolicyInstance: TrafficPolicyInstance,
    }),
  );

export type GetTrafficPolicyInstanceResponse =
  typeof GetTrafficPolicyInstanceResponse.Type;

export const ListTrafficPolicyInstancesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficPolicyInstances: awsXmlList(
        Schema.Array(TrafficPolicyInstance),
        "TrafficPolicyInstance",
      ),
      HostedZoneIdMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      TrafficPolicyInstanceNameMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
  );

export type ListTrafficPolicyInstancesResponse =
  typeof ListTrafficPolicyInstancesResponse.Type;

export const ListTrafficPolicyInstancesByHostedZoneResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TrafficPolicyInstances: awsXmlList(
        Schema.Array(TrafficPolicyInstance),
        "TrafficPolicyInstance",
      ),
      TrafficPolicyInstanceNameMarker: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      TrafficPolicyInstanceTypeMarker: Schema.optionalKey(RRType),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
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

export const ListTrafficPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TrafficPolicySummaries: awsXmlList(
        Schema.Array(TrafficPolicySummary),
        "TrafficPolicySummary",
      ),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      TrafficPolicyIdMarker: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
);

export type ListTrafficPoliciesResponse =
  typeof ListTrafficPoliciesResponse.Type;

export const ActivateKeySigningKeyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
      Schema.Struct({
        ChangeInfo: ChangeInfo,
        KeySigningKey: KeySigningKey,
        Location: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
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
      Schema.Struct({
        Id: Schema.String.check(schemaPattern),
        CollectionVersion: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
        Changes: awsXmlList(
          Schema.Array(CidrCollectionChange).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(1000).annotate({
              expected: "a value with a length of at most 1000",
            }),
          ),
          "member",
        ),
      }),
    ),
);

export type ChangeCidrCollectionRequest =
  typeof ChangeCidrCollectionRequest.Type;

export const GetHealthCheckLastFailureReasonResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      HealthCheckObservations: awsXmlList(
        Schema.Array(HealthCheckObservation),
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

export const ListHostedZonesByVPCResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HostedZoneSummaries: awsXmlList(
        Schema.Array(HostedZoneSummary),
        "HostedZoneSummary",
      ),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      NextToken: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    }),
);

export type ListHostedZonesByVPCResponse =
  typeof ListHostedZonesByVPCResponse.Type;

export const UpdateHealthCheckRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HealthCheckId: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
      HealthCheckVersion: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      IPAddress: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(45).annotate({
            expected: "a string with at most 45 code points",
          }),
          schemaPattern_4,
        ),
      ),
      Port: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      ResourcePath: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      FullyQualifiedDomainName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      SearchString: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
      FailureThreshold: Schema.optionalKey(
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
      Inverted: Schema.optionalKey(Schema.Boolean),
      Disabled: Schema.optionalKey(Schema.Boolean),
      HealthThreshold: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(256).annotate({
            expected: "a value less than or equal to 256",
          }),
        ),
      ),
      ChildHealthChecks: Schema.optionalKey(
        awsXmlList(
          Schema.Array(
            Schema.String.check(
              Schema.isMinCodePoints(0).annotate({
                expected: "a string with at least 0 code points",
              }),
              Schema.isMaxCodePoints(64).annotate({
                expected: "a string with at most 64 code points",
              }),
            ),
          ).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(256).annotate({
              expected: "a value with a length of at most 256",
            }),
          ),
          "ChildHealthCheck",
        ),
      ),
      EnableSNI: Schema.optionalKey(Schema.Boolean),
      Regions: Schema.optionalKey(
        awsXmlList(
          Schema.Array(HealthCheckRegion).check(
            Schema.isMinLength(3).annotate({
              expected: "a value with a length of at least 3",
            }),
            Schema.isMaxLength(64).annotate({
              expected: "a value with a length of at most 64",
            }),
          ),
          "Region",
        ),
      ),
      AlarmIdentifier: Schema.optionalKey(AlarmIdentifier),
      InsufficientDataHealthStatus: Schema.optionalKey(
        InsufficientDataHealthStatus,
      ),
      ResetElements: Schema.optionalKey(
        awsXmlList(
          Schema.Array(ResettableElementName).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(64).annotate({
              expected: "a value with a length of at most 64",
            }),
          ),
          "ResettableElementName",
        ),
      ),
    }),
  ),
);

export type UpdateHealthCheckRequest = typeof UpdateHealthCheckRequest.Type;

export const HealthCheckConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IPAddress: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(45).annotate({
          expected: "a string with at most 45 code points",
        }),
        schemaPattern_4,
      ),
    ),
    Port: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Type: HealthCheckType,
    ResourcePath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    FullyQualifiedDomainName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    SearchString: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    RequestInterval: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(10).annotate({
          expected: "a value greater than or equal to 10",
        }),
        Schema.isLessThanOrEqualTo(30).annotate({
          expected: "a value less than or equal to 30",
        }),
      ),
    ),
    FailureThreshold: Schema.optionalKey(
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
    MeasureLatency: Schema.optionalKey(Schema.Boolean),
    Inverted: Schema.optionalKey(Schema.Boolean),
    Disabled: Schema.optionalKey(Schema.Boolean),
    HealthThreshold: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(256).annotate({
          expected: "a value less than or equal to 256",
        }),
      ),
    ),
    ChildHealthChecks: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(256).annotate({
            expected: "a value with a length of at most 256",
          }),
        ),
        "ChildHealthCheck",
      ),
    ),
    EnableSNI: Schema.optionalKey(Schema.Boolean),
    Regions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(HealthCheckRegion).check(
          Schema.isMinLength(3).annotate({
            expected: "a value with a length of at least 3",
          }),
          Schema.isMaxLength(64).annotate({
            expected: "a value with a length of at most 64",
          }),
        ),
        "Region",
      ),
    ),
    AlarmIdentifier: Schema.optionalKey(AlarmIdentifier),
    InsufficientDataHealthStatus: Schema.optionalKey(
      InsufficientDataHealthStatus,
    ),
    RoutingControlArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  }).annotate({ identifier: "HealthCheckConfig" }),
);

export type HealthCheckConfig = typeof HealthCheckConfig.Type;

export const HostedZone = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    CallerReference: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    Config: Schema.optionalKey(HostedZoneConfig),
    ResourceRecordSetCount: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LinkedService: Schema.optionalKey(LinkedService),
    Features: Schema.optionalKey(HostedZoneFeatures),
  }).annotate({ identifier: "HostedZone" }),
);

export type HostedZone = typeof HostedZone.Type;

export const ResourceRecordSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    Type: RRType,
    SetIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ),
    Weight: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(255).annotate({
          expected: "a value less than or equal to 255",
        }),
      ),
    ),
    Region: Schema.optionalKey(ResourceRecordSetRegion),
    GeoLocation: Schema.optionalKey(GeoLocation),
    Failover: Schema.optionalKey(ResourceRecordSetFailover),
    MultiValueAnswer: Schema.optionalKey(Schema.Boolean),
    TTL: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(2147483647).annotate({
          expected: "a value less than or equal to 2147483647",
        }),
      ),
    ),
    ResourceRecords: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ResourceRecord).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "ResourceRecord",
      ),
    ),
    AliasTarget: Schema.optionalKey(AliasTarget),
    HealthCheckId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    TrafficPolicyInstanceId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      ),
    ),
    CidrRoutingConfig: Schema.optionalKey(CidrRoutingConfig),
    GeoProximityLocation: Schema.optionalKey(GeoProximityLocation),
  }).annotate({ identifier: "ResourceRecordSet" }),
);

export type ResourceRecordSet = typeof ResourceRecordSet.Type;

export const CreateHealthCheckRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      CallerReference: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
      HealthCheckConfig: HealthCheckConfig,
    }),
  ),
);

export type CreateHealthCheckRequest = typeof CreateHealthCheckRequest.Type;

export const HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    CallerReference: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    LinkedService: Schema.optionalKey(LinkedService),
    HealthCheckConfig: HealthCheckConfig,
    HealthCheckVersion: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    CloudWatchAlarmConfiguration: Schema.optionalKey(
      CloudWatchAlarmConfiguration,
    ),
  }).annotate({ identifier: "HealthCheck" }),
);

export type HealthCheck = typeof HealthCheck.Type;

export const CreateHostedZoneResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HostedZone: HostedZone,
      ChangeInfo: ChangeInfo,
      DelegationSet: DelegationSet,
      VPC: Schema.optionalKey(VPC),
      Location: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    }),
  ),
);

export type CreateHostedZoneResponse = typeof CreateHostedZoneResponse.Type;

export const GetHostedZoneResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostedZone: HostedZone,
    DelegationSet: Schema.optionalKey(DelegationSet),
    VPCs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(VPC).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "VPC",
      ),
    ),
  }),
);

export type GetHostedZoneResponse = typeof GetHostedZoneResponse.Type;

export const ListHostedZonesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HostedZones: awsXmlList(Schema.Array(HostedZone), "HostedZone"),
    Marker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    IsTruncated: Schema.Boolean.annotate({ default: false }),
    NextMarker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type ListHostedZonesResponse = typeof ListHostedZonesResponse.Type;

export const ListHostedZonesByNameResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HostedZones: awsXmlList(Schema.Array(HostedZone), "HostedZone"),
      DNSName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      HostedZoneId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      NextDNSName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      NextHostedZoneId: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
      ),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
);

export type ListHostedZonesByNameResponse =
  typeof ListHostedZonesByNameResponse.Type;

export const UpdateHostedZoneCommentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      HostedZone: HostedZone,
    }),
);

export type UpdateHostedZoneCommentResponse =
  typeof UpdateHostedZoneCommentResponse.Type;

export const ListResourceRecordSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceRecordSets: awsXmlList(
        Schema.Array(ResourceRecordSet),
        "ResourceRecordSet",
      ),
      IsTruncated: Schema.Boolean.annotate({ default: false }),
      NextRecordName: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
      NextRecordType: Schema.optionalKey(RRType),
      NextRecordIdentifier: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
      MaxItems: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }),
);

export type ListResourceRecordSetsResponse =
  typeof ListResourceRecordSetsResponse.Type;

export const Change = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Action: ChangeAction,
    ResourceRecordSet: ResourceRecordSet,
  }).annotate({ identifier: "Change" }),
);

export type Change = typeof Change.Type;

export const CreateHealthCheckResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      HealthCheck: HealthCheck,
      Location: Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    }),
  ),
);

export type CreateHealthCheckResponse = typeof CreateHealthCheckResponse.Type;

export const GetHealthCheckResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HealthCheck: HealthCheck,
  }),
);

export type GetHealthCheckResponse = typeof GetHealthCheckResponse.Type;

export const ListHealthChecksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HealthChecks: awsXmlList(Schema.Array(HealthCheck), "HealthCheck"),
    Marker: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    IsTruncated: Schema.Boolean.annotate({ default: false }),
    NextMarker: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    MaxItems: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }),
);

export type ListHealthChecksResponse = typeof ListHealthChecksResponse.Type;

export const UpdateHealthCheckResponse = GetHealthCheckResponse;

export type UpdateHealthCheckResponse = typeof UpdateHealthCheckResponse.Type;

export const ChangeBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Comment: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    Changes: awsXmlList(
      Schema.Array(Change).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "Change",
    ),
  }).annotate({ identifier: "ChangeBatch" }),
);

export type ChangeBatch = typeof ChangeBatch.Type;

export const ChangeResourceRecordSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        HostedZoneId: Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        ),
        ChangeBatch: ChangeBatch,
      }),
    ),
);

export type ChangeResourceRecordSetsRequest =
  typeof ChangeResourceRecordSetsRequest.Type;
