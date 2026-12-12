// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+:versions:[^:]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]*:iot:[^:]*:[0-9]+:(thing|thinggroup)\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:iot:[^:]*:[0-9]+:thinggroup\\/.+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:iot:[^:]+:[0-9]+:job\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):components:[^:]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]*:greengrass:[^:]*:(aws|[0-9]+):(components|deployments|coreDevices):",
      "u",
    ),
  ),
);

export const AssociateServiceRoleToAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RoleArn: Schema_String,
    }),
  );

export type AssociateServiceRoleToAccountRequest =
  typeof AssociateServiceRoleToAccountRequest.Type;

export const AssociateServiceRoleToAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type AssociateServiceRoleToAccountResponseContent =
  typeof AssociateServiceRoleToAccountResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type CancelDeploymentRequest = typeof CancelDeploymentRequest.Type;

export const CancelDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }),
);

export type CancelDeploymentResponseContent =
  typeof CancelDeploymentResponseContent.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const RequestAlreadyInProgressException = AccessDeniedException;

export type RequestAlreadyInProgressException =
  typeof RequestAlreadyInProgressException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_String,
      serviceCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deploymentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      iotJobId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      iotJobArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const DeleteComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_2),
  }),
);

export type DeleteComponentRequest = typeof DeleteComponentRequest.Type;

export const DeleteCoreDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coreDeviceThingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }),
);

export type DeleteCoreDeviceRequest = typeof DeleteCoreDeviceRequest.Type;

export const DeleteDeploymentRequest = CancelDeploymentRequest;

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequest.Type;

export const DescribeComponentRequest = DeleteComponentRequest;

export type DescribeComponentRequest = typeof DescribeComponentRequest.Type;

export const DisassociateServiceRoleFromAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DisassociateServiceRoleFromAccountRequest =
  typeof DisassociateServiceRoleFromAccountRequest.Type;

export const DisassociateServiceRoleFromAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DisassociatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type DisassociateServiceRoleFromAccountResponseContent =
  typeof DisassociateServiceRoleFromAccountResponseContent.Type;

export const GetComponentVersionArtifactResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      preSignedUrl: Schema_String.check(Schema_isMinLength(1)),
    }),
  );

export type GetComponentVersionArtifactResponseContent =
  typeof GetComponentVersionArtifactResponseContent.Type;

export const GetConnectivityInfoRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }),
);

export type GetConnectivityInfoRequest = typeof GetConnectivityInfoRequest.Type;

export const GetCoreDeviceRequest = DeleteCoreDeviceRequest;

export type GetCoreDeviceRequest = typeof GetCoreDeviceRequest.Type;

export const GetDeploymentRequest = CancelDeploymentRequest;

export type GetDeploymentRequest = typeof GetDeploymentRequest.Type;

export const GetServiceRoleForAccountRequest =
  DisassociateServiceRoleFromAccountRequest;

export type GetServiceRoleForAccountRequest =
  typeof GetServiceRoleForAccountRequest.Type;

export const GetServiceRoleForAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociatedAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetServiceRoleForAccountResponseContent =
  typeof GetServiceRoleForAccountResponseContent.Type;

export const ListClientDevicesAssociatedWithCoreDeviceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      coreDeviceThingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClientDevicesAssociatedWithCoreDeviceRequest =
  typeof ListClientDevicesAssociatedWithCoreDeviceRequest.Type;

export const ListComponentVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_6),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListComponentVersionsRequest =
  typeof ListComponentVersionsRequest.Type;

export const ListEffectiveDeploymentsRequest =
  ListClientDevicesAssociatedWithCoreDeviceRequest;

export type ListEffectiveDeploymentsRequest =
  typeof ListEffectiveDeploymentsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_7),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_7),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateConnectivityInfoResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type UpdateConnectivityInfoResponseContent =
  typeof UpdateConnectivityInfoResponseContent.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AssociateClientDeviceWithCoreDeviceEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }).annotate({ identifier: "AssociateClientDeviceWithCoreDeviceEntry" }),
  );

export type AssociateClientDeviceWithCoreDeviceEntry =
  typeof AssociateClientDeviceWithCoreDeviceEntry.Type;

export const AssociateClientDeviceWithCoreDeviceErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      code: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }).annotate({
      identifier: "AssociateClientDeviceWithCoreDeviceErrorEntry",
    }),
  );

export type AssociateClientDeviceWithCoreDeviceErrorEntry =
  typeof AssociateClientDeviceWithCoreDeviceErrorEntry.Type;

export const DisassociateClientDeviceFromCoreDeviceEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }).annotate({ identifier: "DisassociateClientDeviceFromCoreDeviceEntry" }),
  );

export type DisassociateClientDeviceFromCoreDeviceEntry =
  typeof DisassociateClientDeviceFromCoreDeviceEntry.Type;

export const DisassociateClientDeviceFromCoreDeviceErrorEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      code: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }).annotate({
      identifier: "DisassociateClientDeviceFromCoreDeviceErrorEntry",
    }),
  );

export type DisassociateClientDeviceFromCoreDeviceErrorEntry =
  typeof DisassociateClientDeviceFromCoreDeviceErrorEntry.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const RecipeOutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecipeOutputFormat" }),
);

export type RecipeOutputFormat = typeof RecipeOutputFormat.Type;

export const S3EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3EndpointType" }),
);

export type S3EndpointType = typeof S3EndpointType.Type;

export const IotEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IotEndpointType" }),
);

export type IotEndpointType = typeof IotEndpointType.Type;

export const ConnectivityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    HostAddress: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    PortNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    Metadata: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConnectivityInfo" }),
);

export type ConnectivityInfo = typeof ConnectivityInfo.Type;

export const CoreDeviceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoreDeviceStatus" }),
);

export type CoreDeviceStatus = typeof CoreDeviceStatus.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const AssociatedClientDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    associationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AssociatedClientDevice" }),
);

export type AssociatedClientDevice = typeof AssociatedClientDevice.Type;

export const ComponentVersionListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    componentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "ComponentVersionListItem" }),
);

export type ComponentVersionListItem = typeof ComponentVersionListItem.Type;

export const ComponentVisibilityScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentVisibilityScope" }),
);

export type ComponentVisibilityScope = typeof ComponentVisibilityScope.Type;

export const DeploymentHistoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeploymentHistoryFilter" }),
);

export type DeploymentHistoryFilter = typeof DeploymentHistoryFilter.Type;

export const InstalledComponentTopologyFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "InstalledComponentTopologyFilter" }),
  );

export type InstalledComponentTopologyFilter =
  typeof InstalledComponentTopologyFilter.Type;

export const CloudComponentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CloudComponentState" }),
);

export type CloudComponentState = typeof CloudComponentState.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "StringMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type StringMap = typeof StringMap.Type;

export const VendorGuidance = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VendorGuidance" }),
);

export type VendorGuidance = typeof VendorGuidance.Type;

export const IoTJobTimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inProgressTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "IoTJobTimeoutConfig" }),
);

export type IoTJobTimeoutConfig = typeof IoTJobTimeoutConfig.Type;

export const DeploymentFailureHandlingPolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DeploymentFailureHandlingPolicy" }),
);

export type DeploymentFailureHandlingPolicy =
  typeof DeploymentFailureHandlingPolicy.Type;

export const DeploymentConfigurationValidationPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      timeoutInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "DeploymentConfigurationValidationPolicy" }),
  );

export type DeploymentConfigurationValidationPolicy =
  typeof DeploymentConfigurationValidationPolicy.Type;

export const PlatformAttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "PlatformAttributesMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type PlatformAttributesMap = typeof PlatformAttributesMap.Type;

export const EffectiveDeploymentExecutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "EffectiveDeploymentExecutionStatus",
    }),
  );

export type EffectiveDeploymentExecutionStatus =
  typeof EffectiveDeploymentExecutionStatus.Type;

export const EffectiveDeploymentStatusDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorStack: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
      errorTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "EffectiveDeploymentStatusDetails" }),
  );

export type EffectiveDeploymentStatusDetails =
  typeof EffectiveDeploymentStatusDetails.Type;

export const InstalledComponentLifecycleState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "InstalledComponentLifecycleState" }),
  );

export type InstalledComponentLifecycleState =
  typeof InstalledComponentLifecycleState.Type;

export const ComponentVersionRequirementMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(Schema_isMinLength(1)),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1)),
      ).annotate({
        identifier: "ComponentVersionRequirementMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ComponentVersionRequirementMap =
  typeof ComponentVersionRequirementMap.Type;

export const LambdaInputPayloadEncodingType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "LambdaInputPayloadEncodingType" }),
);

export type LambdaInputPayloadEncodingType =
  typeof LambdaInputPayloadEncodingType.Type;

export const LambdaEnvironmentVariables = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "LambdaEnvironmentVariables",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type LambdaEnvironmentVariables = typeof LambdaEnvironmentVariables.Type;

export const ComponentConfigurationUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      merge: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10485760),
          ),
        ),
      ),
      reset: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "ComponentConfigurationUpdate" }),
);

export type ComponentConfigurationUpdate =
  typeof ComponentConfigurationUpdate.Type;

export const DeploymentComponentUpdatePolicyAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DeploymentComponentUpdatePolicyAction",
    }),
  );

export type DeploymentComponentUpdatePolicyAction =
  typeof DeploymentComponentUpdatePolicyAction.Type;

export const ComponentDependencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentDependencyType" }),
);

export type ComponentDependencyType = typeof ComponentDependencyType.Type;

export const LambdaEventSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LambdaEventSourceType" }),
);

export type LambdaEventSourceType = typeof LambdaEventSourceType.Type;

export const LambdaIsolationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LambdaIsolationMode" }),
);

export type LambdaIsolationMode = typeof LambdaIsolationMode.Type;

export const SystemResourceLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(9223372036854772000).annotate({
            expected: "a value less than or equal to 9223372036854772000",
          }),
        ),
      ),
    ),
    cpus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SystemResourceLimits" }),
);

export type SystemResourceLimits = typeof SystemResourceLimits.Type;

export const IoTJobRateIncreaseCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfNotifiedThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    numberOfSucceededThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "IoTJobRateIncreaseCriteria" }),
);

export type IoTJobRateIncreaseCriteria = typeof IoTJobRateIncreaseCriteria.Type;

export const IoTJobExecutionFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IoTJobExecutionFailureType" }),
);

export type IoTJobExecutionFailureType = typeof IoTJobExecutionFailureType.Type;

export const IoTJobAbortAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IoTJobAbortAction" }),
);

export type IoTJobAbortAction = typeof IoTJobAbortAction.Type;

export const LambdaFilesystemPermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LambdaFilesystemPermission" }),
);

export type LambdaFilesystemPermission = typeof LambdaFilesystemPermission.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const BatchAssociateClientDeviceWithCoreDeviceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssociateClientDeviceWithCoreDeviceEntry).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      coreDeviceThingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }),
  );

export type BatchAssociateClientDeviceWithCoreDeviceRequest =
  typeof BatchAssociateClientDeviceWithCoreDeviceRequest.Type;

export const BatchAssociateClientDeviceWithCoreDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssociateClientDeviceWithCoreDeviceErrorEntry).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type BatchAssociateClientDeviceWithCoreDeviceResponseContent =
  typeof BatchAssociateClientDeviceWithCoreDeviceResponseContent.Type;

export const BatchDisassociateClientDeviceFromCoreDeviceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DisassociateClientDeviceFromCoreDeviceEntry).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      coreDeviceThingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    }),
  );

export type BatchDisassociateClientDeviceFromCoreDeviceRequest =
  typeof BatchDisassociateClientDeviceFromCoreDeviceRequest.Type;

export const BatchDisassociateClientDeviceFromCoreDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errorEntries: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DisassociateClientDeviceFromCoreDeviceErrorEntry).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type BatchDisassociateClientDeviceFromCoreDeviceResponseContent =
  typeof BatchDisassociateClientDeviceFromCoreDeviceResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_7),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recipeOutputFormat: Schema_optionalKey(
      optionalRestJsonMember(RecipeOutputFormat),
    ),
    arn: Schema_String.check(schemaPattern_2),
  }),
);

export type GetComponentRequest = typeof GetComponentRequest.Type;

export const GetComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recipeOutputFormat: RecipeOutputFormat,
      recipe: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetComponentResponseContent =
  typeof GetComponentResponseContent.Type;

export const GetComponentVersionArtifactRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(schemaPattern_2),
      artifactName: Schema_String.check(Schema_isMinLength(1)),
      s3EndpointType: Schema_optionalKey(
        optionalRestJsonMember(S3EndpointType),
      ),
      iotEndpointType: Schema_optionalKey(
        optionalRestJsonMember(IotEndpointType),
      ),
    }),
  );

export type GetComponentVersionArtifactRequest =
  typeof GetComponentVersionArtifactRequest.Type;

export const GetConnectivityInfoResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectivityInfo: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectivityInfo)),
      ),
      Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetConnectivityInfoResponseContent =
  typeof GetConnectivityInfoResponseContent.Type;

export const UpdateConnectivityInfoRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ThingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      ConnectivityInfo: Schema_Array(ConnectivityInfo),
    }),
);

export type UpdateConnectivityInfoRequest =
  typeof UpdateConnectivityInfoRequest.Type;

export const GetCoreDeviceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      coreDeviceThingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      coreVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      platform: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      architecture: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      runtime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CoreDeviceStatus)),
      lastStatusUpdateTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetCoreDeviceResponseContent =
  typeof GetCoreDeviceResponseContent.Type;

export const ListCoreDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingGroupArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CoreDeviceStatus)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    runtime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }),
);

export type ListCoreDevicesRequest = typeof ListCoreDevicesRequest.Type;

export const CoreDevice = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coreDeviceThingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CoreDeviceStatus)),
    lastStatusUpdateTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    platform: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    architecture: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    runtime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "CoreDevice" }),
);

export type CoreDevice = typeof CoreDevice.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    revisionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    deploymentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    deploymentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    creationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deploymentStatus: Schema_optionalKey(
      optionalRestJsonMember(DeploymentStatus),
    ),
    isLatestForTarget: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    parentTargetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const ListClientDevicesAssociatedWithCoreDeviceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      associatedClientDevices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssociatedClientDevice).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListClientDevicesAssociatedWithCoreDeviceResponseContent =
  typeof ListClientDevicesAssociatedWithCoreDeviceResponseContent.Type;

export const ListComponentVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentVersionListItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListComponentVersionsResponseContent =
  typeof ListComponentVersionsResponseContent.Type;

export const ListComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scope: Schema_optionalKey(optionalRestJsonMember(ComponentVisibilityScope)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListComponentsRequest = typeof ListComponentsRequest.Type;

export const ListDeploymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    historyFilter: Schema_optionalKey(
      optionalRestJsonMember(DeploymentHistoryFilter),
    ),
    parentTargetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListDeploymentsRequest = typeof ListDeploymentsRequest.Type;

export const ListInstalledComponentsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      coreDeviceThingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      topologyFilter: Schema_optionalKey(
        optionalRestJsonMember(InstalledComponentTopologyFilter),
      ),
    }),
);

export type ListInstalledComponentsRequest =
  typeof ListInstalledComponentsRequest.Type;

export const CloudComponentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentState: Schema_optionalKey(
      optionalRestJsonMember(CloudComponentState),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    errors: Schema_optionalKey(optionalRestJsonMember(StringMap)),
    vendorGuidance: Schema_optionalKey(optionalRestJsonMember(VendorGuidance)),
    vendorGuidanceMessage: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "CloudComponentStatus" }),
);

export type CloudComponentStatus = typeof CloudComponentStatus.Type;

export const ResolvedComponentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    componentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    recipe: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    vendorGuidance: Schema_optionalKey(optionalRestJsonMember(VendorGuidance)),
    message: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "ResolvedComponentVersion" }),
);

export type ResolvedComponentVersion = typeof ResolvedComponentVersion.Type;

export const ComponentPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(PlatformAttributesMap),
    ),
  }).annotate({ identifier: "ComponentPlatform" }),
);

export type ComponentPlatform = typeof ComponentPlatform.Type;

export const EffectiveDeployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deploymentId: Schema_String,
    deploymentName: Schema_String,
    iotJobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    iotJobArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    targetArn: Schema_String.check(schemaPattern_3),
    coreDeviceExecutionStatus: EffectiveDeploymentExecutionStatus,
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    modifiedTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    statusDetails: Schema_optionalKey(
      optionalRestJsonMember(EffectiveDeploymentStatusDetails),
    ),
  }).annotate({ identifier: "EffectiveDeployment" }),
);

export type EffectiveDeployment = typeof EffectiveDeployment.Type;

export const InstalledComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    componentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    lifecycleState: Schema_optionalKey(
      optionalRestJsonMember(InstalledComponentLifecycleState),
    ),
    lifecycleStateDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    isRoot: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    lastStatusChangeTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastReportedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastInstallationSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    lifecycleStatusCodes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "InstalledComponent" }),
);

export type InstalledComponent = typeof InstalledComponent.Type;

export const ComponentCandidate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    componentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    versionRequirements: Schema_optionalKey(
      optionalRestJsonMember(ComponentVersionRequirementMap),
    ),
  }).annotate({ identifier: "ComponentCandidate" }),
);

export type ComponentCandidate = typeof ComponentCandidate.Type;

export const DeploymentComponentUpdatePolicy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      timeoutInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      action: Schema_optionalKey(
        optionalRestJsonMember(DeploymentComponentUpdatePolicyAction),
      ),
    }).annotate({ identifier: "DeploymentComponentUpdatePolicy" }),
);

export type DeploymentComponentUpdatePolicy =
  typeof DeploymentComponentUpdatePolicy.Type;

export const ComponentDependencyRequirement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      versionRequirement: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      dependencyType: Schema_optionalKey(
        optionalRestJsonMember(ComponentDependencyType),
      ),
    }).annotate({ identifier: "ComponentDependencyRequirement" }),
);

export type ComponentDependencyRequirement =
  typeof ComponentDependencyRequirement.Type;

export const LambdaEventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topic: Schema_String,
    type: LambdaEventSourceType,
  }).annotate({ identifier: "LambdaEventSource" }),
);

export type LambdaEventSource = typeof LambdaEventSource.Type;

export const ComponentRunWith = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    posixUser: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    systemResourceLimits: Schema_optionalKey(
      optionalRestJsonMember(SystemResourceLimits),
    ),
    windowsUser: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "ComponentRunWith" }),
);

export type ComponentRunWith = typeof ComponentRunWith.Type;

export const IoTJobExponentialRolloutRate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      baseRatePerMinute: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      incrementFactor: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(5).annotate({
          expected: "a value less than or equal to 5",
        }),
      ),
      rateIncreaseCriteria: IoTJobRateIncreaseCriteria,
    }).annotate({ identifier: "IoTJobExponentialRolloutRate" }),
);

export type IoTJobExponentialRolloutRate =
  typeof IoTJobExponentialRolloutRate.Type;

export const IoTJobAbortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureType: IoTJobExecutionFailureType,
    action: IoTJobAbortAction,
    thresholdPercentage: Schema_Number.annotate({
      format: "double",
      default: 0,
    }).check(
      Schema_isFinite(),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    minNumberOfExecutedThings: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "IoTJobAbortCriteria" }),
);

export type IoTJobAbortCriteria = typeof IoTJobAbortCriteria.Type;

export const LambdaVolumeMount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourcePath: Schema_String,
    destinationPath: Schema_String,
    permission: Schema_optionalKey(
      optionalRestJsonMember(LambdaFilesystemPermission),
    ),
    addGroupOwner: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LambdaVolumeMount" }),
);

export type LambdaVolumeMount = typeof LambdaVolumeMount.Type;

export const LambdaDeviceMount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    permission: Schema_optionalKey(
      optionalRestJsonMember(LambdaFilesystemPermission),
    ),
    addGroupOwner: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "LambdaDeviceMount" }),
);

export type LambdaDeviceMount = typeof LambdaDeviceMount.Type;

export const ListCoreDevicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      coreDevices: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CoreDevice)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCoreDevicesResponseContent =
  typeof ListCoreDevicesResponseContent.Type;

export const ListDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      deployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Deployment)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDeploymentsResponseContent =
  typeof ListDeploymentsResponseContent.Type;

export const CreateComponentVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      componentName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      componentVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      creationTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: CloudComponentStatus,
    }),
  );

export type CreateComponentVersionResponseContent =
  typeof CreateComponentVersionResponseContent.Type;

export const ResolveComponentCandidatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resolvedComponentVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResolvedComponentVersion)),
      ),
    }),
  );

export type ResolveComponentCandidatesResponseContent =
  typeof ResolveComponentCandidatesResponseContent.Type;

export const DescribeComponentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      componentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      componentVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      creationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      publisher: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(CloudComponentStatus)),
      platforms: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentPlatform)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type DescribeComponentResponseContent =
  typeof DescribeComponentResponseContent.Type;

export const ComponentLatestVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    componentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    creationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    publisher: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    platforms: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentPlatform)),
    ),
  }).annotate({ identifier: "ComponentLatestVersion" }),
);

export type ComponentLatestVersion = typeof ComponentLatestVersion.Type;

export const ListEffectiveDeploymentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      effectiveDeployments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EffectiveDeployment)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListEffectiveDeploymentsResponseContent =
  typeof ListEffectiveDeploymentsResponseContent.Type;

export const ListInstalledComponentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      installedComponents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstalledComponent)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstalledComponentsResponseContent =
  typeof ListInstalledComponentsResponseContent.Type;

export const ResolveComponentCandidatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      platform: Schema_optionalKey(optionalRestJsonMember(ComponentPlatform)),
      componentCandidates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentCandidate)),
      ),
    }),
  );

export type ResolveComponentCandidatesRequest =
  typeof ResolveComponentCandidatesRequest.Type;

export const DeploymentPolicies = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureHandlingPolicy: Schema_optionalKey(
      optionalRestJsonMember(DeploymentFailureHandlingPolicy),
    ),
    componentUpdatePolicy: Schema_optionalKey(
      optionalRestJsonMember(DeploymentComponentUpdatePolicy),
    ),
    configurationValidationPolicy: Schema_optionalKey(
      optionalRestJsonMember(DeploymentConfigurationValidationPolicy),
    ),
  }).annotate({ identifier: "DeploymentPolicies" }),
);

export type DeploymentPolicies = typeof DeploymentPolicies.Type;

export const ComponentDependencyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ComponentDependencyRequirement).check(
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "ComponentDependencyMap",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type ComponentDependencyMap = typeof ComponentDependencyMap.Type;

export const ComponentDeploymentSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      configurationUpdate: Schema_optionalKey(
        optionalRestJsonMember(ComponentConfigurationUpdate),
      ),
      runWith: Schema_optionalKey(optionalRestJsonMember(ComponentRunWith)),
    }).annotate({ identifier: "ComponentDeploymentSpecification" }),
  );

export type ComponentDeploymentSpecification =
  typeof ComponentDeploymentSpecification.Type;

export const IoTJobExecutionsRolloutConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      exponentialRate: Schema_optionalKey(
        optionalRestJsonMember(IoTJobExponentialRolloutRate),
      ),
      maximumPerMinute: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "IoTJobExecutionsRolloutConfig" }),
);

export type IoTJobExecutionsRolloutConfig =
  typeof IoTJobExecutionsRolloutConfig.Type;

export const IoTJobAbortConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteriaList: Schema_Array(IoTJobAbortCriteria).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "IoTJobAbortConfig" }),
);

export type IoTJobAbortConfig = typeof IoTJobAbortConfig.Type;

export const LambdaContainerParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    memorySizeInKB: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mountROSysfs: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    volumes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LambdaVolumeMount)),
    ),
    devices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LambdaDeviceMount)),
    ),
  }).annotate({ identifier: "LambdaContainerParams" }),
);

export type LambdaContainerParams = typeof LambdaContainerParams.Type;

export const Component = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    latestVersion: Schema_optionalKey(
      optionalRestJsonMember(ComponentLatestVersion),
    ),
  }).annotate({ identifier: "Component" }),
);

export type Component = typeof Component.Type;

export const ComponentDeploymentSpecifications =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, ComponentDeploymentSpecification).check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1)),
      ).annotate({
        identifier: "ComponentDeploymentSpecifications",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ComponentDeploymentSpecifications =
  typeof ComponentDeploymentSpecifications.Type;

export const DeploymentIoTJobConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobExecutionsRolloutConfig: Schema_optionalKey(
        optionalRestJsonMember(IoTJobExecutionsRolloutConfig),
      ),
      abortConfig: Schema_optionalKey(
        optionalRestJsonMember(IoTJobAbortConfig),
      ),
      timeoutConfig: Schema_optionalKey(
        optionalRestJsonMember(IoTJobTimeoutConfig),
      ),
    }).annotate({ identifier: "DeploymentIoTJobConfiguration" }),
);

export type DeploymentIoTJobConfiguration =
  typeof DeploymentIoTJobConfiguration.Type;

export const LambdaLinuxProcessParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isolationMode: Schema_optionalKey(
      optionalRestJsonMember(LambdaIsolationMode),
    ),
    containerParams: Schema_optionalKey(
      optionalRestJsonMember(LambdaContainerParams),
    ),
  }).annotate({ identifier: "LambdaLinuxProcessParams" }),
);

export type LambdaLinuxProcessParams = typeof LambdaLinuxProcessParams.Type;

export const ListComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      components: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Component)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListComponentsResponseContent =
  typeof ListComponentsResponseContent.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetArn: Schema_String.check(schemaPattern_3),
    deploymentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    components: Schema_optionalKey(
      optionalRestJsonMember(ComponentDeploymentSpecifications),
    ),
    iotJobConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DeploymentIoTJobConfiguration),
    ),
    deploymentPolicies: Schema_optionalKey(
      optionalRestJsonMember(DeploymentPolicies),
    ),
    parentTargetArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const GetDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      revisionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      deploymentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      deploymentName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      deploymentStatus: Schema_optionalKey(
        optionalRestJsonMember(DeploymentStatus),
      ),
      iotJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      iotJobArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      components: Schema_optionalKey(
        optionalRestJsonMember(ComponentDeploymentSpecifications),
      ),
      deploymentPolicies: Schema_optionalKey(
        optionalRestJsonMember(DeploymentPolicies),
      ),
      iotJobConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DeploymentIoTJobConfiguration),
      ),
      creationTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      isLatestForTarget: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      parentTargetArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetDeploymentResponseContent =
  typeof GetDeploymentResponseContent.Type;

export const LambdaExecutionParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LambdaEventSource)),
    ),
    maxQueueSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxInstancesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxIdleTimeInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    timeoutInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusTimeoutInSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    pinned: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    inputPayloadEncodingType: Schema_optionalKey(
      optionalRestJsonMember(LambdaInputPayloadEncodingType),
    ),
    execArgs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    environmentVariables: Schema_optionalKey(
      optionalRestJsonMember(LambdaEnvironmentVariables),
    ),
    linuxProcessParams: Schema_optionalKey(
      optionalRestJsonMember(LambdaLinuxProcessParams),
    ),
  }).annotate({ identifier: "LambdaExecutionParameters" }),
);

export type LambdaExecutionParameters = typeof LambdaExecutionParameters.Type;

export const LambdaFunctionRecipeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lambdaArn: Schema_String.check(Schema_isMinLength(1)),
    componentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    componentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    componentPlatforms: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentPlatform)),
    ),
    componentDependencies: Schema_optionalKey(
      optionalRestJsonMember(ComponentDependencyMap),
    ),
    componentLambdaParameters: Schema_optionalKey(
      optionalRestJsonMember(LambdaExecutionParameters),
    ),
  }).annotate({ identifier: "LambdaFunctionRecipeSource" }),
);

export type LambdaFunctionRecipeSource = typeof LambdaFunctionRecipeSource.Type;

export const CreateComponentVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inlineRecipe: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      lambdaFunction: Schema_optionalKey(
        optionalRestJsonMember(LambdaFunctionRecipeSource),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateComponentVersionRequest =
  typeof CreateComponentVersionRequest.Type;
