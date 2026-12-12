// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  makeFilterGroup as Schema_makeFilterGroup,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:[a-z0-9-\\\\.]{0,63}:[a-z0-9-\\\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9*.-]{1,255}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-_]{3,39}$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-5][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-_]{3,39}$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:).+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^256|512|1024|2048|4096|(0.25|0.5|1|2|4) vCPU$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^512|1024|2048|3072|4096|6144|8192|10240|12288|(0.5|1|2|3|4|6|8|10|12) GB$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):iam::[0-9]{12}:(role|role\\/service-role)\\/[\\w+=,.@\\-/]{1,1000}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[\\w]+)*:kms:[a-z\\-]+-[0-9]{1}:[0-9]{12}:key\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9]{12}.dkr.ecr.[a-z\\-]+-[0-9]{1}.amazonaws.com\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\\w\\d+\\-=._:\\/@])+|@([\\w\\d:]+))?)|(^public\\.ecr\\.aws\\/.+\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(:([\\w\\d+\\-=._:\\/@])+|@([\\w\\d:]+))?)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x0a\\x0d]+$", "u")),
);

export const AppRunnerResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "AppRunnerResourceArn" }),
  ),
);

export type AppRunnerResourceArn = typeof AppRunnerResourceArn.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_2.annotate({ identifier: "DomainName" }),
  ),
);

export type DomainName = typeof DomainName.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(51200),
    schemaPattern_3.annotate({ identifier: "String" }),
  ),
);

export type String1 = typeof String1.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(600).annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const AutoScalingConfigurationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(32),
      schemaPattern_4.annotate({ identifier: "AutoScalingConfigurationName" }),
    ),
);

export type AutoScalingConfigurationName =
  typeof AutoScalingConfigurationName.Type;

export const ConnectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(32),
    schemaPattern_4.annotate({ identifier: "ConnectionName" }),
  ),
);

export type ConnectionName = typeof ConnectionName.Type;

export const ProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GITHUB"),
    Schema_Literal("BITBUCKET"),
  ]).annotate({ identifier: "ProviderType" }),
);

export type ProviderType = typeof ProviderType.Type;

export const ObservabilityConfigurationName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(4),
      Schema_isMaxCodePoints(32),
      schemaPattern_4.annotate({
        identifier: "ObservabilityConfigurationName",
      }),
    ),
);

export type ObservabilityConfigurationName =
  typeof ObservabilityConfigurationName.Type;

export const ServiceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(40),
    schemaPattern_5.annotate({ identifier: "ServiceName" }),
  ),
);

export type ServiceName = typeof ServiceName.Type;

export const UUID = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(36),
    Schema_isMaxCodePoints(36),
    schemaPattern_6.annotate({ identifier: "UUID" }),
  ),
);

export type UUID = typeof UUID.Type;

export const VpcConnectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(40),
    schemaPattern_7.annotate({ identifier: "VpcConnectorName" }),
  ),
);

export type VpcConnectorName = typeof VpcConnectorName.Type;

export const VpcIngressConnectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4),
    Schema_isMaxCodePoints(40),
    schemaPattern_7.annotate({ identifier: "VpcIngressConnectionName" }),
  ),
);

export type VpcIngressConnectionName = typeof VpcIngressConnectionName.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_3.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const CustomDomainAssociationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("CREATING"),
      Schema_Literal("CREATE_FAILED"),
      Schema_Literal("ACTIVE"),
      Schema_Literal("DELETING"),
      Schema_Literal("DELETE_FAILED"),
      Schema_Literal("PENDING_CERTIFICATE_DNS_VALIDATION"),
      Schema_Literal("BINDING_CERTIFICATE"),
    ]).annotate({ identifier: "CustomDomainAssociationStatus" }),
);

export type CustomDomainAssociationStatus =
  typeof CustomDomainAssociationStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_3.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const AutoScalingConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("INACTIVE"),
    ]).annotate({ identifier: "AutoScalingConfigurationStatus" }),
);

export type AutoScalingConfigurationStatus =
  typeof AutoScalingConfigurationStatus.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_HANDSHAKE"),
    Schema_Literal("AVAILABLE"),
    Schema_Literal("ERROR"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const TracingVendor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AWSXRAY").annotate({ identifier: "TracingVendor" }),
);

export type TracingVendor = typeof TracingVendor.Type;

export const ObservabilityConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ACTIVE"),
      Schema_Literal("INACTIVE"),
    ]).annotate({ identifier: "ObservabilityConfigurationStatus" }),
  );

export type ObservabilityConfigurationStatus =
  typeof ObservabilityConfigurationStatus.Type;

export const Cpu = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(9),
    schemaPattern_9.annotate({ identifier: "Cpu" }),
  ),
);

export type Cpu = typeof Cpu.Type;

export const Memory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(6),
    schemaPattern_10.annotate({ identifier: "Memory" }),
  ),
);

export type Memory = typeof Memory.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(29),
    Schema_isMaxCodePoints(1024),
    schemaPattern_11.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const KmsKeyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "KmsKeyArn" }),
  ),
);

export type KmsKeyArn = typeof KmsKeyArn.Type;

export const HealthCheckProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("TCP"), Schema_Literal("HTTP")]).annotate({
    identifier: "HealthCheckProtocol",
  }),
);

export type HealthCheckProtocol = typeof HealthCheckProtocol.Type;

export const HealthCheckPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "HealthCheckPath" }),
  ),
);

export type HealthCheckPath = typeof HealthCheckPath.Type;

export const IngressConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IsPubliclyAccessible: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "IngressConfiguration" }),
);

export type IngressConfiguration = typeof IngressConfiguration.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("IPV4"), Schema_Literal("DUAL_STACK")]).annotate(
    { identifier: "IpAddressType" },
  ),
);

export type IpAddressType = typeof IpAddressType.Type;

export const ServiceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(32),
    Schema_isMaxCodePoints(32),
    schemaPattern_6.annotate({ identifier: "ServiceId" }),
  ),
);

export type ServiceId = typeof ServiceId.Type;

export const ServiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("RUNNING"),
    Schema_Literal("DELETED"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("PAUSED"),
    Schema_Literal("OPERATION_IN_PROGRESS"),
  ]).annotate({ identifier: "ServiceStatus" }),
);

export type ServiceStatus = typeof ServiceStatus.Type;

export const VpcConnectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "VpcConnectorStatus" },
  ),
);

export type VpcConnectorStatus = typeof VpcConnectorStatus.Type;

export const VpcIngressConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PENDING_CREATION"),
    Schema_Literal("PENDING_UPDATE"),
    Schema_Literal("PENDING_DELETION"),
    Schema_Literal("FAILED_CREATION"),
    Schema_Literal("FAILED_UPDATE"),
    Schema_Literal("FAILED_DELETION"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "VpcIngressConnectionStatus" }),
);

export type VpcIngressConnectionStatus = typeof VpcIngressConnectionStatus.Type;

export const CustomerAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_13.annotate({ identifier: "CustomerAccountId" }),
  ),
);

export type CustomerAccountId = typeof CustomerAccountId.Type;

export const OperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_DEPLOYMENT"),
    Schema_Literal("CREATE_SERVICE"),
    Schema_Literal("PAUSE_SERVICE"),
    Schema_Literal("RESUME_SERVICE"),
    Schema_Literal("DELETE_SERVICE"),
    Schema_Literal("UPDATE_SERVICE"),
  ]).annotate({ identifier: "OperationType" }),
);

export type OperationType = typeof OperationType.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("ROLLBACK_IN_PROGRESS"),
    Schema_Literal("ROLLBACK_FAILED"),
    Schema_Literal("ROLLBACK_SUCCEEDED"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const CertificateValidationRecordStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING_VALIDATION"),
      Schema_Literal("SUCCESS"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "CertificateValidationRecordStatus" }),
  );

export type CertificateValidationRecordStatus =
  typeof CertificateValidationRecordStatus.Type;

export const SourceDirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096),
    schemaPattern_14.annotate({ identifier: "SourceDirectory" }),
  ),
);

export type SourceDirectory = typeof SourceDirectory.Type;

export const ImageIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_15.annotate({ identifier: "ImageIdentifier" }),
  ),
);

export type ImageIdentifier = typeof ImageIdentifier.Type;

export const ImageRepositoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ECR"), Schema_Literal("ECR_PUBLIC")]).annotate({
    identifier: "ImageRepositoryType",
  }),
);

export type ImageRepositoryType = typeof ImageRepositoryType.Type;

export const EgressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("DEFAULT"), Schema_Literal("VPC")]).annotate({
    identifier: "EgressType",
  }),
);

export type EgressType = typeof EgressType.Type;

export const SourceCodeVersionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("BRANCH").annotate({ identifier: "SourceCodeVersionType" }),
);

export type SourceCodeVersionType = typeof SourceCodeVersionType.Type;

export const ConfigurationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("REPOSITORY"), Schema_Literal("API")]).annotate({
    identifier: "ConfigurationSource",
  }),
);

export type ConfigurationSource = typeof ConfigurationSource.Type;

export const StartCommand = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_16.annotate({ identifier: "StartCommand" }),
  ),
);

export type StartCommand = typeof StartCommand.Type;

export const Runtime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PYTHON_3"),
    Schema_Literal("NODEJS_12"),
    Schema_Literal("NODEJS_14"),
    Schema_Literal("CORRETTO_8"),
    Schema_Literal("CORRETTO_11"),
    Schema_Literal("NODEJS_16"),
    Schema_Literal("GO_1"),
    Schema_Literal("DOTNET_6"),
    Schema_Literal("PHP_81"),
    Schema_Literal("RUBY_31"),
    Schema_Literal("PYTHON_311"),
    Schema_Literal("NODEJS_18"),
    Schema_Literal("NODEJS_22"),
  ]).annotate({ identifier: "Runtime" }),
);

export type Runtime = typeof Runtime.Type;

export const BuildCommand = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    schemaPattern_16.annotate({ identifier: "BuildCommand" }),
  ),
);

export type BuildCommand = typeof BuildCommand.Type;

export const RuntimeEnvironmentVariablesValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(51200),
      schemaPattern_3.annotate({
        identifier: "RuntimeEnvironmentVariablesValue",
      }),
    ),
  );

export type RuntimeEnvironmentVariablesValue =
  typeof RuntimeEnvironmentVariablesValue.Type;

export const RuntimeEnvironmentSecretsValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048).annotate({
        identifier: "RuntimeEnvironmentSecretsValue",
      }),
    ),
);

export type RuntimeEnvironmentSecretsValue =
  typeof RuntimeEnvironmentSecretsValue.Type;

export const DeleteAutoScalingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfigurationArn: AppRunnerResourceArn,
      DeleteAllRevisions: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type DeleteAutoScalingConfigurationRequest =
  typeof DeleteAutoScalingConfigurationRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: AppRunnerResourceArn,
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteObservabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityConfigurationArn: AppRunnerResourceArn,
    }),
  );

export type DeleteObservabilityConfigurationRequest =
  typeof DeleteObservabilityConfigurationRequest.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceArn: AppRunnerResourceArn,
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeleteVpcConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConnectorArn: AppRunnerResourceArn,
  }),
);

export type DeleteVpcConnectorRequest = typeof DeleteVpcConnectorRequest.Type;

export const DeleteVpcIngressConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcIngressConnectionArn: AppRunnerResourceArn,
    }),
  );

export type DeleteVpcIngressConnectionRequest =
  typeof DeleteVpcIngressConnectionRequest.Type;

export const DescribeAutoScalingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfigurationArn: AppRunnerResourceArn,
    }),
  );

export type DescribeAutoScalingConfigurationRequest =
  typeof DescribeAutoScalingConfigurationRequest.Type;

export const DescribeObservabilityConfigurationRequest =
  DeleteObservabilityConfigurationRequest;

export type DescribeObservabilityConfigurationRequest =
  typeof DescribeObservabilityConfigurationRequest.Type;

export const DescribeServiceRequest = DeleteServiceRequest;

export type DescribeServiceRequest = typeof DescribeServiceRequest.Type;

export const DescribeVpcConnectorRequest = DeleteVpcConnectorRequest;

export type DescribeVpcConnectorRequest =
  typeof DescribeVpcConnectorRequest.Type;

export const DescribeVpcIngressConnectionRequest =
  DeleteVpcIngressConnectionRequest;

export type DescribeVpcIngressConnectionRequest =
  typeof DescribeVpcIngressConnectionRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AppRunnerResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PauseServiceRequest = DeleteServiceRequest;

export type PauseServiceRequest = typeof PauseServiceRequest.Type;

export const ResumeServiceRequest = DeleteServiceRequest;

export type ResumeServiceRequest = typeof ResumeServiceRequest.Type;

export const StartDeploymentRequest = DeleteServiceRequest;

export type StartDeploymentRequest = typeof StartDeploymentRequest.Type;

export const UpdateDefaultAutoScalingConfigurationRequest =
  DescribeAutoScalingConfigurationRequest;

export type UpdateDefaultAutoScalingConfigurationRequest =
  typeof UpdateDefaultAutoScalingConfigurationRequest.Type;

export const ServiceObservabilityConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityEnabled: Schema_Boolean.annotate({ default: false }),
      ObservabilityConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
    }).annotate({ identifier: "ServiceObservabilityConfiguration" }),
  );

export type ServiceObservabilityConfiguration =
  typeof ServiceObservabilityConfiguration.Type;

export const VpcIngressConnectionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VpcIngressConnectionArn: Schema_optionalKey(AppRunnerResourceArn),
      ServiceArn: Schema_optionalKey(AppRunnerResourceArn),
    }).annotate({ identifier: "VpcIngressConnectionSummary" }),
);

export type VpcIngressConnectionSummary =
  typeof VpcIngressConnectionSummary.Type;

export const AssociateCustomDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceArn: AppRunnerResourceArn,
      DomainName: DomainName,
      EnableWWWSubdomain: Schema_optionalKey(Schema_Boolean),
    }),
);

export type AssociateCustomDomainRequest =
  typeof AssociateCustomDomainRequest.Type;

export const DisassociateCustomDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceArn: AppRunnerResourceArn,
      DomainName: DomainName,
    }),
);

export type DisassociateCustomDomainRequest =
  typeof DisassociateCustomDomainRequest.Type;

export const DescribeCustomDomainsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceArn: AppRunnerResourceArn,
      NextToken: Schema_optionalKey(String1),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    }),
);

export type DescribeCustomDomainsRequest =
  typeof DescribeCustomDomainsRequest.Type;

export const ListOperationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceArn: AppRunnerResourceArn,
    NextToken: Schema_optionalKey(String1),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListOperationsRequest = typeof ListOperationsRequest.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(String1),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }),
);

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const VpcDNSTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcIngressConnectionArn: Schema_optionalKey(AppRunnerResourceArn),
    VpcId: Schema_optionalKey(String1),
    DomainName: Schema_optionalKey(DomainName),
  }).annotate({ identifier: "VpcDNSTarget" }),
);

export type VpcDNSTarget = typeof VpcDNSTarget.Type;

export const IngressVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: Schema_optionalKey(String1),
    VpcEndpointId: Schema_optionalKey(String1),
  }).annotate({ identifier: "IngressVpcConfiguration" }),
);

export type IngressVpcConfiguration = typeof IngressVpcConfiguration.Type;

export const ListVpcIngressConnectionsFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceArn: Schema_optionalKey(AppRunnerResourceArn),
      VpcEndpointId: Schema_optionalKey(String1),
    }).annotate({ identifier: "ListVpcIngressConnectionsFilter" }),
);

export type ListVpcIngressConnectionsFilter =
  typeof ListVpcIngressConnectionsFilter.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(ErrorMessage),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const InvalidStateException = InvalidRequestException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const InternalServiceErrorException = InvalidRequestException;

export type InternalServiceErrorException =
  typeof InternalServiceErrorException.Type;

export const ServiceQuotaExceededException = InvalidRequestException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceNotFoundException = InvalidRequestException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ObservabilityConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
      ObservabilityConfigurationName: Schema_optionalKey(
        ObservabilityConfigurationName,
      ),
      ObservabilityConfigurationRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "ObservabilityConfigurationSummary" }),
  );

export type ObservabilityConfigurationSummary =
  typeof ObservabilityConfigurationSummary.Type;

export const StartDeploymentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationId: UUID,
  }),
);

export type StartDeploymentResponse = typeof StartDeploymentResponse.Type;

export const ListAutoScalingConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfigurationName: Schema_optionalKey(
        AutoScalingConfigurationName,
      ),
      LatestOnly: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutoScalingConfigurationsRequest =
  typeof ListAutoScalingConfigurationsRequest.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(ConnectionName),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListObservabilityConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityConfigurationName: Schema_optionalKey(
        ObservabilityConfigurationName,
      ),
      LatestOnly: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListObservabilityConfigurationsRequest =
  typeof ListObservabilityConfigurationsRequest.Type;

export const ListServicesForAutoScalingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfigurationArn: AppRunnerResourceArn,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListServicesForAutoScalingConfigurationRequest =
  typeof ListServicesForAutoScalingConfigurationRequest.Type;

export const ListServicesForAutoScalingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceArnList: Schema_Array(AppRunnerResourceArn),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListServicesForAutoScalingConfigurationResponse =
  typeof ListServicesForAutoScalingConfigurationResponse.Type;

export const ListVpcConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListVpcConnectorsRequest = typeof ListVpcConnectorsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AppRunnerResourceArn,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(TagKey),
    Value: Schema_optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const AutoScalingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoScalingConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
    AutoScalingConfigurationName: Schema_optionalKey(
      AutoScalingConfigurationName,
    ),
    AutoScalingConfigurationRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Latest: Schema_optionalKey(Schema_Boolean),
    Status: Schema_optionalKey(AutoScalingConfigurationStatus),
    MaxConcurrency: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MinSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    HasAssociatedService: Schema_optionalKey(Schema_Boolean),
    IsDefault: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "AutoScalingConfiguration" }),
);

export type AutoScalingConfiguration = typeof AutoScalingConfiguration.Type;

export const AutoScalingConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AutoScalingConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
      AutoScalingConfigurationName: Schema_optionalKey(
        AutoScalingConfigurationName,
      ),
      AutoScalingConfigurationRevision: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
      Status: Schema_optionalKey(AutoScalingConfigurationStatus),
      CreatedAt: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      HasAssociatedService: Schema_optionalKey(Schema_Boolean),
      IsDefault: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "AutoScalingConfigurationSummary" }),
);

export type AutoScalingConfigurationSummary =
  typeof AutoScalingConfigurationSummary.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(ConnectionName),
    ConnectionArn: Schema_optionalKey(AppRunnerResourceArn),
    ProviderType: Schema_optionalKey(ProviderType),
    Status: Schema_optionalKey(ConnectionStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const ConnectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: Schema_optionalKey(ConnectionName),
    ConnectionArn: Schema_optionalKey(AppRunnerResourceArn),
    ProviderType: Schema_optionalKey(ProviderType),
    Status: Schema_optionalKey(ConnectionStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConnectionSummary" }),
);

export type ConnectionSummary = typeof ConnectionSummary.Type;

export const TraceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Vendor: TracingVendor,
  }).annotate({ identifier: "TraceConfiguration" }),
);

export type TraceConfiguration = typeof TraceConfiguration.Type;

export const InstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cpu: Schema_optionalKey(Cpu),
    Memory: Schema_optionalKey(Memory),
    InstanceRoleArn: Schema_optionalKey(RoleArn),
  }).annotate({ identifier: "InstanceConfiguration" }),
);

export type InstanceConfiguration = typeof InstanceConfiguration.Type;

export const AuthenticationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionArn: Schema_optionalKey(AppRunnerResourceArn),
      AccessRoleArn: Schema_optionalKey(RoleArn),
    }).annotate({ identifier: "AuthenticationConfiguration" }),
);

export type AuthenticationConfiguration =
  typeof AuthenticationConfiguration.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKey: KmsKeyArn,
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const HealthCheckConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: Schema_optionalKey(HealthCheckProtocol),
    Path: Schema_optionalKey(HealthCheckPath),
    Interval: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    Timeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    HealthyThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
    UnhealthyThreshold: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
    ),
  }).annotate({ identifier: "HealthCheckConfiguration" }),
);

export type HealthCheckConfiguration = typeof HealthCheckConfiguration.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: Schema_optionalKey(ServiceName),
    ServiceId: Schema_optionalKey(ServiceId),
    ServiceArn: Schema_optionalKey(AppRunnerResourceArn),
    ServiceUrl: Schema_optionalKey(String1),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: Schema_optionalKey(ServiceStatus),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const VpcConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConnectorName: Schema_optionalKey(VpcConnectorName),
    VpcConnectorArn: Schema_optionalKey(AppRunnerResourceArn),
    VpcConnectorRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Subnets: Schema_optionalKey(Schema_Array(String1)),
    SecurityGroups: Schema_optionalKey(Schema_Array(String1)),
    Status: Schema_optionalKey(VpcConnectorStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VpcConnector" }),
);

export type VpcConnector = typeof VpcConnector.Type;

export const OperationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(UUID),
    Type: Schema_optionalKey(OperationType),
    Status: Schema_optionalKey(OperationStatus),
    TargetArn: Schema_optionalKey(AppRunnerResourceArn),
    StartedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    UpdatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "OperationSummary" }),
);

export type OperationSummary = typeof OperationSummary.Type;

export const CertificateValidationRecord = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(String1),
      Type: Schema_optionalKey(String1),
      Value: Schema_optionalKey(String1),
      Status: Schema_optionalKey(CertificateValidationRecordStatus),
    }).annotate({ identifier: "CertificateValidationRecord" }),
);

export type CertificateValidationRecord =
  typeof CertificateValidationRecord.Type;

export const EgressConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EgressType: Schema_optionalKey(EgressType),
    VpcConnectorArn: Schema_optionalKey(AppRunnerResourceArn),
  }).annotate({ identifier: "EgressConfiguration" }),
);

export type EgressConfiguration = typeof EgressConfiguration.Type;

export const SourceCodeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: SourceCodeVersionType,
    Value: String1,
  }).annotate({ identifier: "SourceCodeVersion" }),
);

export type SourceCodeVersion = typeof SourceCodeVersion.Type;

export const RuntimeEnvironmentVariables = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, RuntimeEnvironmentVariablesValue).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_makeFilterGroup([
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(51200),
            schemaPattern_3,
          ]).annotate({ format: "password" }),
        ),
      ).annotate({
        identifier: "RuntimeEnvironmentVariables",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type RuntimeEnvironmentVariables =
  typeof RuntimeEnvironmentVariables.Type;

export const RuntimeEnvironmentSecrets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RuntimeEnvironmentSecretsValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_makeFilterGroup([
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ]).annotate({ format: "password" }),
      ),
    ).annotate({
      identifier: "RuntimeEnvironmentSecrets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RuntimeEnvironmentSecrets = typeof RuntimeEnvironmentSecrets.Type;

export const ListVpcIngressConnectionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcIngressConnectionSummaryList: Schema_Array(
        VpcIngressConnectionSummary,
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListVpcIngressConnectionsResponse =
  typeof ListVpcIngressConnectionsResponse.Type;

export const UpdateVpcIngressConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcIngressConnectionArn: AppRunnerResourceArn,
      IngressVpcConfiguration: IngressVpcConfiguration,
    }),
  );

export type UpdateVpcIngressConnectionRequest =
  typeof UpdateVpcIngressConnectionRequest.Type;

export const VpcIngressConnection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcIngressConnectionArn: Schema_optionalKey(AppRunnerResourceArn),
    VpcIngressConnectionName: Schema_optionalKey(VpcIngressConnectionName),
    ServiceArn: Schema_optionalKey(AppRunnerResourceArn),
    Status: Schema_optionalKey(VpcIngressConnectionStatus),
    AccountId: Schema_optionalKey(CustomerAccountId),
    DomainName: Schema_optionalKey(DomainName),
    IngressVpcConfiguration: Schema_optionalKey(IngressVpcConfiguration),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "VpcIngressConnection" }),
);

export type VpcIngressConnection = typeof VpcIngressConnection.Type;

export const ListVpcIngressConnectionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(ListVpcIngressConnectionsFilter),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListVpcIngressConnectionsRequest =
  typeof ListVpcIngressConnectionsRequest.Type;

export const ListObservabilityConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityConfigurationSummaryList: Schema_Array(
        ObservabilityConfigurationSummary,
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListObservabilityConfigurationsResponse =
  typeof ListObservabilityConfigurationsResponse.Type;

export const CreateAutoScalingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfigurationName: AutoScalingConfigurationName,
      MaxConcurrency: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
      MinSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
      MaxSize: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateAutoScalingConfigurationRequest =
  typeof CreateAutoScalingConfigurationRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionName: ConnectionName,
    ProviderType: ProviderType,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const CreateVpcConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConnectorName: VpcConnectorName,
    Subnets: Schema_Array(String1),
    SecurityGroups: Schema_optionalKey(Schema_Array(String1)),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateVpcConnectorRequest = typeof CreateVpcConnectorRequest.Type;

export const CreateVpcIngressConnectionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ServiceArn: AppRunnerResourceArn,
      VpcIngressConnectionName: VpcIngressConnectionName,
      IngressVpcConfiguration: IngressVpcConfiguration,
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateVpcIngressConnectionRequest =
  typeof CreateVpcIngressConnectionRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: AppRunnerResourceArn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAutoScalingConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfiguration: AutoScalingConfiguration,
    }),
  );

export type CreateAutoScalingConfigurationResponse =
  typeof CreateAutoScalingConfigurationResponse.Type;

export const DeleteAutoScalingConfigurationResponse =
  CreateAutoScalingConfigurationResponse;

export type DeleteAutoScalingConfigurationResponse =
  typeof DeleteAutoScalingConfigurationResponse.Type;

export const DescribeAutoScalingConfigurationResponse =
  CreateAutoScalingConfigurationResponse;

export type DescribeAutoScalingConfigurationResponse =
  typeof DescribeAutoScalingConfigurationResponse.Type;

export const UpdateDefaultAutoScalingConfigurationResponse =
  CreateAutoScalingConfigurationResponse;

export type UpdateDefaultAutoScalingConfigurationResponse =
  typeof UpdateDefaultAutoScalingConfigurationResponse.Type;

export const ListAutoScalingConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AutoScalingConfigurationSummaryList: Schema_Array(
        AutoScalingConfigurationSummary,
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListAutoScalingConfigurationsResponse =
  typeof ListAutoScalingConfigurationsResponse.Type;

export const CreateConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connection: Connection,
  }),
);

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const DeleteConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connection: Schema_optionalKey(Connection),
  }),
);

export type DeleteConnectionResponse = typeof DeleteConnectionResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionSummaryList: Schema_Array(ConnectionSummary),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;

export const CreateObservabilityConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityConfigurationName: ObservabilityConfigurationName,
      TraceConfiguration: Schema_optionalKey(TraceConfiguration),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateObservabilityConfigurationRequest =
  typeof CreateObservabilityConfigurationRequest.Type;

export const ObservabilityConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ObservabilityConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
    ObservabilityConfigurationName: Schema_optionalKey(
      ObservabilityConfigurationName,
    ),
    TraceConfiguration: Schema_optionalKey(TraceConfiguration),
    ObservabilityConfigurationRevision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Latest: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    Status: Schema_optionalKey(ObservabilityConfigurationStatus),
    CreatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DeletedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ObservabilityConfiguration" }),
);

export type ObservabilityConfiguration = typeof ObservabilityConfiguration.Type;

export const ListServicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceSummaryList: Schema_Array(ServiceSummary),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListServicesResponse = typeof ListServicesResponse.Type;

export const CreateVpcConnectorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConnector: VpcConnector,
  }),
);

export type CreateVpcConnectorResponse = typeof CreateVpcConnectorResponse.Type;

export const DeleteVpcConnectorResponse = CreateVpcConnectorResponse;

export type DeleteVpcConnectorResponse = typeof DeleteVpcConnectorResponse.Type;

export const DescribeVpcConnectorResponse = CreateVpcConnectorResponse;

export type DescribeVpcConnectorResponse =
  typeof DescribeVpcConnectorResponse.Type;

export const ListVpcConnectorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcConnectors: Schema_Array(VpcConnector),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListVpcConnectorsResponse = typeof ListVpcConnectorsResponse.Type;

export const ListOperationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationSummaryList: Schema_optionalKey(Schema_Array(OperationSummary)),
    NextToken: Schema_optionalKey(String1),
  }),
);

export type ListOperationsResponse = typeof ListOperationsResponse.Type;

export const CustomDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: DomainName,
    EnableWWWSubdomain: Schema_Boolean,
    CertificateValidationRecords: Schema_optionalKey(
      Schema_Array(CertificateValidationRecord),
    ),
    Status: CustomDomainAssociationStatus,
  }).annotate({ identifier: "CustomDomain" }),
);

export type CustomDomain = typeof CustomDomain.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EgressConfiguration: Schema_optionalKey(EgressConfiguration),
    IngressConfiguration: Schema_optionalKey(IngressConfiguration),
    IpAddressType: Schema_optionalKey(IpAddressType),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const ImageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuntimeEnvironmentVariables: Schema_optionalKey(
      RuntimeEnvironmentVariables,
    ),
    StartCommand: Schema_optionalKey(StartCommand),
    Port: Schema_optionalKey(String1),
    RuntimeEnvironmentSecrets: Schema_optionalKey(RuntimeEnvironmentSecrets),
  }).annotate({ identifier: "ImageConfiguration" }),
);

export type ImageConfiguration = typeof ImageConfiguration.Type;

export const CodeConfigurationValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Runtime: Runtime,
    BuildCommand: Schema_optionalKey(BuildCommand),
    StartCommand: Schema_optionalKey(StartCommand),
    Port: Schema_optionalKey(String1),
    RuntimeEnvironmentVariables: Schema_optionalKey(
      RuntimeEnvironmentVariables,
    ),
    RuntimeEnvironmentSecrets: Schema_optionalKey(RuntimeEnvironmentSecrets),
  }).annotate({ identifier: "CodeConfigurationValues" }),
);

export type CodeConfigurationValues = typeof CodeConfigurationValues.Type;

export const CreateVpcIngressConnectionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcIngressConnection: VpcIngressConnection,
    }),
  );

export type CreateVpcIngressConnectionResponse =
  typeof CreateVpcIngressConnectionResponse.Type;

export const DeleteVpcIngressConnectionResponse =
  CreateVpcIngressConnectionResponse;

export type DeleteVpcIngressConnectionResponse =
  typeof DeleteVpcIngressConnectionResponse.Type;

export const DescribeVpcIngressConnectionResponse =
  CreateVpcIngressConnectionResponse;

export type DescribeVpcIngressConnectionResponse =
  typeof DescribeVpcIngressConnectionResponse.Type;

export const UpdateVpcIngressConnectionResponse =
  CreateVpcIngressConnectionResponse;

export type UpdateVpcIngressConnectionResponse =
  typeof UpdateVpcIngressConnectionResponse.Type;

export const CreateObservabilityConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ObservabilityConfiguration: ObservabilityConfiguration,
    }),
  );

export type CreateObservabilityConfigurationResponse =
  typeof CreateObservabilityConfigurationResponse.Type;

export const DeleteObservabilityConfigurationResponse =
  CreateObservabilityConfigurationResponse;

export type DeleteObservabilityConfigurationResponse =
  typeof DeleteObservabilityConfigurationResponse.Type;

export const DescribeObservabilityConfigurationResponse =
  CreateObservabilityConfigurationResponse;

export type DescribeObservabilityConfigurationResponse =
  typeof DescribeObservabilityConfigurationResponse.Type;

export const AssociateCustomDomainResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DNSTarget: String1,
      ServiceArn: AppRunnerResourceArn,
      CustomDomain: CustomDomain,
      VpcDNSTargets: Schema_Array(VpcDNSTarget),
    }),
);

export type AssociateCustomDomainResponse =
  typeof AssociateCustomDomainResponse.Type;

export const DescribeCustomDomainsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DNSTarget: String1,
      ServiceArn: AppRunnerResourceArn,
      CustomDomains: Schema_Array(CustomDomain),
      VpcDNSTargets: Schema_Array(VpcDNSTarget),
      NextToken: Schema_optionalKey(String1),
    }),
);

export type DescribeCustomDomainsResponse =
  typeof DescribeCustomDomainsResponse.Type;

export const DisassociateCustomDomainResponse = AssociateCustomDomainResponse;

export type DisassociateCustomDomainResponse =
  typeof DisassociateCustomDomainResponse.Type;

export const ImageRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ImageIdentifier: ImageIdentifier,
    ImageConfiguration: Schema_optionalKey(ImageConfiguration),
    ImageRepositoryType: ImageRepositoryType,
  }).annotate({ identifier: "ImageRepository" }),
);

export type ImageRepository = typeof ImageRepository.Type;

export const CodeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfigurationSource: ConfigurationSource,
    CodeConfigurationValues: Schema_optionalKey(CodeConfigurationValues),
  }).annotate({ identifier: "CodeConfiguration" }),
);

export type CodeConfiguration = typeof CodeConfiguration.Type;

export const CodeRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryUrl: String1,
    SourceCodeVersion: SourceCodeVersion,
    CodeConfiguration: Schema_optionalKey(CodeConfiguration),
    SourceDirectory: Schema_optionalKey(SourceDirectory),
  }).annotate({ identifier: "CodeRepository" }),
);

export type CodeRepository = typeof CodeRepository.Type;

export const SourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeRepository: Schema_optionalKey(CodeRepository),
    ImageRepository: Schema_optionalKey(ImageRepository),
    AutoDeploymentsEnabled: Schema_optionalKey(Schema_Boolean),
    AuthenticationConfiguration: Schema_optionalKey(
      AuthenticationConfiguration,
    ),
  }).annotate({ identifier: "SourceConfiguration" }),
);

export type SourceConfiguration = typeof SourceConfiguration.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: ServiceName,
    SourceConfiguration: SourceConfiguration,
    InstanceConfiguration: Schema_optionalKey(InstanceConfiguration),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    HealthCheckConfiguration: Schema_optionalKey(HealthCheckConfiguration),
    AutoScalingConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    ObservabilityConfiguration: Schema_optionalKey(
      ServiceObservabilityConfiguration,
    ),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceArn: AppRunnerResourceArn,
    SourceConfiguration: Schema_optionalKey(SourceConfiguration),
    InstanceConfiguration: Schema_optionalKey(InstanceConfiguration),
    AutoScalingConfigurationArn: Schema_optionalKey(AppRunnerResourceArn),
    HealthCheckConfiguration: Schema_optionalKey(HealthCheckConfiguration),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    ObservabilityConfiguration: Schema_optionalKey(
      ServiceObservabilityConfiguration,
    ),
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceName: ServiceName,
    ServiceId: ServiceId,
    ServiceArn: AppRunnerResourceArn,
    ServiceUrl: Schema_optionalKey(String1),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DeletedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Status: ServiceStatus,
    SourceConfiguration: SourceConfiguration,
    InstanceConfiguration: InstanceConfiguration,
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    HealthCheckConfiguration: Schema_optionalKey(HealthCheckConfiguration),
    AutoScalingConfigurationSummary: AutoScalingConfigurationSummary,
    NetworkConfiguration: NetworkConfiguration,
    ObservabilityConfiguration: Schema_optionalKey(
      ServiceObservabilityConfiguration,
    ),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const CreateServiceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Service,
    OperationId: UUID,
  }),
);

export type CreateServiceResponse = typeof CreateServiceResponse.Type;

export const DeleteServiceResponse = CreateServiceResponse;

export type DeleteServiceResponse = typeof DeleteServiceResponse.Type;

export const DescribeServiceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Service,
  }),
);

export type DescribeServiceResponse = typeof DescribeServiceResponse.Type;

export const PauseServiceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Service,
    OperationId: Schema_optionalKey(UUID),
  }),
);

export type PauseServiceResponse = typeof PauseServiceResponse.Type;

export const ResumeServiceResponse = PauseServiceResponse;

export type ResumeServiceResponse = typeof ResumeServiceResponse.Type;

export const UpdateServiceResponse = CreateServiceResponse;

export type UpdateServiceResponse = typeof UpdateServiceResponse.Type;
