// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.]+$", "u")),
);

export const AddTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type AddTagsOutput = typeof AddTagsOutput.Type;

export const AccessPointNotFoundException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Message: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type AccessPointNotFoundException =
  typeof AccessPointNotFoundException.Type;

export const DuplicateTagKeysException = AccessPointNotFoundException;

export type DuplicateTagKeysException = typeof DuplicateTagKeysException.Type;

export const TooManyTagsException = AccessPointNotFoundException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const ApplySecurityGroupsToLoadBalancerInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      SecurityGroups: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
  );

export type ApplySecurityGroupsToLoadBalancerInput =
  typeof ApplySecurityGroupsToLoadBalancerInput.Type;

export const ApplySecurityGroupsToLoadBalancerOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        SecurityGroups: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type ApplySecurityGroupsToLoadBalancerOutput =
  typeof ApplySecurityGroupsToLoadBalancerOutput.Type;

export const InvalidConfigurationRequestException =
  AccessPointNotFoundException;

export type InvalidConfigurationRequestException =
  typeof InvalidConfigurationRequestException.Type;

export const InvalidSecurityGroupException = AccessPointNotFoundException;

export type InvalidSecurityGroupException =
  typeof InvalidSecurityGroupException.Type;

export const AttachLoadBalancerToSubnetsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      Subnets: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
  );

export type AttachLoadBalancerToSubnetsInput =
  typeof AttachLoadBalancerToSubnetsInput.Type;

export const AttachLoadBalancerToSubnetsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Subnets: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type AttachLoadBalancerToSubnetsOutput =
  typeof AttachLoadBalancerToSubnetsOutput.Type;

export const InvalidSubnetException = AccessPointNotFoundException;

export type InvalidSubnetException = typeof InvalidSubnetException.Type;

export const SubnetNotFoundException = AccessPointNotFoundException;

export type SubnetNotFoundException = typeof SubnetNotFoundException.Type;

export const CreateAppCookieStickinessPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      PolicyName: Schema_String,
      CookieName: Schema_String,
    }),
  );

export type CreateAppCookieStickinessPolicyInput =
  typeof CreateAppCookieStickinessPolicyInput.Type;

export const CreateAppCookieStickinessPolicyOutput = AddTagsOutput;

export type CreateAppCookieStickinessPolicyOutput =
  typeof CreateAppCookieStickinessPolicyOutput.Type;

export const DuplicatePolicyNameException = AccessPointNotFoundException;

export type DuplicatePolicyNameException =
  typeof DuplicatePolicyNameException.Type;

export const TooManyPoliciesException = AccessPointNotFoundException;

export type TooManyPoliciesException = typeof TooManyPoliciesException.Type;

export const CreateLBCookieStickinessPolicyInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      PolicyName: Schema_String,
      CookieExpirationPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }),
  );

export type CreateLBCookieStickinessPolicyInput =
  typeof CreateLBCookieStickinessPolicyInput.Type;

export const CreateLBCookieStickinessPolicyOutput = AddTagsOutput;

export type CreateLBCookieStickinessPolicyOutput =
  typeof CreateLBCookieStickinessPolicyOutput.Type;

export const CreateAccessPointOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      DNSName: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type CreateAccessPointOutput = typeof CreateAccessPointOutput.Type;

export const CertificateNotFoundException = AccessPointNotFoundException;

export type CertificateNotFoundException =
  typeof CertificateNotFoundException.Type;

export const DuplicateAccessPointNameException = AccessPointNotFoundException;

export type DuplicateAccessPointNameException =
  typeof DuplicateAccessPointNameException.Type;

export const InvalidSchemeException = AccessPointNotFoundException;

export type InvalidSchemeException = typeof InvalidSchemeException.Type;

export const OperationNotPermittedException = AccessPointNotFoundException;

export type OperationNotPermittedException =
  typeof OperationNotPermittedException.Type;

export const TooManyAccessPointsException = AccessPointNotFoundException;

export type TooManyAccessPointsException =
  typeof TooManyAccessPointsException.Type;

export const UnsupportedProtocolException = AccessPointNotFoundException;

export type UnsupportedProtocolException =
  typeof UnsupportedProtocolException.Type;

export const CreateLoadBalancerListenerOutput = AddTagsOutput;

export type CreateLoadBalancerListenerOutput =
  typeof CreateLoadBalancerListenerOutput.Type;

export const DuplicateListenerException = AccessPointNotFoundException;

export type DuplicateListenerException = typeof DuplicateListenerException.Type;

export const CreateLoadBalancerPolicyOutput = AddTagsOutput;

export type CreateLoadBalancerPolicyOutput =
  typeof CreateLoadBalancerPolicyOutput.Type;

export const PolicyTypeNotFoundException = AccessPointNotFoundException;

export type PolicyTypeNotFoundException =
  typeof PolicyTypeNotFoundException.Type;

export const DeleteAccessPointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerName: Schema_String,
  }),
);

export type DeleteAccessPointInput = typeof DeleteAccessPointInput.Type;

export const DeleteAccessPointOutput = AddTagsOutput;

export type DeleteAccessPointOutput = typeof DeleteAccessPointOutput.Type;

export const DeleteLoadBalancerListenerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      LoadBalancerPorts: awsXmlList(
        Schema_Array(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
        "member",
        true,
      ),
    }),
);

export type DeleteLoadBalancerListenerInput =
  typeof DeleteLoadBalancerListenerInput.Type;

export const DeleteLoadBalancerListenerOutput = AddTagsOutput;

export type DeleteLoadBalancerListenerOutput =
  typeof DeleteLoadBalancerListenerOutput.Type;

export const DeleteLoadBalancerPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      PolicyName: Schema_String,
    }),
);

export type DeleteLoadBalancerPolicyInput =
  typeof DeleteLoadBalancerPolicyInput.Type;

export const DeleteLoadBalancerPolicyOutput = AddTagsOutput;

export type DeleteLoadBalancerPolicyOutput =
  typeof DeleteLoadBalancerPolicyOutput.Type;

export const InvalidEndPointException = AccessPointNotFoundException;

export type InvalidEndPointException = typeof InvalidEndPointException.Type;

export const DescribeAccountLimitsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeAccountLimitsInput = typeof DescribeAccountLimitsInput.Type;

export const DescribeLoadBalancerAttributesInput = DeleteAccessPointInput;

export type DescribeLoadBalancerAttributesInput =
  typeof DescribeLoadBalancerAttributesInput.Type;

export const LoadBalancerAttributeNotFoundException =
  AccessPointNotFoundException;

export type LoadBalancerAttributeNotFoundException =
  typeof LoadBalancerAttributeNotFoundException.Type;

export const DescribeLoadBalancerPoliciesInput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        LoadBalancerName: Schema_optionalKey(Schema_String),
        PolicyNames: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerPoliciesInput =
  typeof DescribeLoadBalancerPoliciesInput.Type;

export const PolicyNotFoundException = AccessPointNotFoundException;

export type PolicyNotFoundException = typeof PolicyNotFoundException.Type;

export const DescribeLoadBalancerPolicyTypesInput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        PolicyTypeNames: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerPolicyTypesInput =
  typeof DescribeLoadBalancerPolicyTypesInput.Type;

export const DescribeAccessPointsInput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerNames: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Marker: Schema_optionalKey(Schema_String),
      PageSize: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(400).annotate({
            expected: "a value less than or equal to 400",
          }),
        ),
      ),
    }),
  ),
);

export type DescribeAccessPointsInput = typeof DescribeAccessPointsInput.Type;

export const DependencyThrottleException = AccessPointNotFoundException;

export type DependencyThrottleException =
  typeof DependencyThrottleException.Type;

export const DescribeTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerNames: awsXmlList(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
      "member",
      true,
    ),
  }),
);

export type DescribeTagsInput = typeof DescribeTagsInput.Type;

export const DetachLoadBalancerFromSubnetsInput =
  AttachLoadBalancerToSubnetsInput;

export type DetachLoadBalancerFromSubnetsInput =
  typeof DetachLoadBalancerFromSubnetsInput.Type;

export const DetachLoadBalancerFromSubnetsOutput =
  AttachLoadBalancerToSubnetsOutput;

export type DetachLoadBalancerFromSubnetsOutput =
  typeof DetachLoadBalancerFromSubnetsOutput.Type;

export const RemoveAvailabilityZonesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      AvailabilityZones: awsXmlList(
        Schema_Array(Schema_String),
        "member",
        true,
      ),
    }),
);

export type RemoveAvailabilityZonesInput =
  typeof RemoveAvailabilityZonesInput.Type;

export const RemoveAvailabilityZonesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        AvailabilityZones: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
);

export type RemoveAvailabilityZonesOutput =
  typeof RemoveAvailabilityZonesOutput.Type;

export const AddAvailabilityZonesInput = RemoveAvailabilityZonesInput;

export type AddAvailabilityZonesInput = typeof AddAvailabilityZonesInput.Type;

export const AddAvailabilityZonesOutput = RemoveAvailabilityZonesOutput;

export type AddAvailabilityZonesOutput = typeof AddAvailabilityZonesOutput.Type;

export const RemoveTagsOutput = AddTagsOutput;

export type RemoveTagsOutput = typeof RemoveTagsOutput.Type;

export const SetLoadBalancerListenerSSLCertificateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      LoadBalancerPort: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      SSLCertificateId: Schema_String,
    }),
  );

export type SetLoadBalancerListenerSSLCertificateInput =
  typeof SetLoadBalancerListenerSSLCertificateInput.Type;

export const SetLoadBalancerListenerSSLCertificateOutput = AddTagsOutput;

export type SetLoadBalancerListenerSSLCertificateOutput =
  typeof SetLoadBalancerListenerSSLCertificateOutput.Type;

export const ListenerNotFoundException = AccessPointNotFoundException;

export type ListenerNotFoundException = typeof ListenerNotFoundException.Type;

export const SetLoadBalancerPoliciesForBackendServerInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      InstancePort: Schema_Number.check(Schema_isFinite()),
      PolicyNames: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
  );

export type SetLoadBalancerPoliciesForBackendServerInput =
  typeof SetLoadBalancerPoliciesForBackendServerInput.Type;

export const SetLoadBalancerPoliciesForBackendServerOutput = AddTagsOutput;

export type SetLoadBalancerPoliciesForBackendServerOutput =
  typeof SetLoadBalancerPoliciesForBackendServerOutput.Type;

export const SetLoadBalancerPoliciesOfListenerInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      LoadBalancerPort: Schema_Number.annotate({ default: 0 }).check(
        Schema_isFinite(),
      ),
      PolicyNames: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
  );

export type SetLoadBalancerPoliciesOfListenerInput =
  typeof SetLoadBalancerPoliciesOfListenerInput.Type;

export const SetLoadBalancerPoliciesOfListenerOutput = AddTagsOutput;

export type SetLoadBalancerPoliciesOfListenerOutput =
  typeof SetLoadBalancerPoliciesOfListenerOutput.Type;

export const HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Target: Schema_String,
    Interval: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
      Schema_isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
    Timeout: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(60).annotate({
        expected: "a value less than or equal to 60",
      }),
    ),
    UnhealthyThreshold: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    HealthyThreshold: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "HealthCheck" }),
);

export type HealthCheck = typeof HealthCheck.Type;

export const Listener = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: Schema_String,
    LoadBalancerPort: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
    ),
    InstanceProtocol: Schema_optionalKey(Schema_String),
    InstancePort: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    SSLCertificateId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Listener" }),
);

export type Listener = typeof Listener.Type;

export const PolicyAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AttributeName: Schema_optionalKey(Schema_String),
      AttributeValue: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PolicyAttribute" }),
  ),
);

export type PolicyAttribute = typeof PolicyAttribute.Type;

export const Instance = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      InstanceId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Instance" }),
  ),
);

export type Instance = typeof Instance.Type;

export const Limit = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      Max: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "Limit" }),
  ),
);

export type Limit = typeof Limit.Type;

export const InstanceState = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      InstanceId: Schema_optionalKey(Schema_String),
      State: Schema_optionalKey(Schema_String),
      ReasonCode: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "InstanceState" }),
  ),
);

export type InstanceState = typeof InstanceState.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const CrossZoneLoadBalancing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "CrossZoneLoadBalancing" }),
);

export type CrossZoneLoadBalancing = typeof CrossZoneLoadBalancing.Type;

export const AccessLog = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
    S3BucketName: Schema_optionalKey(Schema_String),
    EmitInterval: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    S3BucketPrefix: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AccessLog" }),
);

export type AccessLog = typeof AccessLog.Type;

export const ConnectionDraining = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean.annotate({ default: false }),
    Timeout: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
  }).annotate({ identifier: "ConnectionDraining" }),
);

export type ConnectionDraining = typeof ConnectionDraining.Type;

export const ConnectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdleTimeout: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(3600).annotate({
        expected: "a value less than or equal to 3600",
      }),
    ),
  }).annotate({ identifier: "ConnectionSettings" }),
);

export type ConnectionSettings = typeof ConnectionSettings.Type;

export const PolicyAttributeDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AttributeName: Schema_optionalKey(Schema_String),
      AttributeValue: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PolicyAttributeDescription" }),
  ),
);

export type PolicyAttributeDescription = typeof PolicyAttributeDescription.Type;

export const PolicyAttributeTypeDescription = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        AttributeName: Schema_optionalKey(Schema_String),
        AttributeType: Schema_optionalKey(Schema_String),
        Description: Schema_optionalKey(Schema_String),
        DefaultValue: Schema_optionalKey(Schema_String),
        Cardinality: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "PolicyAttributeTypeDescription" }),
    ),
);

export type PolicyAttributeTypeDescription =
  typeof PolicyAttributeTypeDescription.Type;

export const BackendServerDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      InstancePort: Schema_optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
      PolicyNames: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "BackendServerDescription" }),
  ),
);

export type BackendServerDescription = typeof BackendServerDescription.Type;

export const SourceSecurityGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      OwnerAlias: Schema_optionalKey(Schema_String),
      GroupName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "SourceSecurityGroup" }),
  ),
);

export type SourceSecurityGroup = typeof SourceSecurityGroup.Type;

export const AdditionalAttributeKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "AdditionalAttributeKey" }),
  ),
);

export type AdditionalAttributeKey = typeof AdditionalAttributeKey.Type;

export const AdditionalAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "AdditionalAttributeValue" }),
  ),
);

export type AdditionalAttributeValue = typeof AdditionalAttributeValue.Type;

export const AppCookieStickinessPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PolicyName: Schema_optionalKey(Schema_String),
      CookieName: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "AppCookieStickinessPolicy" }),
  ),
);

export type AppCookieStickinessPolicy = typeof AppCookieStickinessPolicy.Type;

export const LBCookieStickinessPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PolicyName: Schema_optionalKey(Schema_String),
      CookieExpirationPeriod: Schema_optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "LBCookieStickinessPolicy" }),
  ),
);

export type LBCookieStickinessPolicy = typeof LBCookieStickinessPolicy.Type;

export const ConfigureHealthCheckInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerName: Schema_String,
    HealthCheck: HealthCheck,
  }),
);

export type ConfigureHealthCheckInput = typeof ConfigureHealthCheckInput.Type;

export const ConfigureHealthCheckOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      HealthCheck: Schema_optionalKey(HealthCheck),
    }),
  ),
);

export type ConfigureHealthCheckOutput = typeof ConfigureHealthCheckOutput.Type;

export const CreateLoadBalancerListenerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      Listeners: awsXmlList(Schema_Array(Listener), "member", true),
    }),
);

export type CreateLoadBalancerListenerInput =
  typeof CreateLoadBalancerListenerInput.Type;

export const ListenerDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Listener: Schema_optionalKey(Listener),
      PolicyNames: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "ListenerDescription" }),
  ),
);

export type ListenerDescription = typeof ListenerDescription.Type;

export const CreateLoadBalancerPolicyInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      PolicyName: Schema_String,
      PolicyTypeName: Schema_String,
      PolicyAttributes: Schema_optionalKey(
        awsXmlList(Schema_Array(PolicyAttribute), "member", true),
      ),
    }),
);

export type CreateLoadBalancerPolicyInput =
  typeof CreateLoadBalancerPolicyInput.Type;

export const DeregisterEndPointsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerName: Schema_String,
    Instances: awsXmlList(Schema_Array(Instance), "member", true),
  }),
);

export type DeregisterEndPointsInput = typeof DeregisterEndPointsInput.Type;

export const DeregisterEndPointsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Instances: Schema_optionalKey(
        awsXmlList(Schema_Array(Instance), "member", true),
      ),
    }),
  ),
);

export type DeregisterEndPointsOutput = typeof DeregisterEndPointsOutput.Type;

export const DescribeEndPointStateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerName: Schema_String,
    Instances: Schema_optionalKey(
      awsXmlList(Schema_Array(Instance), "member", true),
    ),
  }),
);

export type DescribeEndPointStateInput = typeof DescribeEndPointStateInput.Type;

export const RegisterEndPointsInput = DeregisterEndPointsInput;

export type RegisterEndPointsInput = typeof RegisterEndPointsInput.Type;

export const RegisterEndPointsOutput = DeregisterEndPointsOutput;

export type RegisterEndPointsOutput = typeof RegisterEndPointsOutput.Type;

export const DescribeAccountLimitsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Limits: Schema_optionalKey(
          awsXmlList(Schema_Array(Limit), "member", true),
        ),
        NextMarker: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type DescribeAccountLimitsOutput =
  typeof DescribeAccountLimitsOutput.Type;

export const DescribeEndPointStateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        InstanceStates: Schema_optionalKey(
          awsXmlList(Schema_Array(InstanceState), "member", true),
        ),
      }),
    ),
);

export type DescribeEndPointStateOutput =
  typeof DescribeEndPointStateOutput.Type;

export const TagKeyOnly = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(TagKey),
    }).annotate({ identifier: "TagKeyOnly" }),
  ),
);

export type TagKeyOnly = typeof TagKeyOnly.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const PolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PolicyName: Schema_optionalKey(Schema_String),
      PolicyTypeName: Schema_optionalKey(Schema_String),
      PolicyAttributeDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(PolicyAttributeDescription), "member", true),
      ),
    }).annotate({ identifier: "PolicyDescription" }),
  ),
);

export type PolicyDescription = typeof PolicyDescription.Type;

export const PolicyTypeDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      PolicyTypeName: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      PolicyAttributeTypeDescriptions: Schema_optionalKey(
        awsXmlList(
          Schema_Array(PolicyAttributeTypeDescription),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "PolicyTypeDescription" }),
  ),
);

export type PolicyTypeDescription = typeof PolicyTypeDescription.Type;

export const AdditionalAttribute = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Key: Schema_optionalKey(AdditionalAttributeKey),
      Value: Schema_optionalKey(AdditionalAttributeValue),
    }).annotate({ identifier: "AdditionalAttribute" }),
  ),
);

export type AdditionalAttribute = typeof AdditionalAttribute.Type;

export const Policies = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      AppCookieStickinessPolicies: Schema_optionalKey(
        awsXmlList(Schema_Array(AppCookieStickinessPolicy), "member", true),
      ),
      LBCookieStickinessPolicies: Schema_optionalKey(
        awsXmlList(Schema_Array(LBCookieStickinessPolicy), "member", true),
      ),
      OtherPolicies: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "Policies" }),
  ),
);

export type Policies = typeof Policies.Type;

export const RemoveTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerNames: awsXmlList(Schema_Array(Schema_String), "member", true),
    Tags: awsXmlList(
      Schema_Array(TagKeyOnly).check(Schema_isMinLength(1)),
      "member",
      true,
    ),
  }),
);

export type RemoveTagsInput = typeof RemoveTagsInput.Type;

export const AddTagsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerNames: awsXmlList(Schema_Array(Schema_String), "member", true),
    Tags: awsXmlList(
      Schema_Array(Tag).check(Schema_isMinLength(1)),
      "member",
      true,
    ),
  }),
);

export type AddTagsInput = typeof AddTagsInput.Type;

export const CreateAccessPointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LoadBalancerName: Schema_String,
    Listeners: awsXmlList(Schema_Array(Listener), "member", true),
    AvailabilityZones: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Subnets: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    SecurityGroups: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Scheme: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(Schema_isMinLength(1)),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateAccessPointInput = typeof CreateAccessPointInput.Type;

export const TagDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerName: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(Schema_isMinLength(1)),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "TagDescription" }),
  ),
);

export type TagDescription = typeof TagDescription.Type;

export const DescribeLoadBalancerPoliciesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        PolicyDescriptions: Schema_optionalKey(
          awsXmlList(Schema_Array(PolicyDescription), "member", true),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerPoliciesOutput =
  typeof DescribeLoadBalancerPoliciesOutput.Type;

export const DescribeLoadBalancerPolicyTypesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        PolicyTypeDescriptions: Schema_optionalKey(
          awsXmlList(Schema_Array(PolicyTypeDescription), "member", true),
        ),
      }),
    ),
  );

export type DescribeLoadBalancerPolicyTypesOutput =
  typeof DescribeLoadBalancerPolicyTypesOutput.Type;

export const LoadBalancerAttributes = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CrossZoneLoadBalancing: Schema_optionalKey(CrossZoneLoadBalancing),
      AccessLog: Schema_optionalKey(AccessLog),
      ConnectionDraining: Schema_optionalKey(ConnectionDraining),
      ConnectionSettings: Schema_optionalKey(ConnectionSettings),
      AdditionalAttributes: Schema_optionalKey(
        awsXmlList(
          Schema_Array(AdditionalAttribute).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "LoadBalancerAttributes" }),
  ),
);

export type LoadBalancerAttributes = typeof LoadBalancerAttributes.Type;

export const LoadBalancerDescription = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerName: Schema_optionalKey(Schema_String),
      DNSName: Schema_optionalKey(Schema_String),
      CanonicalHostedZoneName: Schema_optionalKey(Schema_String),
      CanonicalHostedZoneNameID: Schema_optionalKey(Schema_String),
      ListenerDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(ListenerDescription), "member", true),
      ),
      Policies: Schema_optionalKey(Policies),
      BackendServerDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(BackendServerDescription), "member", true),
      ),
      AvailabilityZones: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      Subnets: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      VPCId: Schema_optionalKey(Schema_String),
      Instances: Schema_optionalKey(
        awsXmlList(Schema_Array(Instance), "member", true),
      ),
      HealthCheck: Schema_optionalKey(HealthCheck),
      SourceSecurityGroup: Schema_optionalKey(SourceSecurityGroup),
      SecurityGroups: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      CreatedTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Scheme: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LoadBalancerDescription" }),
  ),
);

export type LoadBalancerDescription = typeof LoadBalancerDescription.Type;

export const DescribeTagsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TagDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(TagDescription), "member", true),
      ),
    }),
  ),
);

export type DescribeTagsOutput = typeof DescribeTagsOutput.Type;

export const DescribeLoadBalancerAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        LoadBalancerAttributes: Schema_optionalKey(LoadBalancerAttributes),
      }),
    ),
  );

export type DescribeLoadBalancerAttributesOutput =
  typeof DescribeLoadBalancerAttributesOutput.Type;

export const ModifyLoadBalancerAttributesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoadBalancerName: Schema_String,
      LoadBalancerAttributes: LoadBalancerAttributes,
    }),
  );

export type ModifyLoadBalancerAttributesInput =
  typeof ModifyLoadBalancerAttributesInput.Type;

export const ModifyLoadBalancerAttributesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        LoadBalancerName: Schema_optionalKey(Schema_String),
        LoadBalancerAttributes: Schema_optionalKey(LoadBalancerAttributes),
      }),
    ),
  );

export type ModifyLoadBalancerAttributesOutput =
  typeof ModifyLoadBalancerAttributesOutput.Type;

export const DescribeAccessPointsOutput = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      LoadBalancerDescriptions: Schema_optionalKey(
        awsXmlList(Schema_Array(LoadBalancerDescription), "member", true),
      ),
      NextMarker: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type DescribeAccessPointsOutput = typeof DescribeAccessPointsOutput.Type;
