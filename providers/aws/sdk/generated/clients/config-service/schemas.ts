// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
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
  isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:config-aggregator\\/config-aggregator-[a-z\\d]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z\\\\*\\\\.\\\\\\/\\\\?-]*$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z][a-z0-9\\-]*@[a-z][a-z0-9\\-]*[a-z0-9]\\.iam\\.gserviceaccount\\.com$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^guard-2\\.x\\.x$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^projects\\/[0-9]+\\/locations\\/global\\/workloadIdentityPools\\/[^/]+\\/providers\\/[^/]+$",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(Schema_String),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const NoSuchConfigurationRecorderException = ConflictException;

export type NoSuchConfigurationRecorderException =
  typeof NoSuchConfigurationRecorderException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const NoSuchConfigurationAggregatorException = ConflictException;

export type NoSuchConfigurationAggregatorException =
  typeof NoSuchConfigurationAggregatorException.Type;

export const NoAvailableConfigurationRecorderException = ConflictException;

export type NoAvailableConfigurationRecorderException =
  typeof NoAvailableConfigurationRecorderException.Type;

export const InvalidParameterValueException = ConflictException;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const NoSuchConfigRuleException = ConflictException;

export type NoSuchConfigRuleException = typeof NoSuchConfigRuleException.Type;

export const ResourceInUseException = ConflictException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const UnmodifiableEntityException = ConflictException;

export type UnmodifiableEntityException =
  typeof UnmodifiableEntityException.Type;

export const NoSuchConformancePackException = ConflictException;

export type NoSuchConformancePackException =
  typeof NoSuchConformancePackException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const LastDeliveryChannelDeleteFailedException = ConflictException;

export type LastDeliveryChannelDeleteFailedException =
  typeof LastDeliveryChannelDeleteFailedException.Type;

export const NoSuchDeliveryChannelException = ConflictException;

export type NoSuchDeliveryChannelException =
  typeof NoSuchDeliveryChannelException.Type;

export const NoSuchOrganizationConfigRuleException = ConflictException;

export type NoSuchOrganizationConfigRuleException =
  typeof NoSuchOrganizationConfigRuleException.Type;

export const OrganizationAccessDeniedException = ConflictException;

export type OrganizationAccessDeniedException =
  typeof OrganizationAccessDeniedException.Type;

export const NoSuchOrganizationConformancePackException = ConflictException;

export type NoSuchOrganizationConformancePackException =
  typeof NoSuchOrganizationConformancePackException.Type;

export const InsufficientPermissionsException = ConflictException;

export type InsufficientPermissionsException =
  typeof InsufficientPermissionsException.Type;

export const NoSuchRemediationConfigurationException = ConflictException;

export type NoSuchRemediationConfigurationException =
  typeof NoSuchRemediationConfigurationException.Type;

export const RemediationInProgressException = ConflictException;

export type RemediationInProgressException =
  typeof RemediationInProgressException.Type;

export const NoSuchRemediationExceptionException = ConflictException;

export type NoSuchRemediationExceptionException =
  typeof NoSuchRemediationExceptionException.Type;

export const NoRunningConfigurationRecorderException = ConflictException;

export type NoRunningConfigurationRecorderException =
  typeof NoRunningConfigurationRecorderException.Type;

export const NoSuchRetentionConfigurationException = ConflictException;

export type NoSuchRetentionConfigurationException =
  typeof NoSuchRetentionConfigurationException.Type;

export const DeliverConfigSnapshotResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      configSnapshotId: optionalKey(Schema_String),
    }),
);

export type DeliverConfigSnapshotResponse =
  typeof DeliverConfigSnapshotResponse.Type;

export const InvalidLimitException = ConflictException;

export type InvalidLimitException = typeof InvalidLimitException.Type;

export const InvalidNextTokenException = ConflictException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const DescribeAggregationAuthorizationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAggregationAuthorizationsRequest =
  typeof DescribeAggregationAuthorizationsRequest.Type;

export const NoSuchConfigRuleInConformancePackException = ConflictException;

export type NoSuchConfigRuleInConformancePackException =
  typeof NoSuchConfigRuleInConformancePackException.Type;

export const DescribePendingAggregationRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribePendingAggregationRequestsRequest =
  typeof DescribePendingAggregationRequestsRequest.Type;

export const OversizedConfigurationItemException = ConflictException;

export type OversizedConfigurationItemException =
  typeof OversizedConfigurationItemException.Type;

export const ResourceNotDiscoveredException = ConflictException;

export type ResourceNotDiscoveredException =
  typeof ResourceNotDiscoveredException.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const InvalidTimeRangeException = ConflictException;

export type InvalidTimeRangeException = typeof InvalidTimeRangeException.Type;

export const ListStoredQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListStoredQueriesRequest = typeof ListStoredQueriesRequest.Type;

export const MaxNumberOfConfigRulesExceededException = ConflictException;

export type MaxNumberOfConfigRulesExceededException =
  typeof MaxNumberOfConfigRulesExceededException.Type;

export const InvalidRoleException = ConflictException;

export type InvalidRoleException = typeof InvalidRoleException.Type;

export const LimitExceededException = ConflictException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const NoAvailableOrganizationException = ConflictException;

export type NoAvailableOrganizationException =
  typeof NoAvailableOrganizationException.Type;

export const OrganizationAllFeaturesNotEnabledException = ConflictException;

export type OrganizationAllFeaturesNotEnabledException =
  typeof OrganizationAllFeaturesNotEnabledException.Type;

export const InvalidConfigurationRecorderNameException = ConflictException;

export type InvalidConfigurationRecorderNameException =
  typeof InvalidConfigurationRecorderNameException.Type;

export const InvalidRecordingGroupException = ConflictException;

export type InvalidRecordingGroupException =
  typeof InvalidRecordingGroupException.Type;

export const MaxNumberOfConfigurationRecordersExceededException =
  ConflictException;

export type MaxNumberOfConfigurationRecordersExceededException =
  typeof MaxNumberOfConfigurationRecordersExceededException.Type;

export const ConformancePackTemplateValidationException = ConflictException;

export type ConformancePackTemplateValidationException =
  typeof ConformancePackTemplateValidationException.Type;

export const MaxNumberOfConformancePacksExceededException = ConflictException;

export type MaxNumberOfConformancePacksExceededException =
  typeof MaxNumberOfConformancePacksExceededException.Type;

export const MaxNumberOfConnectorsExceededException = ConflictException;

export type MaxNumberOfConnectorsExceededException =
  typeof MaxNumberOfConnectorsExceededException.Type;

export const InsufficientDeliveryPolicyException = ConflictException;

export type InsufficientDeliveryPolicyException =
  typeof InsufficientDeliveryPolicyException.Type;

export const InvalidDeliveryChannelNameException = ConflictException;

export type InvalidDeliveryChannelNameException =
  typeof InvalidDeliveryChannelNameException.Type;

export const InvalidS3KeyPrefixException = ConflictException;

export type InvalidS3KeyPrefixException =
  typeof InvalidS3KeyPrefixException.Type;

export const InvalidS3KmsKeyArnException = ConflictException;

export type InvalidS3KmsKeyArnException =
  typeof InvalidS3KmsKeyArnException.Type;

export const InvalidSNSTopicARNException = ConflictException;

export type InvalidSNSTopicARNException =
  typeof InvalidSNSTopicARNException.Type;

export const MaxNumberOfDeliveryChannelsExceededException = ConflictException;

export type MaxNumberOfDeliveryChannelsExceededException =
  typeof MaxNumberOfDeliveryChannelsExceededException.Type;

export const NoSuchBucketException = ConflictException;

export type NoSuchBucketException = typeof NoSuchBucketException.Type;

export const InvalidResultTokenException = ConflictException;

export type InvalidResultTokenException =
  typeof InvalidResultTokenException.Type;

export const MaxNumberOfOrganizationConfigRulesExceededException =
  ConflictException;

export type MaxNumberOfOrganizationConfigRulesExceededException =
  typeof MaxNumberOfOrganizationConfigRulesExceededException.Type;

export const MaxNumberOfOrganizationConformancePacksExceededException =
  ConflictException;

export type MaxNumberOfOrganizationConformancePacksExceededException =
  typeof MaxNumberOfOrganizationConformancePacksExceededException.Type;

export const OrganizationConformancePackTemplateValidationException =
  ConflictException;

export type OrganizationConformancePackTemplateValidationException =
  typeof OrganizationConformancePackTemplateValidationException.Type;

export const MaxActiveResourcesExceededException = ConflictException;

export type MaxActiveResourcesExceededException =
  typeof MaxActiveResourcesExceededException.Type;

export const PutRetentionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RetentionPeriodInDays: Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        isLessThanOrEqualTo(2557).annotate({
          expected: "a value less than or equal to 2557",
        }),
      ),
    }),
  );

export type PutRetentionConfigurationRequest =
  typeof PutRetentionConfigurationRequest.Type;

export const MaxNumberOfRetentionConfigurationsExceededException =
  ConflictException;

export type MaxNumberOfRetentionConfigurationsExceededException =
  typeof MaxNumberOfRetentionConfigurationsExceededException.Type;

export const ResourceConcurrentModificationException = ConflictException;

export type ResourceConcurrentModificationException =
  typeof ResourceConcurrentModificationException.Type;

export const TooManyTagsException = ConflictException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const InvalidExpressionException = ConflictException;

export type InvalidExpressionException = typeof InvalidExpressionException.Type;

export const NoAvailableDeliveryChannelException = ConflictException;

export type NoAvailableDeliveryChannelException =
  typeof NoAvailableDeliveryChannelException.Type;

export const IdempotentParameterMismatch = ConflictException;

export type IdempotentParameterMismatch =
  typeof IdempotentParameterMismatch.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS::EC2::CustomerGateway"),
    Literal("AWS::EC2::EIP"),
    Literal("AWS::EC2::Host"),
    Literal("AWS::EC2::Instance"),
    Literal("AWS::EC2::InternetGateway"),
    Literal("AWS::EC2::NetworkAcl"),
    Literal("AWS::EC2::NetworkInterface"),
    Literal("AWS::EC2::RouteTable"),
    Literal("AWS::EC2::SecurityGroup"),
    Literal("AWS::EC2::Subnet"),
    Literal("AWS::CloudTrail::Trail"),
    Literal("AWS::EC2::Volume"),
    Literal("AWS::EC2::VPC"),
    Literal("AWS::EC2::VPNConnection"),
    Literal("AWS::EC2::VPNGateway"),
    Literal("AWS::EC2::RegisteredHAInstance"),
    Literal("AWS::EC2::NatGateway"),
    Literal("AWS::EC2::EgressOnlyInternetGateway"),
    Literal("AWS::EC2::VPCEndpoint"),
    Literal("AWS::EC2::VPCEndpointService"),
    Literal("AWS::EC2::FlowLog"),
    Literal("AWS::EC2::VPCPeeringConnection"),
    Literal("AWS::Elasticsearch::Domain"),
    Literal("AWS::IAM::Group"),
    Literal("AWS::IAM::Policy"),
    Literal("AWS::IAM::Role"),
    Literal("AWS::IAM::User"),
    Literal("AWS::ElasticLoadBalancingV2::LoadBalancer"),
    Literal("AWS::ACM::Certificate"),
    Literal("AWS::RDS::DBInstance"),
    Literal("AWS::RDS::DBSubnetGroup"),
    Literal("AWS::RDS::DBSecurityGroup"),
    Literal("AWS::RDS::DBSnapshot"),
    Literal("AWS::RDS::DBCluster"),
    Literal("AWS::RDS::DBClusterSnapshot"),
    Literal("AWS::RDS::EventSubscription"),
    Literal("AWS::S3::Bucket"),
    Literal("AWS::S3::AccountPublicAccessBlock"),
    Literal("AWS::Redshift::Cluster"),
    Literal("AWS::Redshift::ClusterSnapshot"),
    Literal("AWS::Redshift::ClusterParameterGroup"),
    Literal("AWS::Redshift::ClusterSecurityGroup"),
    Literal("AWS::Redshift::ClusterSubnetGroup"),
    Literal("AWS::Redshift::EventSubscription"),
    Literal("AWS::SSM::ManagedInstanceInventory"),
    Literal("AWS::CloudWatch::Alarm"),
    Literal("AWS::CloudFormation::Stack"),
    Literal("AWS::ElasticLoadBalancing::LoadBalancer"),
    Literal("AWS::AutoScaling::AutoScalingGroup"),
    Literal("AWS::AutoScaling::LaunchConfiguration"),
    Literal("AWS::AutoScaling::ScalingPolicy"),
    Literal("AWS::AutoScaling::ScheduledAction"),
    Literal("AWS::DynamoDB::Table"),
    Literal("AWS::CodeBuild::Project"),
    Literal("AWS::WAF::RateBasedRule"),
    Literal("AWS::WAF::Rule"),
    Literal("AWS::WAF::RuleGroup"),
    Literal("AWS::WAF::WebACL"),
    Literal("AWS::WAFRegional::RateBasedRule"),
    Literal("AWS::WAFRegional::Rule"),
    Literal("AWS::WAFRegional::RuleGroup"),
    Literal("AWS::WAFRegional::WebACL"),
    Literal("AWS::CloudFront::Distribution"),
    Literal("AWS::CloudFront::StreamingDistribution"),
    Literal("AWS::Lambda::Function"),
    Literal("AWS::NetworkFirewall::Firewall"),
    Literal("AWS::NetworkFirewall::FirewallPolicy"),
    Literal("AWS::NetworkFirewall::RuleGroup"),
    Literal("AWS::ElasticBeanstalk::Application"),
    Literal("AWS::ElasticBeanstalk::ApplicationVersion"),
    Literal("AWS::ElasticBeanstalk::Environment"),
    Literal("AWS::WAFv2::WebACL"),
    Literal("AWS::WAFv2::RuleGroup"),
    Literal("AWS::WAFv2::IPSet"),
    Literal("AWS::WAFv2::RegexPatternSet"),
    Literal("AWS::WAFv2::ManagedRuleSet"),
    Literal("AWS::XRay::EncryptionConfig"),
    Literal("AWS::SSM::AssociationCompliance"),
    Literal("AWS::SSM::PatchCompliance"),
    Literal("AWS::Shield::Protection"),
    Literal("AWS::ShieldRegional::Protection"),
    Literal("AWS::Config::ConformancePackCompliance"),
    Literal("AWS::Config::ResourceCompliance"),
    Literal("AWS::ApiGateway::Stage"),
    Literal("AWS::ApiGateway::RestApi"),
    Literal("AWS::ApiGatewayV2::Stage"),
    Literal("AWS::ApiGatewayV2::Api"),
    Literal("AWS::CodePipeline::Pipeline"),
    Literal("AWS::ServiceCatalog::CloudFormationProvisionedProduct"),
    Literal("AWS::ServiceCatalog::CloudFormationProduct"),
    Literal("AWS::ServiceCatalog::Portfolio"),
    Literal("AWS::SQS::Queue"),
    Literal("AWS::KMS::Key"),
    Literal("AWS::QLDB::Ledger"),
    Literal("AWS::SecretsManager::Secret"),
    Literal("AWS::SNS::Topic"),
    Literal("AWS::SSM::FileData"),
    Literal("AWS::Backup::BackupPlan"),
    Literal("AWS::Backup::BackupSelection"),
    Literal("AWS::Backup::BackupVault"),
    Literal("AWS::Backup::RecoveryPoint"),
    Literal("AWS::ECR::Repository"),
    Literal("AWS::ECS::Cluster"),
    Literal("AWS::ECS::Service"),
    Literal("AWS::ECS::TaskDefinition"),
    Literal("AWS::EFS::AccessPoint"),
    Literal("AWS::EFS::FileSystem"),
    Literal("AWS::EKS::Cluster"),
    Literal("AWS::OpenSearch::Domain"),
    Literal("AWS::EC2::TransitGateway"),
    Literal("AWS::Kinesis::Stream"),
    Literal("AWS::Kinesis::StreamConsumer"),
    Literal("AWS::CodeDeploy::Application"),
    Literal("AWS::CodeDeploy::DeploymentConfig"),
    Literal("AWS::CodeDeploy::DeploymentGroup"),
    Literal("AWS::EC2::LaunchTemplate"),
    Literal("AWS::ECR::PublicRepository"),
    Literal("AWS::GuardDuty::Detector"),
    Literal("AWS::EMR::SecurityConfiguration"),
    Literal("AWS::SageMaker::CodeRepository"),
    Literal("AWS::Route53Resolver::ResolverEndpoint"),
    Literal("AWS::Route53Resolver::ResolverRule"),
    Literal("AWS::Route53Resolver::ResolverRuleAssociation"),
    Literal("AWS::DMS::ReplicationSubnetGroup"),
    Literal("AWS::DMS::EventSubscription"),
    Literal("AWS::MSK::Cluster"),
    Literal("AWS::StepFunctions::Activity"),
    Literal("AWS::WorkSpaces::Workspace"),
    Literal("AWS::WorkSpaces::ConnectionAlias"),
    Literal("AWS::SageMaker::Model"),
    Literal("AWS::ElasticLoadBalancingV2::Listener"),
    Literal("AWS::StepFunctions::StateMachine"),
    Literal("AWS::Batch::JobQueue"),
    Literal("AWS::Batch::ComputeEnvironment"),
    Literal("AWS::AccessAnalyzer::Analyzer"),
    Literal("AWS::Athena::WorkGroup"),
    Literal("AWS::Athena::DataCatalog"),
    Literal("AWS::Detective::Graph"),
    Literal("AWS::GlobalAccelerator::Accelerator"),
    Literal("AWS::GlobalAccelerator::EndpointGroup"),
    Literal("AWS::GlobalAccelerator::Listener"),
    Literal("AWS::EC2::TransitGatewayAttachment"),
    Literal("AWS::EC2::TransitGatewayRouteTable"),
    Literal("AWS::DMS::Certificate"),
    Literal("AWS::AppConfig::Application"),
    Literal("AWS::AppSync::GraphQLApi"),
    Literal("AWS::DataSync::LocationSMB"),
    Literal("AWS::DataSync::LocationFSxLustre"),
    Literal("AWS::DataSync::LocationS3"),
    Literal("AWS::DataSync::LocationEFS"),
    Literal("AWS::DataSync::Task"),
    Literal("AWS::DataSync::LocationNFS"),
    Literal("AWS::EC2::NetworkInsightsAccessScopeAnalysis"),
    Literal("AWS::EKS::FargateProfile"),
    Literal("AWS::Glue::Job"),
    Literal("AWS::GuardDuty::ThreatIntelSet"),
    Literal("AWS::GuardDuty::IPSet"),
    Literal("AWS::SageMaker::Workteam"),
    Literal("AWS::SageMaker::NotebookInstanceLifecycleConfig"),
    Literal("AWS::ServiceDiscovery::Service"),
    Literal("AWS::ServiceDiscovery::PublicDnsNamespace"),
    Literal("AWS::SES::ContactList"),
    Literal("AWS::SES::ConfigurationSet"),
    Literal("AWS::Route53::HostedZone"),
    Literal("AWS::IoTEvents::Input"),
    Literal("AWS::IoTEvents::DetectorModel"),
    Literal("AWS::IoTEvents::AlarmModel"),
    Literal("AWS::ServiceDiscovery::HttpNamespace"),
    Literal("AWS::Events::EventBus"),
    Literal("AWS::ImageBuilder::ContainerRecipe"),
    Literal("AWS::ImageBuilder::DistributionConfiguration"),
    Literal("AWS::ImageBuilder::InfrastructureConfiguration"),
    Literal("AWS::DataSync::LocationObjectStorage"),
    Literal("AWS::DataSync::LocationHDFS"),
    Literal("AWS::Glue::Classifier"),
    Literal("AWS::Route53RecoveryReadiness::Cell"),
    Literal("AWS::Route53RecoveryReadiness::ReadinessCheck"),
    Literal("AWS::ECR::RegistryPolicy"),
    Literal("AWS::Backup::ReportPlan"),
    Literal("AWS::Lightsail::Certificate"),
    Literal("AWS::RUM::AppMonitor"),
    Literal("AWS::Events::Endpoint"),
    Literal("AWS::SES::ReceiptRuleSet"),
    Literal("AWS::Events::Archive"),
    Literal("AWS::Events::ApiDestination"),
    Literal("AWS::Lightsail::Disk"),
    Literal("AWS::FIS::ExperimentTemplate"),
    Literal("AWS::DataSync::LocationFSxWindows"),
    Literal("AWS::SES::ReceiptFilter"),
    Literal("AWS::GuardDuty::Filter"),
    Literal("AWS::SES::Template"),
    Literal("AWS::AmazonMQ::Broker"),
    Literal("AWS::AppConfig::Environment"),
    Literal("AWS::AppConfig::ConfigurationProfile"),
    Literal("AWS::Cloud9::EnvironmentEC2"),
    Literal("AWS::EventSchemas::Registry"),
    Literal("AWS::EventSchemas::RegistryPolicy"),
    Literal("AWS::EventSchemas::Discoverer"),
    Literal("AWS::FraudDetector::Label"),
    Literal("AWS::FraudDetector::EntityType"),
    Literal("AWS::FraudDetector::Variable"),
    Literal("AWS::FraudDetector::Outcome"),
    Literal("AWS::IoT::Authorizer"),
    Literal("AWS::IoT::SecurityProfile"),
    Literal("AWS::IoT::RoleAlias"),
    Literal("AWS::IoT::Dimension"),
    Literal("AWS::IoTAnalytics::Datastore"),
    Literal("AWS::Lightsail::Bucket"),
    Literal("AWS::Lightsail::StaticIp"),
    Literal("AWS::MediaPackage::PackagingGroup"),
    Literal("AWS::Route53RecoveryReadiness::RecoveryGroup"),
    Literal("AWS::ResilienceHub::ResiliencyPolicy"),
    Literal("AWS::Transfer::Workflow"),
    Literal("AWS::EKS::IdentityProviderConfig"),
    Literal("AWS::EKS::Addon"),
    Literal("AWS::Glue::MLTransform"),
    Literal("AWS::IoT::Policy"),
    Literal("AWS::IoT::MitigationAction"),
    Literal("AWS::IoTTwinMaker::Workspace"),
    Literal("AWS::IoTTwinMaker::Entity"),
    Literal("AWS::IoTAnalytics::Dataset"),
    Literal("AWS::IoTAnalytics::Pipeline"),
    Literal("AWS::IoTAnalytics::Channel"),
    Literal("AWS::IoTSiteWise::Dashboard"),
    Literal("AWS::IoTSiteWise::Project"),
    Literal("AWS::IoTSiteWise::Portal"),
    Literal("AWS::IoTSiteWise::AssetModel"),
    Literal("AWS::IVS::Channel"),
    Literal("AWS::IVS::RecordingConfiguration"),
    Literal("AWS::IVS::PlaybackKeyPair"),
    Literal("AWS::KinesisAnalyticsV2::Application"),
    Literal("AWS::RDS::GlobalCluster"),
    Literal("AWS::S3::MultiRegionAccessPoint"),
    Literal("AWS::DeviceFarm::TestGridProject"),
    Literal("AWS::Budgets::BudgetsAction"),
    Literal("AWS::Lex::Bot"),
    Literal("AWS::CodeGuruReviewer::RepositoryAssociation"),
    Literal("AWS::IoT::CustomMetric"),
    Literal("AWS::Route53Resolver::FirewallDomainList"),
    Literal("AWS::RoboMaker::RobotApplicationVersion"),
    Literal("AWS::EC2::TrafficMirrorSession"),
    Literal("AWS::IoTSiteWise::Gateway"),
    Literal("AWS::Lex::BotAlias"),
    Literal("AWS::LookoutMetrics::Alert"),
    Literal("AWS::IoT::AccountAuditConfiguration"),
    Literal("AWS::EC2::TrafficMirrorTarget"),
    Literal("AWS::S3::StorageLens"),
    Literal("AWS::IoT::ScheduledAudit"),
    Literal("AWS::Events::Connection"),
    Literal("AWS::EventSchemas::Schema"),
    Literal("AWS::MediaPackage::PackagingConfiguration"),
    Literal("AWS::KinesisVideo::SignalingChannel"),
    Literal("AWS::AppStream::DirectoryConfig"),
    Literal("AWS::LookoutVision::Project"),
    Literal("AWS::Route53RecoveryControl::Cluster"),
    Literal("AWS::Route53RecoveryControl::SafetyRule"),
    Literal("AWS::Route53RecoveryControl::ControlPanel"),
    Literal("AWS::Route53RecoveryControl::RoutingControl"),
    Literal("AWS::Route53RecoveryReadiness::ResourceSet"),
    Literal("AWS::RoboMaker::SimulationApplication"),
    Literal("AWS::RoboMaker::RobotApplication"),
    Literal("AWS::HealthLake::FHIRDatastore"),
    Literal("AWS::Pinpoint::Segment"),
    Literal("AWS::Pinpoint::ApplicationSettings"),
    Literal("AWS::Events::Rule"),
    Literal("AWS::EC2::DHCPOptions"),
    Literal("AWS::EC2::NetworkInsightsPath"),
    Literal("AWS::EC2::TrafficMirrorFilter"),
    Literal("AWS::EC2::IPAM"),
    Literal("AWS::IoTTwinMaker::Scene"),
    Literal("AWS::NetworkManager::TransitGatewayRegistration"),
    Literal("AWS::CustomerProfiles::Domain"),
    Literal("AWS::AutoScaling::WarmPool"),
    Literal("AWS::Connect::PhoneNumber"),
    Literal("AWS::AppConfig::DeploymentStrategy"),
    Literal("AWS::AppFlow::Flow"),
    Literal("AWS::AuditManager::Assessment"),
    Literal("AWS::CloudWatch::MetricStream"),
    Literal("AWS::DeviceFarm::InstanceProfile"),
    Literal("AWS::DeviceFarm::Project"),
    Literal("AWS::EC2::EC2Fleet"),
    Literal("AWS::EC2::SubnetRouteTableAssociation"),
    Literal("AWS::ECR::PullThroughCacheRule"),
    Literal("AWS::GroundStation::Config"),
    Literal("AWS::ImageBuilder::ImagePipeline"),
    Literal("AWS::IoT::FleetMetric"),
    Literal("AWS::IoTWireless::ServiceProfile"),
    Literal("AWS::NetworkManager::Device"),
    Literal("AWS::NetworkManager::GlobalNetwork"),
    Literal("AWS::NetworkManager::Link"),
    Literal("AWS::NetworkManager::Site"),
    Literal("AWS::Panorama::Package"),
    Literal("AWS::Pinpoint::App"),
    Literal("AWS::Redshift::ScheduledAction"),
    Literal("AWS::Route53Resolver::FirewallRuleGroupAssociation"),
    Literal("AWS::SageMaker::AppImageConfig"),
    Literal("AWS::SageMaker::Image"),
    Literal("AWS::ECS::TaskSet"),
    Literal("AWS::Cassandra::Keyspace"),
    Literal("AWS::Signer::SigningProfile"),
    Literal("AWS::Amplify::App"),
    Literal("AWS::AppMesh::VirtualNode"),
    Literal("AWS::AppMesh::VirtualService"),
    Literal("AWS::AppRunner::VpcConnector"),
    Literal("AWS::AppStream::Application"),
    Literal("AWS::CodeArtifact::Repository"),
    Literal("AWS::EC2::PrefixList"),
    Literal("AWS::EC2::SpotFleet"),
    Literal("AWS::Evidently::Project"),
    Literal("AWS::Forecast::Dataset"),
    Literal("AWS::IAM::SAMLProvider"),
    Literal("AWS::IAM::ServerCertificate"),
    Literal("AWS::Pinpoint::Campaign"),
    Literal("AWS::Pinpoint::InAppTemplate"),
    Literal("AWS::SageMaker::Domain"),
    Literal("AWS::Transfer::Agreement"),
    Literal("AWS::Transfer::Connector"),
    Literal("AWS::KinesisFirehose::DeliveryStream"),
    Literal("AWS::Amplify::Branch"),
    Literal("AWS::AppIntegrations::EventIntegration"),
    Literal("AWS::AppMesh::Route"),
    Literal("AWS::Athena::PreparedStatement"),
    Literal("AWS::EC2::IPAMScope"),
    Literal("AWS::Evidently::Launch"),
    Literal("AWS::Forecast::DatasetGroup"),
    Literal("AWS::GreengrassV2::ComponentVersion"),
    Literal("AWS::GroundStation::MissionProfile"),
    Literal("AWS::MediaConnect::FlowEntitlement"),
    Literal("AWS::MediaConnect::FlowVpcInterface"),
    Literal("AWS::MediaTailor::PlaybackConfiguration"),
    Literal("AWS::MSK::Configuration"),
    Literal("AWS::Personalize::Dataset"),
    Literal("AWS::Personalize::Schema"),
    Literal("AWS::Personalize::Solution"),
    Literal("AWS::Pinpoint::EmailTemplate"),
    Literal("AWS::Pinpoint::EventStream"),
    Literal("AWS::ResilienceHub::App"),
    Literal("AWS::ACMPCA::CertificateAuthority"),
    Literal("AWS::AppConfig::HostedConfigurationVersion"),
    Literal("AWS::AppMesh::VirtualGateway"),
    Literal("AWS::AppMesh::VirtualRouter"),
    Literal("AWS::AppRunner::Service"),
    Literal("AWS::CustomerProfiles::ObjectType"),
    Literal("AWS::DMS::Endpoint"),
    Literal("AWS::EC2::CapacityReservation"),
    Literal("AWS::EC2::ClientVpnEndpoint"),
    Literal("AWS::Kendra::Index"),
    Literal("AWS::KinesisVideo::Stream"),
    Literal("AWS::Logs::Destination"),
    Literal("AWS::Pinpoint::EmailChannel"),
    Literal("AWS::S3::AccessPoint"),
    Literal("AWS::NetworkManager::CustomerGatewayAssociation"),
    Literal("AWS::NetworkManager::LinkAssociation"),
    Literal("AWS::IoTWireless::MulticastGroup"),
    Literal("AWS::Personalize::DatasetGroup"),
    Literal("AWS::IoTTwinMaker::ComponentType"),
    Literal("AWS::CodeBuild::ReportGroup"),
    Literal("AWS::SageMaker::FeatureGroup"),
    Literal("AWS::MSK::BatchScramSecret"),
    Literal("AWS::AppStream::Stack"),
    Literal("AWS::IoT::JobTemplate"),
    Literal("AWS::IoTWireless::FuotaTask"),
    Literal("AWS::IoT::ProvisioningTemplate"),
    Literal("AWS::InspectorV2::Filter"),
    Literal("AWS::Route53Resolver::ResolverQueryLoggingConfigAssociation"),
    Literal("AWS::ServiceDiscovery::Instance"),
    Literal("AWS::Transfer::Certificate"),
    Literal("AWS::MediaConnect::FlowSource"),
    Literal("AWS::APS::RuleGroupsNamespace"),
    Literal("AWS::CodeGuruProfiler::ProfilingGroup"),
    Literal("AWS::Route53Resolver::ResolverQueryLoggingConfig"),
    Literal("AWS::Batch::SchedulingPolicy"),
    Literal("AWS::ACMPCA::CertificateAuthorityActivation"),
    Literal("AWS::AppMesh::GatewayRoute"),
    Literal("AWS::AppMesh::Mesh"),
    Literal("AWS::Connect::Instance"),
    Literal("AWS::Connect::QuickConnect"),
    Literal("AWS::EC2::CarrierGateway"),
    Literal("AWS::EC2::IPAMPool"),
    Literal("AWS::EC2::TransitGatewayConnect"),
    Literal("AWS::EC2::TransitGatewayMulticastDomain"),
    Literal("AWS::ECS::CapacityProvider"),
    Literal("AWS::IAM::InstanceProfile"),
    Literal("AWS::IoT::CACertificate"),
    Literal("AWS::IoTTwinMaker::SyncJob"),
    Literal("AWS::KafkaConnect::Connector"),
    Literal("AWS::Lambda::CodeSigningConfig"),
    Literal("AWS::NetworkManager::ConnectPeer"),
    Literal("AWS::ResourceExplorer2::Index"),
    Literal("AWS::AppStream::Fleet"),
    Literal("AWS::Cognito::UserPool"),
    Literal("AWS::Cognito::UserPoolClient"),
    Literal("AWS::Cognito::UserPoolGroup"),
    Literal("AWS::EC2::NetworkInsightsAccessScope"),
    Literal("AWS::EC2::NetworkInsightsAnalysis"),
    Literal("AWS::Grafana::Workspace"),
    Literal("AWS::GroundStation::DataflowEndpointGroup"),
    Literal("AWS::ImageBuilder::ImageRecipe"),
    Literal("AWS::KMS::Alias"),
    Literal("AWS::M2::Environment"),
    Literal("AWS::QuickSight::DataSource"),
    Literal("AWS::QuickSight::Template"),
    Literal("AWS::QuickSight::Theme"),
    Literal("AWS::RDS::OptionGroup"),
    Literal("AWS::Redshift::EndpointAccess"),
    Literal("AWS::Route53Resolver::FirewallRuleGroup"),
    Literal("AWS::SSM::Document"),
    Literal("AWS::AppConfig::ExtensionAssociation"),
    Literal("AWS::AppIntegrations::Application"),
    Literal("AWS::AppSync::ApiCache"),
    Literal("AWS::Bedrock::Guardrail"),
    Literal("AWS::Bedrock::KnowledgeBase"),
    Literal("AWS::Cognito::IdentityPool"),
    Literal("AWS::Connect::Rule"),
    Literal("AWS::Connect::User"),
    Literal("AWS::EC2::ClientVpnTargetNetworkAssociation"),
    Literal("AWS::EC2::EIPAssociation"),
    Literal("AWS::EC2::IPAMResourceDiscovery"),
    Literal("AWS::EC2::IPAMResourceDiscoveryAssociation"),
    Literal("AWS::EC2::InstanceConnectEndpoint"),
    Literal("AWS::EC2::SnapshotBlockPublicAccess"),
    Literal("AWS::EC2::VPCBlockPublicAccessExclusion"),
    Literal("AWS::EC2::VPCBlockPublicAccessOptions"),
    Literal("AWS::EC2::VPCEndpointConnectionNotification"),
    Literal("AWS::EC2::VPNConnectionRoute"),
    Literal("AWS::Evidently::Segment"),
    Literal("AWS::IAM::OIDCProvider"),
    Literal("AWS::InspectorV2::Activation"),
    Literal("AWS::MSK::ClusterPolicy"),
    Literal("AWS::MSK::VpcConnection"),
    Literal("AWS::MediaConnect::Gateway"),
    Literal("AWS::MemoryDB::SubnetGroup"),
    Literal("AWS::OpenSearchServerless::Collection"),
    Literal("AWS::OpenSearchServerless::VpcEndpoint"),
    Literal("AWS::Redshift::EndpointAuthorization"),
    Literal("AWS::Route53Profiles::Profile"),
    Literal("AWS::S3::StorageLensGroup"),
    Literal("AWS::S3Express::BucketPolicy"),
    Literal("AWS::S3Express::DirectoryBucket"),
    Literal("AWS::SageMaker::InferenceExperiment"),
    Literal("AWS::SecurityHub::Standard"),
    Literal("AWS::Transfer::Profile"),
    Literal("AWS::CloudFormation::StackSet"),
    Literal("AWS::MediaPackageV2::Channel"),
    Literal("AWS::S3::AccessGrantsLocation"),
    Literal("AWS::S3::AccessGrant"),
    Literal("AWS::S3::AccessGrantsInstance"),
    Literal("AWS::EMRServerless::Application"),
    Literal("AWS::Config::AggregationAuthorization"),
    Literal("AWS::Bedrock::ApplicationInferenceProfile"),
    Literal("AWS::ApiGatewayV2::Integration"),
    Literal("AWS::SageMaker::MlflowTrackingServer"),
    Literal("AWS::SageMaker::ModelBiasJobDefinition"),
    Literal("AWS::SecretsManager::RotationSchedule"),
    Literal("AWS::Deadline::QueueFleetAssociation"),
    Literal("AWS::ECR::RepositoryCreationTemplate"),
    Literal("AWS::CloudFormation::LambdaHook"),
    Literal("AWS::EC2::SubnetNetworkAclAssociation"),
    Literal("AWS::ApiGateway::UsagePlan"),
    Literal("AWS::AppConfig::Extension"),
    Literal("AWS::Deadline::Fleet"),
    Literal("AWS::EMR::Studio"),
    Literal("AWS::S3Tables::TableBucket"),
    Literal("AWS::CloudFront::RealtimeLogConfig"),
    Literal("AWS::BackupGateway::Hypervisor"),
    Literal("AWS::BCMDataExports::Export"),
    Literal("AWS::CloudFormation::GuardHook"),
    Literal("AWS::CloudFront::PublicKey"),
    Literal("AWS::CloudTrail::EventDataStore"),
    Literal("AWS::EntityResolution::IdMappingWorkflow"),
    Literal("AWS::EntityResolution::SchemaMapping"),
    Literal("AWS::IoT::DomainConfiguration"),
    Literal("AWS::PCAConnectorAD::DirectoryRegistration"),
    Literal("AWS::RDS::Integration"),
    Literal("AWS::Config::ConformancePack"),
    Literal("AWS::RolesAnywhere::Profile"),
    Literal("AWS::CodeArtifact::Domain"),
    Literal("AWS::Backup::RestoreTestingPlan"),
    Literal("AWS::Config::StoredQuery"),
    Literal("AWS::SageMaker::DataQualityJobDefinition"),
    Literal("AWS::SageMaker::ModelExplainabilityJobDefinition"),
    Literal("AWS::SageMaker::ModelQualityJobDefinition"),
    Literal("AWS::SageMaker::StudioLifecycleConfig"),
    Literal("AWS::SES::DedicatedIpPool"),
    Literal("AWS::SES::MailManagerTrafficPolicy"),
    Literal("AWS::SSM::ResourceDataSync"),
    Literal("AWS::BedrockAgentCore::Runtime"),
    Literal("AWS::BedrockAgentCore::BrowserCustom"),
    Literal("AWS::ElasticLoadBalancingV2::TargetGroup"),
    Literal("AWS::EMRContainers::VirtualCluster"),
    Literal("AWS::EntityResolution::MatchingWorkflow"),
    Literal("AWS::IoTCoreDeviceAdvisor::SuiteDefinition"),
    Literal("AWS::EC2::SecurityGroupVpcAssociation"),
    Literal("AWS::EC2::VerifiedAccessInstance"),
    Literal("AWS::KafkaConnect::CustomPlugin"),
    Literal("AWS::NetworkManager::TransitGatewayPeering"),
    Literal("AWS::OpenSearchServerless::SecurityConfig"),
    Literal("AWS::Redshift::Integration"),
    Literal("AWS::RolesAnywhere::TrustAnchor"),
    Literal("AWS::Route53Profiles::ProfileAssociation"),
    Literal("AWS::SSMIncidents::ResponsePlan"),
    Literal("AWS::Transfer::Server"),
    Literal("AWS::Glue::Database"),
    Literal("AWS::Organizations::OrganizationalUnit"),
    Literal("AWS::EC2::IPAMPoolCidr"),
    Literal("AWS::EC2::VPCGatewayAttachment"),
    Literal("AWS::Bedrock::Prompt"),
    Literal("AWS::Comprehend::Flywheel"),
    Literal("AWS::DataSync::Agent"),
    Literal("AWS::MediaTailor::LiveSource"),
    Literal("AWS::MSK::ServerlessCluster"),
    Literal("AWS::IoTSiteWise::Asset"),
    Literal("AWS::B2BI::Capability"),
    Literal("AWS::CloudFront::KeyValueStore"),
    Literal("AWS::Deadline::Monitor"),
    Literal("AWS::GuardDuty::MalwareProtectionPlan"),
    Literal("AWS::Location::APIKey"),
    Literal("AWS::MediaPackageV2::OriginEndpoint"),
    Literal("AWS::PCAConnectorAD::Connector"),
    Literal("AWS::S3Tables::TableBucketPolicy"),
    Literal("AWS::SecretsManager::ResourcePolicy"),
    Literal("AWS::SSMContacts::Contact"),
    Literal("AWS::IoT::ThingGroup"),
    Literal("AWS::ImageBuilder::LifecyclePolicy"),
    Literal("AWS::GameLift::Build"),
    Literal("AWS::ECR::ReplicationConfiguration"),
    Literal("AWS::EC2::SubnetCidrBlock"),
    Literal("AWS::Connect::SecurityProfile"),
    Literal("AWS::CleanRoomsML::TrainingDataset"),
    Literal("AWS::AppStream::AppBlockBuilder"),
    Literal("AWS::Route53::DNSSEC"),
    Literal("AWS::SageMaker::UserProfile"),
    Literal("AWS::ApiGateway::Method"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ConfigurationAggregatorName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern.annotate({ identifier: "ConfigurationAggregatorName" }),
    ),
);

export type ConfigurationAggregatorName =
  typeof ConfigurationAggregatorName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_2.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const AwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "AwsRegion" }),
  ),
);

export type AwsRegion = typeof AwsRegion.Type;

export const ConfigRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "ConfigRuleName" }),
  ),
);

export type ConfigRuleName = typeof ConfigRuleName.Type;

export const RecorderName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "RecorderName" }),
  ),
);

export type RecorderName = typeof RecorderName.Type;

export const ConformancePackName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "ConformancePackName" }),
  ),
);

export type ConformancePackName = typeof ConformancePackName.Type;

export const ChannelName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ChannelName" }),
  ),
);

export type ChannelName = typeof ChannelName.Type;

export const StringWithCharLimit64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "StringWithCharLimit64" }),
  ),
);

export type StringWithCharLimit64 = typeof StringWithCharLimit64.Type;

export const OrganizationConfigRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "OrganizationConfigRuleName" }),
  ),
);

export type OrganizationConfigRuleName = typeof OrganizationConfigRuleName.Type;

export const OrganizationConformancePackName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4.annotate({
        identifier: "OrganizationConformancePackName",
      }),
    ),
);

export type OrganizationConformancePackName =
  typeof OrganizationConformancePackName.Type;

export const ResourceTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(196).annotate({ identifier: "ResourceTypeString" }),
  ),
);

export type ResourceTypeString = typeof ResourceTypeString.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(768).annotate({ identifier: "ResourceId" }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const RetentionConfigurationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "RetentionConfigurationName" }),
  ),
);

export type RetentionConfigurationName = typeof RetentionConfigurationName.Type;

export const ServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "ServicePrincipal" }),
  ),
);

export type ServicePrincipal = typeof ServicePrincipal.Type;

export const QueryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_7.annotate({ identifier: "QueryName" }),
  ),
);

export type QueryName = typeof QueryName.Type;

export const ComplianceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLIANT"),
    Literal("NON_COMPLIANT"),
    Literal("NOT_APPLICABLE"),
    Literal("INSUFFICIENT_DATA"),
  ]).annotate({ identifier: "ComplianceType" }),
);

export type ComplianceType = typeof ComplianceType.Type;

export const StringWithCharLimit256 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "StringWithCharLimit256" }),
  ),
);

export type StringWithCharLimit256 = typeof StringWithCharLimit256.Type;

export const BaseResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(768).annotate({ identifier: "BaseResourceId" }),
  ),
);

export type BaseResourceId = typeof BaseResourceId.Type;

export const AggregatedSourceStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("FAILED"),
    Literal("SUCCEEDED"),
    Literal("OUTDATED"),
  ]).annotate({ identifier: "AggregatedSourceStatusType" }),
);

export type AggregatedSourceStatusType = typeof AggregatedSourceStatusType.Type;

export const ConfigRuleComplianceSummaryGroupKey =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ACCOUNT_ID"), Literal("AWS_REGION")]).annotate({
      identifier: "ConfigRuleComplianceSummaryGroupKey",
    }),
  );

export type ConfigRuleComplianceSummaryGroupKey =
  typeof ConfigRuleComplianceSummaryGroupKey.Type;

export const AggregateConformancePackComplianceSummaryGroupKey =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ACCOUNT_ID"), Literal("AWS_REGION")]).annotate({
      identifier: "AggregateConformancePackComplianceSummaryGroupKey",
    }),
  );

export type AggregateConformancePackComplianceSummaryGroupKey =
  typeof AggregateConformancePackComplianceSummaryGroupKey.Type;

export const ResourceCountGroupKey = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RESOURCE_TYPE"),
    Literal("ACCOUNT_ID"),
    Literal("AWS_REGION"),
  ]).annotate({ identifier: "ResourceCountGroupKey" }),
);

export type ResourceCountGroupKey = typeof ResourceCountGroupKey.Type;

export const ResourceEvaluationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ResourceEvaluationId" }),
  ),
);

export type ResourceEvaluationId = typeof ResourceEvaluationId.Type;

export const PolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10000).annotate({ identifier: "PolicyText" }),
  ),
);

export type PolicyText = typeof PolicyText.Type;

export const ChronologicalOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Reverse"), Literal("Forward")]).annotate({
    identifier: "ChronologicalOrder",
  }),
);

export type ChronologicalOrder = typeof ChronologicalOrder.Type;

export const EvaluationMode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DETECTIVE"), Literal("PROACTIVE")]).annotate({
    identifier: "EvaluationMode",
  }),
);

export type EvaluationMode = typeof EvaluationMode.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ASCENDING"), Literal("DESCENDING")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Literal("SCORE").annotate({ identifier: "SortBy" }),
);

export type SortBy = typeof SortBy.Type;

export const OrganizationAggregationSource = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleArn: Schema_String,
      AwsRegions: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(1)),
      ),
      AllAwsRegions: optionalKey(Schema_Boolean.annotate({ default: false })),
    }).annotate({ identifier: "OrganizationAggregationSource" }),
);

export type OrganizationAggregationSource =
  typeof OrganizationAggregationSource.Type;

export const TemplateS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_8.annotate({ identifier: "TemplateS3Uri" }),
  ),
);

export type TemplateS3Uri = typeof TemplateS3Uri.Type;

export const TemplateBody = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(51200).annotate({ identifier: "TemplateBody" }),
  ),
);

export type TemplateBody = typeof TemplateBody.Type;

export const DeliveryS3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(63).annotate({ identifier: "DeliveryS3Bucket" }),
  ),
);

export type DeliveryS3Bucket = typeof DeliveryS3Bucket.Type;

export const DeliveryS3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "DeliveryS3KeyPrefix" }),
  ),
);

export type DeliveryS3KeyPrefix = typeof DeliveryS3KeyPrefix.Type;

export const ConformancePackArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ConformancePackArn" }),
  ),
);

export type ConformancePackArn = typeof ConformancePackArn.Type;

export const StringWithCharLimit1024 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "StringWithCharLimit1024" }),
  ),
);

export type StringWithCharLimit1024 = typeof StringWithCharLimit1024.Type;

export const SchemaVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "SchemaVersionId" }),
  ),
);

export type SchemaVersionId = typeof SchemaVersionId.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const QueryArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(500),
    schemaPattern_10.annotate({ identifier: "QueryArn" }),
  ),
);

export type QueryArn = typeof QueryArn.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096).annotate({ identifier: "Expression" }),
  ),
);

export type Expression = typeof Expression.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(64),
    isMaxCodePoints(256).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RecordingScope = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INTERNAL"), Literal("PAID")]).annotate({
    identifier: "RecordingScope",
  }),
);

export type RecordingScope = typeof RecordingScope.Type;

export const ConfigurationItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("OK"),
    Literal("ResourceDiscovered"),
    Literal("ResourceNotRecorded"),
    Literal("ResourceDeleted"),
    Literal("ResourceDeletedNotRecorded"),
  ]).annotate({ identifier: "ConfigurationItemStatus" }),
);

export type ConfigurationItemStatus = typeof ConfigurationItemStatus.Type;

export const SupplementaryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "SupplementaryConfiguration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SupplementaryConfiguration = typeof SupplementaryConfiguration.Type;

export const RecordingFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CONTINUOUS"), Literal("DAILY")]).annotate({
    identifier: "RecordingFrequency",
  }),
);

export type RecordingFrequency = typeof RecordingFrequency.Type;

export const ConformancePackComplianceType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("COMPLIANT"),
      Literal("NON_COMPLIANT"),
      Literal("INSUFFICIENT_DATA"),
    ]).annotate({ identifier: "ConformancePackComplianceType" }),
);

export type ConformancePackComplianceType =
  typeof ConformancePackComplianceType.Type;

export const RuleEvaluationVisibility = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EXTERNAL"), Literal("INTERNAL")]).annotate({
    identifier: "RuleEvaluationVisibility",
  }),
);

export type RuleEvaluationVisibility = typeof RuleEvaluationVisibility.Type;

export const EmptiableStringWithCharLimit256 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256).annotate({
        identifier: "EmptiableStringWithCharLimit256",
      }),
    ),
);

export type EmptiableStringWithCharLimit256 =
  typeof EmptiableStringWithCharLimit256.Type;

export const MaximumExecutionFrequency = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("One_Hour"),
    Literal("Three_Hours"),
    Literal("Six_Hours"),
    Literal("Twelve_Hours"),
    Literal("TwentyFour_Hours"),
  ]).annotate({ identifier: "MaximumExecutionFrequency" }),
);

export type MaximumExecutionFrequency = typeof MaximumExecutionFrequency.Type;

export const ConfigRuleState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("DELETING"),
    Literal("DELETING_RESULTS"),
    Literal("EVALUATING"),
  ]).annotate({ identifier: "ConfigRuleState" }),
);

export type ConfigRuleState = typeof ConfigRuleState.Type;

export const AggregatedSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACCOUNT"), Literal("ORGANIZATION")]).annotate({
    identifier: "AggregatedSourceType",
  }),
);

export type AggregatedSourceType = typeof AggregatedSourceType.Type;

export const ConfigurationAggregatorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_11.annotate({ identifier: "ConfigurationAggregatorArn" }),
  ),
);

export type ConfigurationAggregatorArn = typeof ConfigurationAggregatorArn.Type;

export const RecorderStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Pending"),
    Literal("Success"),
    Literal("Failure"),
    Literal("NotApplicable"),
  ]).annotate({ identifier: "RecorderStatus" }),
);

export type RecorderStatus = typeof RecorderStatus.Type;

export const StringWithCharLimit128 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "StringWithCharLimit128" }),
  ),
);

export type StringWithCharLimit128 = typeof StringWithCharLimit128.Type;

export const ConformancePackType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("CUSTOM"), Literal("MANAGED")]).annotate({
    identifier: "ConformancePackType",
  }),
);

export type ConformancePackType = typeof ConformancePackType.Type;

export const ConformancePackId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "ConformancePackId" }),
  ),
);

export type ConformancePackId = typeof ConformancePackId.Type;

export const ConformancePackState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_COMPLETE"),
    Literal("CREATE_FAILED"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_COMPLETE"),
    Literal("UPDATE_FAILED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "ConformancePackState" }),
);

export type ConformancePackState = typeof ConformancePackState.Type;

export const StackArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "StackArn" }),
  ),
);

export type StackArn = typeof StackArn.Type;

export const ConformancePackStatusReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2000).annotate({
        identifier: "ConformancePackStatusReason",
      }),
    ),
);

export type ConformancePackStatusReason =
  typeof ConformancePackStatusReason.Type;

export const OrganizationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_SUCCESSFUL"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_SUCCESSFUL"),
    Literal("DELETE_FAILED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("UPDATE_SUCCESSFUL"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "OrganizationRuleStatus" }),
);

export type OrganizationRuleStatus = typeof OrganizationRuleStatus.Type;

export const OrganizationResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_SUCCESSFUL"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_SUCCESSFUL"),
    Literal("DELETE_FAILED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("UPDATE_SUCCESSFUL"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "OrganizationResourceStatus" }),
);

export type OrganizationResourceStatus = typeof OrganizationResourceStatus.Type;

export const RemediationTargetType = /* @__PURE__ */ initializeSchema(() =>
  Literal("SSM_DOCUMENT").annotate({ identifier: "RemediationTargetType" }),
);

export type RemediationTargetType = typeof RemediationTargetType.Type;

export const RemediationExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("QUEUED"),
    Literal("IN_PROGRESS"),
    Literal("SUCCEEDED"),
    Literal("FAILED"),
    Literal("UNKNOWN"),
  ]).annotate({ identifier: "RemediationExecutionState" }),
);

export type RemediationExecutionState = typeof RemediationExecutionState.Type;

export const AggregateConformancePackComplianceCount =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CompliantConformancePackCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      NonCompliantConformancePackCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "AggregateConformancePackComplianceCount" }),
  );

export type AggregateConformancePackComplianceCount =
  typeof AggregateConformancePackComplianceCount.Type;

export const ComplianceContributorCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CappedCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    CapExceeded: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ComplianceContributorCount" }),
);

export type ComplianceContributorCount = typeof ComplianceContributorCount.Type;

export const Annotation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "Annotation" }),
  ),
);

export type Annotation = typeof Annotation.Type;

export const ConnectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ConnectorName" }),
  ),
);

export type ConnectorName = typeof ConnectorName.Type;

export const MemberAccountRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATE_SUCCESSFUL"),
    Literal("CREATE_IN_PROGRESS"),
    Literal("CREATE_FAILED"),
    Literal("DELETE_SUCCESSFUL"),
    Literal("DELETE_FAILED"),
    Literal("DELETE_IN_PROGRESS"),
    Literal("UPDATE_SUCCESSFUL"),
    Literal("UPDATE_IN_PROGRESS"),
    Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "MemberAccountRuleStatus" }),
);

export type MemberAccountRuleStatus = typeof MemberAccountRuleStatus.Type;

export const OrganizationResourceDetailedStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("CREATE_SUCCESSFUL"),
      Literal("CREATE_IN_PROGRESS"),
      Literal("CREATE_FAILED"),
      Literal("DELETE_SUCCESSFUL"),
      Literal("DELETE_FAILED"),
      Literal("DELETE_IN_PROGRESS"),
      Literal("UPDATE_SUCCESSFUL"),
      Literal("UPDATE_IN_PROGRESS"),
      Literal("UPDATE_FAILED"),
    ]).annotate({ identifier: "OrganizationResourceDetailedStatus" }),
  );

export type OrganizationResourceDetailedStatus =
  typeof OrganizationResourceDetailedStatus.Type;

export const ResourceEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("SUCCEEDED"),
  ]).annotate({ identifier: "ResourceEvaluationStatus" }),
);

export type ResourceEvaluationStatus = typeof ResourceEvaluationStatus.Type;

export const EvaluationContextIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "EvaluationContextIdentifier",
      }),
    ),
);

export type EvaluationContextIdentifier =
  typeof EvaluationContextIdentifier.Type;

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(51200).annotate({ identifier: "ResourceConfiguration" }),
  ),
);

export type ResourceConfiguration = typeof ResourceConfiguration.Type;

export const ResourceConfigurationSchemaType = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("CFN_RESOURCE_SCHEMA").annotate({
      identifier: "ResourceConfigurationSchemaType",
    }),
);

export type ResourceConfigurationSchemaType =
  typeof ResourceConfigurationSchemaType.Type;

export const QueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36),
    schemaPattern_12.annotate({ identifier: "QueryId" }),
  ),
);

export type QueryId = typeof QueryId.Type;

export const QueryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_13.annotate({ identifier: "QueryDescription" }),
  ),
);

export type QueryDescription = typeof QueryDescription.Type;

export const QueryExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(4096),
    schemaPattern_13.annotate({ identifier: "QueryExpression" }),
  ),
);

export type QueryExpression = typeof QueryExpression.Type;

export const ConfigurationRecorderFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("recordingScope").annotate({
      identifier: "ConfigurationRecorderFilterName",
    }),
);

export type ConfigurationRecorderFilterName =
  typeof ConfigurationRecorderFilterName.Type;

export const ConfigurationRecorderFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      schemaPattern_14.annotate({
        identifier: "ConfigurationRecorderFilterValue",
      }),
    ),
  );

export type ConfigurationRecorderFilterValue =
  typeof ConfigurationRecorderFilterValue.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AZURE"), Literal("GCP")]).annotate({
    identifier: "Provider",
  }),
);

export type Provider = typeof Provider.Type;

export const ConnectorFilterName = /* @__PURE__ */ initializeSchema(() =>
  Literal("provider").annotate({ identifier: "ConnectorFilterName" }),
);

export type ConnectorFilterName = typeof ConnectorFilterName.Type;

export const AzureTenantIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AzureTenantIdentifier" }),
  ),
);

export type AzureTenantIdentifier = typeof AzureTenantIdentifier.Type;

export const GcpOrganizationId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(20).annotate({ identifier: "GcpOrganizationId" }),
  ),
);

export type GcpOrganizationId = typeof GcpOrganizationId.Type;

export const GcpServiceAccountEmail = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_15.annotate({ identifier: "GcpServiceAccountEmail" }),
  ),
);

export type GcpServiceAccountEmail = typeof GcpServiceAccountEmail.Type;

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = typeof TimeWindow.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255).annotate({ identifier: "ParameterName" }),
  ),
);

export type ParameterName = typeof ParameterName.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096).annotate({ identifier: "ParameterValue" }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const SSMDocumentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_16.annotate({ identifier: "SSMDocumentName" }),
  ),
);

export type SSMDocumentName = typeof SSMDocumentName.Type;

export const SSMDocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_17.annotate({ identifier: "SSMDocumentVersion" }),
  ),
);

export type SSMDocumentVersion = typeof SSMDocumentVersion.Type;

export const ConformancePackSourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "ConformancePackSourceIdentifier",
      }),
    ),
);

export type ConformancePackSourceIdentifier =
  typeof ConformancePackSourceIdentifier.Type;

export const StringWithCharLimit256Min0 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "StringWithCharLimit256Min0" }),
  ),
);

export type StringWithCharLimit256Min0 = typeof StringWithCharLimit256Min0.Type;

export const StringWithCharLimit768 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(768).annotate({ identifier: "StringWithCharLimit768" }),
  ),
);

export type StringWithCharLimit768 = typeof StringWithCharLimit768.Type;

export const OrganizationConfigRuleTriggerType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ConfigurationItemChangeNotification"),
      Literal("OversizedConfigurationItemChangeNotification"),
      Literal("ScheduledNotification"),
    ]).annotate({ identifier: "OrganizationConfigRuleTriggerType" }),
  );

export type OrganizationConfigRuleTriggerType =
  typeof OrganizationConfigRuleTriggerType.Type;

export const OrganizationConfigRuleTriggerTypeNoSN =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("ConfigurationItemChangeNotification"),
      Literal("OversizedConfigurationItemChangeNotification"),
    ]).annotate({ identifier: "OrganizationConfigRuleTriggerTypeNoSN" }),
  );

export type OrganizationConfigRuleTriggerTypeNoSN =
  typeof OrganizationConfigRuleTriggerTypeNoSN.Type;

export const PolicyRuntime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_18.annotate({ identifier: "PolicyRuntime" }),
  ),
);

export type PolicyRuntime = typeof PolicyRuntime.Type;

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ScopeType" }),
  ),
);

export type ScopeType = typeof ScopeType.Type;

export const ScopeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "ScopeValue" }),
  ),
);

export type ScopeValue = typeof ScopeValue.Type;

export const ThirdPartyCloudRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "ThirdPartyCloudRegion" }),
  ),
);

export type ThirdPartyCloudRegion = typeof ThirdPartyCloudRegion.Type;

export const FieldInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
  }).annotate({ identifier: "FieldInfo" }),
);

export type FieldInfo = typeof FieldInfo.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CUSTOM_LAMBDA"),
    Literal("AWS"),
    Literal("CUSTOM_POLICY"),
  ]).annotate({ identifier: "Owner" }),
);

export type Owner = typeof Owner.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Success"),
    Literal("Failure"),
    Literal("Not_Applicable"),
  ]).annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const SsmControls = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConcurrentExecutionRatePercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ErrorPercentage: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "SsmControls" }),
);

export type SsmControls = typeof SsmControls.Type;

export const RemediationExecutionStepState = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("SUCCEEDED"),
      Literal("PENDING"),
      Literal("FAILED"),
      Literal("IN_PROGRESS"),
      Literal("EXITED"),
      Literal("UNKNOWN"),
    ]).annotate({ identifier: "RemediationExecutionStepState" }),
);

export type RemediationExecutionStepState =
  typeof RemediationExecutionStepState.Type;

export const AggregatorFilterType = /* @__PURE__ */ initializeSchema(() =>
  Literal("INCLUDE").annotate({ identifier: "AggregatorFilterType" }),
);

export type AggregatorFilterType = typeof AggregatorFilterType.Type;

export const ResourceTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_19.annotate({ identifier: "ResourceTypeValue" }),
  ),
);

export type ResourceTypeValue = typeof ResourceTypeValue.Type;

export const ServicePrincipalValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_6.annotate({ identifier: "ServicePrincipalValue" }),
  ),
);

export type ServicePrincipalValue = typeof ServicePrincipalValue.Type;

export const AzureClientIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "AzureClientIdentifier" }),
  ),
);

export type AzureClientIdentifier = typeof AzureClientIdentifier.Type;

export const GcpWorkloadIdentityPoolProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(512),
      schemaPattern_20.annotate({
        identifier: "GcpWorkloadIdentityPoolProvider",
      }),
    ),
);

export type GcpWorkloadIdentityPoolProvider =
  typeof GcpWorkloadIdentityPoolProvider.Type;

export const RecordingStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ALL_SUPPORTED_RESOURCE_TYPES"),
    Literal("INCLUSION_BY_RESOURCE_TYPES"),
    Literal("EXCLUSION_BY_RESOURCE_TYPES"),
  ]).annotate({ identifier: "RecordingStrategyType" }),
);

export type RecordingStrategyType = typeof RecordingStrategyType.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Literal("aws.config").annotate({ identifier: "EventSource" }),
);

export type EventSource = typeof EventSource.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ConfigurationItemChangeNotification"),
    Literal("ConfigurationSnapshotDeliveryCompleted"),
    Literal("ScheduledNotification"),
    Literal("OversizedConfigurationItemChangeNotification"),
  ]).annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const ResourceValueType = /* @__PURE__ */ initializeSchema(() =>
  Literal("RESOURCE_ID").annotate({ identifier: "ResourceValueType" }),
);

export type ResourceValueType = typeof ResourceValueType.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: AmazonResourceName,
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const GetConnectorRequest = DeleteConnectorRequest;

export type GetConnectorRequest = typeof GetConnectorRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: AmazonResourceName,
    Limit: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutConnectorResponse = DeleteConnectorRequest;

export type PutConnectorResponse = typeof PutConnectorResponse.Type;

export const AssociateResourceTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationRecorderArn: AmazonResourceName,
      ResourceTypes: Schema_Array(ResourceType),
    }),
);

export type AssociateResourceTypesRequest =
  typeof AssociateResourceTypesRequest.Type;

export const DisassociateResourceTypesRequest = AssociateResourceTypesRequest;

export type DisassociateResourceTypesRequest =
  typeof DisassociateResourceTypesRequest.Type;

export const ResourceCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(ResourceType),
    count: optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "ResourceCount" }),
);

export type ResourceCount = typeof ResourceCount.Type;

export const ExclusionByResourceTypes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceTypes: optionalKey(Schema_Array(ResourceType)),
  }).annotate({ identifier: "ExclusionByResourceTypes" }),
);

export type ExclusionByResourceTypes = typeof ExclusionByResourceTypes.Type;

export const DeleteConfigurationAggregatorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
    }),
  );

export type DeleteConfigurationAggregatorRequest =
  typeof DeleteConfigurationAggregatorRequest.Type;

export const DescribeConfigurationAggregatorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorNames: optionalKey(
        Schema_Array(ConfigurationAggregatorName).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      NextToken: optionalKey(Schema_String),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigurationAggregatorsRequest =
  typeof DescribeConfigurationAggregatorsRequest.Type;

export const AccountAggregationSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountIds: Schema_Array(AccountId).check(isMinLength(1)),
    AllAwsRegions: optionalKey(Schema_Boolean.annotate({ default: false })),
    AwsRegions: optionalKey(Schema_Array(Schema_String).check(isMinLength(1))),
  }).annotate({ identifier: "AccountAggregationSource" }),
);

export type AccountAggregationSource = typeof AccountAggregationSource.Type;

export const DeleteAggregationAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedAccountId: AccountId,
      AuthorizedAwsRegion: AwsRegion,
    }),
  );

export type DeleteAggregationAuthorizationRequest =
  typeof DeleteAggregationAuthorizationRequest.Type;

export const DeletePendingAggregationRequestRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RequesterAccountId: AccountId,
      RequesterAwsRegion: AwsRegion,
    }),
  );

export type DeletePendingAggregationRequestRequest =
  typeof DeletePendingAggregationRequestRequest.Type;

export const AggregationAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AggregationAuthorizationArn: optionalKey(Schema_String),
    AuthorizedAccountId: optionalKey(AccountId),
    AuthorizedAwsRegion: optionalKey(AwsRegion),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AggregationAuthorization" }),
);

export type AggregationAuthorization = typeof AggregationAuthorization.Type;

export const PendingAggregationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RequesterAccountId: optionalKey(AccountId),
    RequesterAwsRegion: optionalKey(AwsRegion),
  }).annotate({ identifier: "PendingAggregationRequest" }),
);

export type PendingAggregationRequest = typeof PendingAggregationRequest.Type;

export const ConfigRuleComplianceSummaryFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(AccountId),
      AwsRegion: optionalKey(AwsRegion),
    }).annotate({ identifier: "ConfigRuleComplianceSummaryFilters" }),
  );

export type ConfigRuleComplianceSummaryFilters =
  typeof ConfigRuleComplianceSummaryFilters.Type;

export const AggregateConformancePackComplianceSummaryFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(AccountId),
      AwsRegion: optionalKey(AwsRegion),
    }).annotate({
      identifier: "AggregateConformancePackComplianceSummaryFilters",
    }),
  );

export type AggregateConformancePackComplianceSummaryFilters =
  typeof AggregateConformancePackComplianceSummaryFilters.Type;

export const ResourceCountFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ResourceType),
    AccountId: optionalKey(AccountId),
    Region: optionalKey(AwsRegion),
  }).annotate({ identifier: "ResourceCountFilters" }),
);

export type ResourceCountFilters = typeof ResourceCountFilters.Type;

export const DeleteConfigRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: ConfigRuleName,
  }),
);

export type DeleteConfigRuleRequest = typeof DeleteConfigRuleRequest.Type;

export const DeleteRemediationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceType: optionalKey(Schema_String),
    }),
  );

export type DeleteRemediationConfigurationRequest =
  typeof DeleteRemediationConfigurationRequest.Type;

export const DescribeConfigRuleEvaluationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleNames: optionalKey(
        Schema_Array(ConfigRuleName).check(isMinLength(0), isMaxLength(25)),
      ),
      NextToken: optionalKey(Schema_String),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigRuleEvaluationStatusRequest =
  typeof DescribeConfigRuleEvaluationStatusRequest.Type;

export const DescribeRemediationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleNames: Schema_Array(ConfigRuleName).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
  );

export type DescribeRemediationConfigurationsRequest =
  typeof DescribeRemediationConfigurationsRequest.Type;

export const GetCustomRulePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: optionalKey(ConfigRuleName),
  }),
);

export type GetCustomRulePolicyRequest = typeof GetCustomRulePolicyRequest.Type;

export const StartConfigRulesEvaluationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleNames: optionalKey(
        Schema_Array(ConfigRuleName).check(isMinLength(1), isMaxLength(25)),
      ),
    }),
  );

export type StartConfigRulesEvaluationRequest =
  typeof StartConfigRulesEvaluationRequest.Type;

export const ConfigRuleEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: optionalKey(ConfigRuleName),
    ConfigRuleArn: optionalKey(Schema_String),
    ConfigRuleId: optionalKey(Schema_String),
    LastSuccessfulInvocationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastFailedInvocationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastSuccessfulEvaluationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastFailedEvaluationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    FirstActivatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastDeactivatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastErrorCode: optionalKey(Schema_String),
    LastErrorMessage: optionalKey(Schema_String),
    FirstEvaluationStarted: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    LastDebugLogDeliveryStatus: optionalKey(Schema_String),
    LastDebugLogDeliveryStatusReason: optionalKey(Schema_String),
    LastDebugLogDeliveryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConfigRuleEvaluationStatus" }),
);

export type ConfigRuleEvaluationStatus = typeof ConfigRuleEvaluationStatus.Type;

export const DeleteConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationRecorderName: RecorderName,
    }),
  );

export type DeleteConfigurationRecorderRequest =
  typeof DeleteConfigurationRecorderRequest.Type;

export const DeleteServiceLinkedConfigurationRecorderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: AmazonResourceName,
      Name: RecorderName,
    }),
  );

export type DeleteServiceLinkedConfigurationRecorderResponse =
  typeof DeleteServiceLinkedConfigurationRecorderResponse.Type;

export const PutServiceLinkedConfigurationRecorderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(AmazonResourceName),
      Name: optionalKey(RecorderName),
    }),
  );

export type PutServiceLinkedConfigurationRecorderResponse =
  typeof PutServiceLinkedConfigurationRecorderResponse.Type;

export const PutThirdPartyServiceLinkedConfigurationRecorderResponse =
  DeleteServiceLinkedConfigurationRecorderResponse;

export type PutThirdPartyServiceLinkedConfigurationRecorderResponse =
  typeof PutThirdPartyServiceLinkedConfigurationRecorderResponse.Type;

export const StartConfigurationRecorderRequest =
  DeleteConfigurationRecorderRequest;

export type StartConfigurationRecorderRequest =
  typeof StartConfigurationRecorderRequest.Type;

export const StopConfigurationRecorderRequest =
  DeleteConfigurationRecorderRequest;

export type StopConfigurationRecorderRequest =
  typeof StopConfigurationRecorderRequest.Type;

export const DeleteConformancePackRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConformancePackName: ConformancePackName,
    }),
);

export type DeleteConformancePackRequest =
  typeof DeleteConformancePackRequest.Type;

export const GetConformancePackComplianceSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackNames: Schema_Array(ConformancePackName).check(
        isMinLength(1),
        isMaxLength(5),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetConformancePackComplianceSummaryRequest =
  typeof GetConformancePackComplianceSummaryRequest.Type;

export const ConformancePackComplianceScoresFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackNames: Schema_Array(ConformancePackName).check(
        isMinLength(1),
        isMaxLength(25),
      ),
    }).annotate({ identifier: "ConformancePackComplianceScoresFilters" }),
  );

export type ConformancePackComplianceScoresFilters =
  typeof ConformancePackComplianceScoresFilters.Type;

export const ConformancePackComplianceScore = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Score: optionalKey(Schema_String),
      ConformancePackName: optionalKey(ConformancePackName),
      LastUpdatedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ConformancePackComplianceScore" }),
);

export type ConformancePackComplianceScore =
  typeof ConformancePackComplianceScore.Type;

export const DeleteDeliveryChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeliveryChannelName: ChannelName,
    }),
);

export type DeleteDeliveryChannelRequest =
  typeof DeleteDeliveryChannelRequest.Type;

export const DeliverConfigSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deliveryChannelName: ChannelName,
    }),
);

export type DeliverConfigSnapshotRequest =
  typeof DeliverConfigSnapshotRequest.Type;

export const DescribeDeliveryChannelStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliveryChannelNames: optionalKey(Schema_Array(ChannelName)),
    }),
  );

export type DescribeDeliveryChannelStatusRequest =
  typeof DescribeDeliveryChannelStatusRequest.Type;

export const DescribeDeliveryChannelsRequest =
  DescribeDeliveryChannelStatusRequest;

export type DescribeDeliveryChannelsRequest =
  typeof DescribeDeliveryChannelsRequest.Type;

export const DeleteEvaluationResultsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRuleName: StringWithCharLimit64,
    }),
);

export type DeleteEvaluationResultsRequest =
  typeof DeleteEvaluationResultsRequest.Type;

export const DescribeOrganizationConfigRuleStatusesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleNames: optionalKey(
        Schema_Array(StringWithCharLimit64).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeOrganizationConfigRuleStatusesRequest =
  typeof DescribeOrganizationConfigRuleStatusesRequest.Type;

export const DescribeOrganizationConfigRulesRequest =
  DescribeOrganizationConfigRuleStatusesRequest;

export type DescribeOrganizationConfigRulesRequest =
  typeof DescribeOrganizationConfigRulesRequest.Type;

export const DeleteOrganizationConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
    }),
  );

export type DeleteOrganizationConfigRuleRequest =
  typeof DeleteOrganizationConfigRuleRequest.Type;

export const GetOrganizationCustomRulePolicyRequest =
  DeleteOrganizationConfigRuleRequest;

export type GetOrganizationCustomRulePolicyRequest =
  typeof GetOrganizationCustomRulePolicyRequest.Type;

export const DeleteOrganizationConformancePackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
    }),
  );

export type DeleteOrganizationConformancePackRequest =
  typeof DeleteOrganizationConformancePackRequest.Type;

export const DescribeOrganizationConformancePackStatusesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackNames: optionalKey(
        Schema_Array(OrganizationConformancePackName).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeOrganizationConformancePackStatusesRequest =
  typeof DescribeOrganizationConformancePackStatusesRequest.Type;

export const DescribeOrganizationConformancePacksRequest =
  DescribeOrganizationConformancePackStatusesRequest;

export type DescribeOrganizationConformancePacksRequest =
  typeof DescribeOrganizationConformancePacksRequest.Type;

export const DeleteResourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: ResourceTypeString,
      ResourceId: ResourceId,
    }),
);

export type DeleteResourceConfigRequest =
  typeof DeleteResourceConfigRequest.Type;

export const ListDiscoveredResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceType: ResourceType,
      resourceIds: optionalKey(Schema_Array(ResourceId)),
      resourceName: optionalKey(Schema_String),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      includeDeletedResources: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListDiscoveredResourcesRequest =
  typeof ListDiscoveredResourcesRequest.Type;

export const AggregateResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceAccountId: AccountId,
      SourceRegion: AwsRegion,
      ResourceId: ResourceId,
      ResourceType: ResourceType,
      ResourceName: optionalKey(Schema_String),
    }).annotate({ identifier: "AggregateResourceIdentifier" }),
);

export type AggregateResourceIdentifier =
  typeof AggregateResourceIdentifier.Type;

export const ResourceKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: ResourceType,
    resourceId: ResourceId,
  }).annotate({ identifier: "ResourceKey" }),
);

export type ResourceKey = typeof ResourceKey.Type;

export const ResourceFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(AccountId),
    ResourceId: optionalKey(ResourceId),
    ResourceName: optionalKey(Schema_String),
    Region: optionalKey(AwsRegion),
  }).annotate({ identifier: "ResourceFilters" }),
);

export type ResourceFilters = typeof ResourceFilters.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(ResourceType),
    resourceId: optionalKey(ResourceId),
    resourceName: optionalKey(Schema_String),
    resourceDeletionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceIdentifier" }),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: optionalKey(ResourceType),
    resourceId: optionalKey(ResourceId),
    resourceName: optionalKey(Schema_String),
    relationshipName: optionalKey(Schema_String),
  }).annotate({ identifier: "Relationship" }),
);

export type Relationship = typeof Relationship.Type;

export const DeleteRetentionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RetentionConfigurationName: RetentionConfigurationName,
    }),
  );

export type DeleteRetentionConfigurationRequest =
  typeof DeleteRetentionConfigurationRequest.Type;

export const DescribeRetentionConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RetentionConfigurationNames: optionalKey(
        Schema_Array(RetentionConfigurationName).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRetentionConfigurationsRequest =
  typeof DescribeRetentionConfigurationsRequest.Type;

export const RetentionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: RetentionConfigurationName,
    RetentionPeriodInDays: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
      isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
      isLessThanOrEqualTo(2557).annotate({
        expected: "a value less than or equal to 2557",
      }),
    ),
  }).annotate({ identifier: "RetentionConfiguration" }),
);

export type RetentionConfiguration = typeof RetentionConfiguration.Type;

export const DeleteServiceLinkedConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServicePrincipal: optionalKey(ServicePrincipal),
      Arn: optionalKey(AmazonResourceName),
    }),
  );

export type DeleteServiceLinkedConfigurationRecorderRequest =
  typeof DeleteServiceLinkedConfigurationRecorderRequest.Type;

export const DescribeConfigurationRecorderStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationRecorderNames: optionalKey(Schema_Array(RecorderName)),
      ServicePrincipal: optionalKey(ServicePrincipal),
      Arn: optionalKey(AmazonResourceName),
    }),
  );

export type DescribeConfigurationRecorderStatusRequest =
  typeof DescribeConfigurationRecorderStatusRequest.Type;

export const DescribeConfigurationRecordersRequest =
  DescribeConfigurationRecorderStatusRequest;

export type DescribeConfigurationRecordersRequest =
  typeof DescribeConfigurationRecordersRequest.Type;

export const DeleteStoredQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryName: QueryName,
  }),
);

export type DeleteStoredQueryRequest = typeof DeleteStoredQueryRequest.Type;

export const GetStoredQueryRequest = DeleteStoredQueryRequest;

export type GetStoredQueryRequest = typeof GetStoredQueryRequest.Type;

export const DescribeComplianceByConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleNames: optionalKey(
        Schema_Array(ConfigRuleName).check(isMinLength(0), isMaxLength(25)),
      ),
      ComplianceTypes: optionalKey(
        Schema_Array(ComplianceType).check(isMinLength(0), isMaxLength(3)),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeComplianceByConfigRuleRequest =
  typeof DescribeComplianceByConfigRuleRequest.Type;

export const GetAggregateComplianceDetailsByConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ConfigRuleName: ConfigRuleName,
      AccountId: AccountId,
      AwsRegion: AwsRegion,
      ComplianceType: optionalKey(ComplianceType),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateComplianceDetailsByConfigRuleRequest =
  typeof GetAggregateComplianceDetailsByConfigRuleRequest.Type;

export const GetComplianceDetailsByConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleName: StringWithCharLimit64,
      ComplianceTypes: optionalKey(
        Schema_Array(ComplianceType).check(isMinLength(0), isMaxLength(3)),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetComplianceDetailsByConfigRuleRequest =
  typeof GetComplianceDetailsByConfigRuleRequest.Type;

export const ConfigRuleComplianceFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRuleName: optionalKey(ConfigRuleName),
      ComplianceType: optionalKey(ComplianceType),
      AccountId: optionalKey(AccountId),
      AwsRegion: optionalKey(AwsRegion),
    }).annotate({ identifier: "ConfigRuleComplianceFilters" }),
);

export type ConfigRuleComplianceFilters =
  typeof ConfigRuleComplianceFilters.Type;

export const GetComplianceSummaryByResourceTypeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceTypes: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }),
  );

export type GetComplianceSummaryByResourceTypeRequest =
  typeof GetComplianceSummaryByResourceTypeRequest.Type;

export const GetDiscoveredResourceCountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceTypes: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type GetDiscoveredResourceCountsRequest =
  typeof GetDiscoveredResourceCountsRequest.Type;

export const PutOrganizationConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleArn: optionalKey(StringWithCharLimit256),
    }),
  );

export type PutOrganizationConfigRuleResponse =
  typeof PutOrganizationConfigRuleResponse.Type;

export const PutOrganizationConformancePackResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackArn: optionalKey(StringWithCharLimit256),
    }),
  );

export type PutOrganizationConformancePackResponse =
  typeof PutOrganizationConformancePackResponse.Type;

export const GroupedResourceCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: StringWithCharLimit256,
    ResourceCount: Schema_Number.annotate({
      format: "int64",
      default: 0,
    }).check(isInt()),
  }).annotate({ identifier: "GroupedResourceCount" }),
);

export type GroupedResourceCount = typeof GroupedResourceCount.Type;

export const StaticValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Values: Schema_Array(StringWithCharLimit256).check(
      isMinLength(0),
      isMaxLength(25),
    ),
  }).annotate({ identifier: "StaticValue" }),
);

export type StaticValue = typeof StaticValue.Type;

export const DescribeComplianceByResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceType: optionalKey(StringWithCharLimit256),
      ResourceId: optionalKey(BaseResourceId),
      ComplianceTypes: optionalKey(
        Schema_Array(ComplianceType).check(isMinLength(0), isMaxLength(3)),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeComplianceByResourceRequest =
  typeof DescribeComplianceByResourceRequest.Type;

export const Evaluation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceResourceType: StringWithCharLimit256,
    ComplianceResourceId: BaseResourceId,
    ComplianceType: ComplianceType,
    Annotation: optionalKey(StringWithCharLimit256),
    OrderingTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = typeof Evaluation.Type;

export const ExternalEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceResourceType: StringWithCharLimit256,
    ComplianceResourceId: BaseResourceId,
    ComplianceType: ComplianceType,
    Annotation: optionalKey(StringWithCharLimit256),
    OrderingTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ExternalEvaluation" }),
);

export type ExternalEvaluation = typeof ExternalEvaluation.Type;

export const DescribeConfigurationAggregatorSourcesStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      UpdateStatus: optionalKey(
        Schema_Array(AggregatedSourceStatusType).check(isMinLength(1)),
      ),
      NextToken: optionalKey(Schema_String),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigurationAggregatorSourcesStatusRequest =
  typeof DescribeConfigurationAggregatorSourcesStatusRequest.Type;

export const GetComplianceDetailsByResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceType: optionalKey(StringWithCharLimit256),
      ResourceId: optionalKey(BaseResourceId),
      ComplianceTypes: optionalKey(
        Schema_Array(ComplianceType).check(isMinLength(0), isMaxLength(3)),
      ),
      NextToken: optionalKey(Schema_String),
      ResourceEvaluationId: optionalKey(ResourceEvaluationId),
    }),
  );

export type GetComplianceDetailsByResourceRequest =
  typeof GetComplianceDetailsByResourceRequest.Type;

export const GetResourceEvaluationSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceEvaluationId: ResourceEvaluationId,
    }),
  );

export type GetResourceEvaluationSummaryRequest =
  typeof GetResourceEvaluationSummaryRequest.Type;

export const StartResourceEvaluationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceEvaluationId: optionalKey(ResourceEvaluationId),
    }),
);

export type StartResourceEvaluationResponse =
  typeof StartResourceEvaluationResponse.Type;

export const GetCustomRulePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyText: optionalKey(PolicyText),
    }),
);

export type GetCustomRulePolicyResponse =
  typeof GetCustomRulePolicyResponse.Type;

export const GetOrganizationCustomRulePolicyResponse =
  GetCustomRulePolicyResponse;

export type GetOrganizationCustomRulePolicyResponse =
  typeof GetOrganizationCustomRulePolicyResponse.Type;

export const GetResourceConfigHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceType: ResourceType,
      resourceId: ResourceId,
      laterTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      earlierTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      chronologicalOrder: optionalKey(ChronologicalOrder),
      limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(Schema_String),
    }),
);

export type GetResourceConfigHistoryRequest =
  typeof GetResourceConfigHistoryRequest.Type;

export const ResourceEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceEvaluationId: optionalKey(ResourceEvaluationId),
    EvaluationMode: optionalKey(EvaluationMode),
    EvaluationStartTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ResourceEvaluation" }),
);

export type ResourceEvaluation = typeof ResourceEvaluation.Type;

export const EvaluationModeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Mode: optionalKey(EvaluationMode),
    }).annotate({ identifier: "EvaluationModeConfiguration" }),
);

export type EvaluationModeConfiguration =
  typeof EvaluationModeConfiguration.Type;

export const EvaluationResultQualifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: optionalKey(ConfigRuleName),
    ResourceType: optionalKey(StringWithCharLimit256),
    ResourceId: optionalKey(BaseResourceId),
    EvaluationMode: optionalKey(EvaluationMode),
  }).annotate({ identifier: "EvaluationResultQualifier" }),
);

export type EvaluationResultQualifier = typeof EvaluationResultQualifier.Type;

export const PutConformancePackResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConformancePackArn: optionalKey(ConformancePackArn),
  }),
);

export type PutConformancePackResponse = typeof PutConformancePackResponse.Type;

export const RemediationExceptionResourceKey = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: optionalKey(StringWithCharLimit256),
      ResourceId: optionalKey(StringWithCharLimit1024),
    }).annotate({ identifier: "RemediationExceptionResourceKey" }),
);

export type RemediationExceptionResourceKey =
  typeof RemediationExceptionResourceKey.Type;

export const RemediationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: ConfigRuleName,
    ResourceType: StringWithCharLimit256,
    ResourceId: StringWithCharLimit1024,
    Message: optionalKey(StringWithCharLimit1024),
    ExpirationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RemediationException" }),
);

export type RemediationException = typeof RemediationException.Type;

export const PutResourceConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: ResourceTypeString,
    SchemaVersionId: SchemaVersionId,
    ResourceId: ResourceId,
    ResourceName: optionalKey(Schema_String),
    Configuration: Schema_String,
    Tags: optionalKey(Tags),
  }),
);

export type PutResourceConfigRequest = typeof PutResourceConfigRequest.Type;

export const PutStoredQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryArn: optionalKey(QueryArn),
  }),
);

export type PutStoredQueryResponse = typeof PutStoredQueryResponse.Type;

export const SelectAggregateResourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Expression: Expression,
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type SelectAggregateResourceConfigRequest =
  typeof SelectAggregateResourceConfigRequest.Type;

export const SelectResourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Expression: Expression,
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type SelectResourceConfigRequest =
  typeof SelectResourceConfigRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: Schema_Array(TagKey).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const BaseConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(Schema_String),
    accountId: optionalKey(AccountId),
    configurationItemCaptureTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    configurationItemStatus: optionalKey(ConfigurationItemStatus),
    configurationStateId: optionalKey(Schema_String),
    arn: optionalKey(Schema_String),
    resourceType: optionalKey(ResourceType),
    resourceId: optionalKey(ResourceId),
    resourceName: optionalKey(Schema_String),
    awsRegion: optionalKey(AwsRegion),
    availabilityZone: optionalKey(Schema_String),
    resourceCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    configuration: optionalKey(Schema_String),
    supplementaryConfiguration: optionalKey(SupplementaryConfiguration),
    recordingFrequency: optionalKey(RecordingFrequency),
    configurationItemDeliveryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BaseConfigurationItem" }),
);

export type BaseConfigurationItem = typeof BaseConfigurationItem.Type;

export const AggregateConformancePackComplianceFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: optionalKey(ConformancePackName),
      ComplianceType: optionalKey(ConformancePackComplianceType),
      AccountId: optionalKey(AccountId),
      AwsRegion: optionalKey(AwsRegion),
    }).annotate({ identifier: "AggregateConformancePackComplianceFilters" }),
  );

export type AggregateConformancePackComplianceFilters =
  typeof AggregateConformancePackComplianceFilters.Type;

export const ConformancePackComplianceFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleNames: optionalKey(
        Schema_Array(StringWithCharLimit64).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      ComplianceType: optionalKey(ConformancePackComplianceType),
    }).annotate({ identifier: "ConformancePackComplianceFilters" }),
  );

export type ConformancePackComplianceFilters =
  typeof ConformancePackComplianceFilters.Type;

export const ConformancePackEvaluationFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleNames: optionalKey(
        Schema_Array(StringWithCharLimit64).check(
          isMinLength(0),
          isMaxLength(10),
        ),
      ),
      ComplianceType: optionalKey(ConformancePackComplianceType),
      ResourceType: optionalKey(StringWithCharLimit256),
      ResourceIds: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(5),
        ),
      ),
    }).annotate({ identifier: "ConformancePackEvaluationFilters" }),
  );

export type ConformancePackEvaluationFilters =
  typeof ConformancePackEvaluationFilters.Type;

export const ConformancePackComplianceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackComplianceStatus: ConformancePackComplianceType,
    }).annotate({ identifier: "ConformancePackComplianceSummary" }),
  );

export type ConformancePackComplianceSummary =
  typeof ConformancePackComplianceSummary.Type;

export const AggregateConformancePackCompliance =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ComplianceType: optionalKey(ConformancePackComplianceType),
      CompliantRuleCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      NonCompliantRuleCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
      TotalRuleCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "AggregateConformancePackCompliance" }),
  );

export type AggregateConformancePackCompliance =
  typeof AggregateConformancePackCompliance.Type;

export const DescribeConfigRulesFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationMode: optionalKey(EvaluationMode),
    RuleEvaluationVisibility: optionalKey(RuleEvaluationVisibility),
  }).annotate({ identifier: "DescribeConfigRulesFilters" }),
);

export type DescribeConfigRulesFilters = typeof DescribeConfigRulesFilters.Type;

export const ConfigSnapshotDeliveryProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      deliveryFrequency: optionalKey(MaximumExecutionFrequency),
    }).annotate({ identifier: "ConfigSnapshotDeliveryProperties" }),
  );

export type ConfigSnapshotDeliveryProperties =
  typeof ConfigSnapshotDeliveryProperties.Type;

export const AggregatedSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceId: optionalKey(Schema_String),
    SourceType: optionalKey(AggregatedSourceType),
    AwsRegion: optionalKey(AwsRegion),
    LastUpdateStatus: optionalKey(AggregatedSourceStatusType),
    LastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastErrorCode: optionalKey(Schema_String),
    LastErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "AggregatedSourceStatus" }),
);

export type AggregatedSourceStatus = typeof AggregatedSourceStatus.Type;

export const ConfigurationRecorderStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(AmazonResourceName),
      name: optionalKey(Schema_String),
      lastStartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      lastStopTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      recording: optionalKey(Schema_Boolean.annotate({ default: false })),
      lastStatus: optionalKey(RecorderStatus),
      lastErrorCode: optionalKey(Schema_String),
      lastErrorMessage: optionalKey(Schema_String),
      lastStatusChangeTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      servicePrincipal: optionalKey(ServicePrincipal),
    }).annotate({ identifier: "ConfigurationRecorderStatus" }),
);

export type ConfigurationRecorderStatus =
  typeof ConfigurationRecorderStatus.Type;

export const ConformancePackRuleCompliance = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRuleName: optionalKey(ConfigRuleName),
      ComplianceType: optionalKey(ConformancePackComplianceType),
      Controls: optionalKey(
        Schema_Array(StringWithCharLimit128).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    }).annotate({ identifier: "ConformancePackRuleCompliance" }),
);

export type ConformancePackRuleCompliance =
  typeof ConformancePackRuleCompliance.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceResourceTypes: optionalKey(
      Schema_Array(StringWithCharLimit256).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
    TagKey: optionalKey(StringWithCharLimit128),
    TagValue: optionalKey(StringWithCharLimit256),
    ComplianceResourceId: optionalKey(BaseResourceId),
    ServicePrincipals: optionalKey(
      Schema_Array(StringWithCharLimit128).check(
        isMinLength(0),
        isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const DescribeConformancePacksFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Types: optionalKey(
        Schema_Array(ConformancePackType).check(isMinLength(1), isMaxLength(2)),
      ),
    }).annotate({ identifier: "DescribeConformancePacksFilters" }),
);

export type DescribeConformancePacksFilters =
  typeof DescribeConformancePacksFilters.Type;

export const ConformancePackStatusDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackId: ConformancePackId,
      ConformancePackArn: ConformancePackArn,
      ConformancePackState: ConformancePackState,
      StackArn: optionalKey(StackArn),
      ConformancePackStatusReason: optionalKey(ConformancePackStatusReason),
      LastUpdateRequestedTime: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      LastUpdateCompletedTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Type: optionalKey(ConformancePackType),
    }).annotate({ identifier: "ConformancePackStatusDetail" }),
);

export type ConformancePackStatusDetail =
  typeof ConformancePackStatusDetail.Type;

export const OrganizationConfigRuleStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
      OrganizationRuleStatus: OrganizationRuleStatus,
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
      LastUpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "OrganizationConfigRuleStatus" }),
);

export type OrganizationConfigRuleStatus =
  typeof OrganizationConfigRuleStatus.Type;

export const OrganizationConformancePackStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      Status: OrganizationResourceStatus,
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
      LastUpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "OrganizationConformancePackStatus" }),
  );

export type OrganizationConformancePackStatus =
  typeof OrganizationConformancePackStatus.Type;

export const AggregateConformancePackComplianceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ComplianceSummary: optionalKey(AggregateConformancePackComplianceCount),
      GroupName: optionalKey(StringWithCharLimit256),
    }).annotate({ identifier: "AggregateConformancePackComplianceSummary" }),
  );

export type AggregateConformancePackComplianceSummary =
  typeof AggregateConformancePackComplianceSummary.Type;

export const ComplianceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompliantResourceCount: optionalKey(ComplianceContributorCount),
    NonCompliantResourceCount: optionalKey(ComplianceContributorCount),
    ComplianceSummaryTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ComplianceSummary" }),
);

export type ComplianceSummary = typeof ComplianceSummary.Type;

export const Compliance = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ComplianceType: optionalKey(ComplianceType),
    ComplianceContributorCount: optionalKey(ComplianceContributorCount),
  }).annotate({ identifier: "Compliance" }),
);

export type Compliance = typeof Compliance.Type;

export const StatusDetailFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(AccountId),
    MemberAccountRuleStatus: optionalKey(MemberAccountRuleStatus),
  }).annotate({ identifier: "StatusDetailFilters" }),
);

export type StatusDetailFilters = typeof StatusDetailFilters.Type;

export const MemberAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: AccountId,
    ConfigRuleName: StringWithCharLimit64,
    MemberAccountRuleStatus: MemberAccountRuleStatus,
    ErrorCode: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
    LastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "MemberAccountStatus" }),
);

export type MemberAccountStatus = typeof MemberAccountStatus.Type;

export const OrganizationResourceDetailedStatusFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: optionalKey(AccountId),
      Status: optionalKey(OrganizationResourceDetailedStatus),
    }).annotate({ identifier: "OrganizationResourceDetailedStatusFilters" }),
  );

export type OrganizationResourceDetailedStatusFilters =
  typeof OrganizationResourceDetailedStatusFilters.Type;

export const OrganizationConformancePackDetailedStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AccountId: AccountId,
      ConformancePackName: StringWithCharLimit256,
      Status: OrganizationResourceDetailedStatus,
      ErrorCode: optionalKey(Schema_String),
      ErrorMessage: optionalKey(Schema_String),
      LastUpdateTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "OrganizationConformancePackDetailedStatus" }),
  );

export type OrganizationConformancePackDetailedStatus =
  typeof OrganizationConformancePackDetailedStatus.Type;

export const EvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ResourceEvaluationStatus,
    FailureReason: optionalKey(StringWithCharLimit1024),
  }).annotate({ identifier: "EvaluationStatus" }),
);

export type EvaluationStatus = typeof EvaluationStatus.Type;

export const EvaluationContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationContextIdentifier: optionalKey(EvaluationContextIdentifier),
  }).annotate({ identifier: "EvaluationContext" }),
);

export type EvaluationContext = typeof EvaluationContext.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: BaseResourceId,
    ResourceType: StringWithCharLimit256,
    ResourceConfiguration: ResourceConfiguration,
    ResourceConfigurationSchemaType: optionalKey(
      ResourceConfigurationSchemaType,
    ),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const StoredQueryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryId: QueryId,
    QueryArn: QueryArn,
    QueryName: QueryName,
    Description: optionalKey(QueryDescription),
  }).annotate({ identifier: "StoredQueryMetadata" }),
);

export type StoredQueryMetadata = typeof StoredQueryMetadata.Type;

export const StoredQuery = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    QueryId: optionalKey(QueryId),
    QueryArn: optionalKey(QueryArn),
    QueryName: QueryName,
    Description: optionalKey(QueryDescription),
    Expression: optionalKey(QueryExpression),
  }).annotate({ identifier: "StoredQuery" }),
);

export type StoredQuery = typeof StoredQuery.Type;

export const ConfigurationRecorderFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filterName: optionalKey(ConfigurationRecorderFilterName),
      filterValue: optionalKey(Schema_Array(ConfigurationRecorderFilterValue)),
    }).annotate({ identifier: "ConfigurationRecorderFilter" }),
);

export type ConfigurationRecorderFilter =
  typeof ConfigurationRecorderFilter.Type;

export const ConfigurationRecorderSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: AmazonResourceName,
      name: RecorderName,
      servicePrincipal: optionalKey(ServicePrincipal),
      recordingScope: RecordingScope,
      provider: optionalKey(Provider),
    }).annotate({ identifier: "ConfigurationRecorderSummary" }),
);

export type ConfigurationRecorderSummary =
  typeof ConfigurationRecorderSummary.Type;

export const ConnectorFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterName: optionalKey(ConnectorFilterName),
    filterValues: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(10)),
    ),
  }).annotate({ identifier: "ConnectorFilter" }),
);

export type ConnectorFilter = typeof ConnectorFilter.Type;

export const ConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: AmazonResourceName,
    name: ConnectorName,
    provider: Provider,
    tenantIdentifier: optionalKey(AzureTenantIdentifier),
    gcpOrganizationId: optionalKey(GcpOrganizationId),
    serviceAccountEmail: optionalKey(GcpServiceAccountEmail),
    createdTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ConnectorSummary" }),
);

export type ConnectorSummary = typeof ConnectorSummary.Type;

export const ResourceEvaluationFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationMode: optionalKey(EvaluationMode),
    TimeWindow: optionalKey(TimeWindow),
    EvaluationContextIdentifier: optionalKey(EvaluationContextIdentifier),
  }).annotate({ identifier: "ResourceEvaluationFilters" }),
);

export type ResourceEvaluationFilters = typeof ResourceEvaluationFilters.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(TagKey),
    Value: optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ConformancePackScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagKey: TagKey,
    TagValue: optionalKey(TagValue),
  }).annotate({ identifier: "ConformancePackScope" }),
);

export type ConformancePackScope = typeof ConformancePackScope.Type;

export const ConformancePackInputParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterName: ParameterName,
      ParameterValue: ParameterValue,
    }).annotate({ identifier: "ConformancePackInputParameter" }),
);

export type ConformancePackInputParameter =
  typeof ConformancePackInputParameter.Type;

export const TemplateSSMDocumentDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DocumentName: SSMDocumentName,
    DocumentVersion: optionalKey(SSMDocumentVersion),
  }).annotate({ identifier: "TemplateSSMDocumentDetails" }),
);

export type TemplateSSMDocumentDetails = typeof TemplateSSMDocumentDetails.Type;

export const ConformancePackSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceIdentifier: ConformancePackSourceIdentifier,
  }).annotate({ identifier: "ConformancePackSource" }),
);

export type ConformancePackSource = typeof ConformancePackSource.Type;

export const OrganizationManagedRuleMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Description: optionalKey(StringWithCharLimit256Min0),
      RuleIdentifier: StringWithCharLimit256,
      InputParameters: optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      ResourceIdScope: optionalKey(StringWithCharLimit768),
      TagKeyScope: optionalKey(StringWithCharLimit128),
      TagValueScope: optionalKey(StringWithCharLimit256),
    }).annotate({ identifier: "OrganizationManagedRuleMetadata" }),
);

export type OrganizationManagedRuleMetadata =
  typeof OrganizationManagedRuleMetadata.Type;

export const OrganizationCustomRuleMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Description: optionalKey(StringWithCharLimit256Min0),
      LambdaFunctionArn: StringWithCharLimit256,
      OrganizationConfigRuleTriggerTypes: Schema_Array(
        OrganizationConfigRuleTriggerType,
      ),
      InputParameters: optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      ResourceIdScope: optionalKey(StringWithCharLimit768),
      TagKeyScope: optionalKey(StringWithCharLimit128),
      TagValueScope: optionalKey(StringWithCharLimit256),
    }).annotate({ identifier: "OrganizationCustomRuleMetadata" }),
);

export type OrganizationCustomRuleMetadata =
  typeof OrganizationCustomRuleMetadata.Type;

export const OrganizationCustomPolicyRuleMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Description: optionalKey(StringWithCharLimit256Min0),
      OrganizationConfigRuleTriggerTypes: optionalKey(
        Schema_Array(OrganizationConfigRuleTriggerTypeNoSN),
      ),
      InputParameters: optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      ResourceIdScope: optionalKey(StringWithCharLimit768),
      TagKeyScope: optionalKey(StringWithCharLimit128),
      TagValueScope: optionalKey(StringWithCharLimit256),
      PolicyRuntime: PolicyRuntime,
      PolicyText: PolicyText,
      DebugLogDeliveryAccounts: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(1000)),
      ),
    }).annotate({ identifier: "OrganizationCustomPolicyRuleMetadata" }),
  );

export type OrganizationCustomPolicyRuleMetadata =
  typeof OrganizationCustomPolicyRuleMetadata.Type;

export const OrganizationCustomPolicyRuleMetadataNoPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Description: optionalKey(StringWithCharLimit256Min0),
      OrganizationConfigRuleTriggerTypes: optionalKey(
        Schema_Array(OrganizationConfigRuleTriggerTypeNoSN),
      ),
      InputParameters: optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: optionalKey(
        Schema_Array(StringWithCharLimit256).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      ResourceIdScope: optionalKey(StringWithCharLimit768),
      TagKeyScope: optionalKey(StringWithCharLimit128),
      TagValueScope: optionalKey(StringWithCharLimit256),
      PolicyRuntime: optionalKey(PolicyRuntime),
      DebugLogDeliveryAccounts: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(1000)),
      ),
    }).annotate({ identifier: "OrganizationCustomPolicyRuleMetadataNoPolicy" }),
  );

export type OrganizationCustomPolicyRuleMetadataNoPolicy =
  typeof OrganizationCustomPolicyRuleMetadataNoPolicy.Type;

export const CustomPolicyDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyRuntime: PolicyRuntime,
    PolicyText: PolicyText,
    EnableDebugLogDelivery: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "CustomPolicyDetails" }),
);

export type CustomPolicyDetails = typeof CustomPolicyDetails.Type;

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeType: ScopeType,
    scopeValues: optionalKey(Schema_Array(ScopeValue)),
    allRegions: Schema_Boolean.annotate({ default: false }),
    includedRegions: optionalKey(
      Schema_Array(ThirdPartyCloudRegion).check(
        isMinLength(0),
        isMaxLength(200),
      ),
    ),
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = typeof ScopeConfiguration.Type;

export const QueryInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SelectFields: optionalKey(Schema_Array(FieldInfo)),
  }).annotate({ identifier: "QueryInfo" }),
);

export type QueryInfo = typeof QueryInfo.Type;

export const ConfigExportDeliveryInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastStatus: optionalKey(DeliveryStatus),
    lastErrorCode: optionalKey(Schema_String),
    lastErrorMessage: optionalKey(Schema_String),
    lastAttemptTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastSuccessfulTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    nextDeliveryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConfigExportDeliveryInfo" }),
);

export type ConfigExportDeliveryInfo = typeof ConfigExportDeliveryInfo.Type;

export const ConfigStreamDeliveryInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lastStatus: optionalKey(DeliveryStatus),
    lastErrorCode: optionalKey(Schema_String),
    lastErrorMessage: optionalKey(Schema_String),
    lastStatusChangeTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConfigStreamDeliveryInfo" }),
);

export type ConfigStreamDeliveryInfo = typeof ConfigStreamDeliveryInfo.Type;

export const ExecutionControls = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SsmControls: optionalKey(SsmControls),
  }).annotate({ identifier: "ExecutionControls" }),
);

export type ExecutionControls = typeof ExecutionControls.Type;

export const RemediationExecutionStep = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    State: optionalKey(RemediationExecutionStepState),
    ErrorMessage: optionalKey(Schema_String),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    StopTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RemediationExecutionStep" }),
);

export type RemediationExecutionStep = typeof RemediationExecutionStep.Type;

export const AggregatorFilterResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Type: optionalKey(AggregatorFilterType),
      Value: optionalKey(Schema_Array(ResourceTypeValue)),
    }).annotate({ identifier: "AggregatorFilterResourceType" }),
);

export type AggregatorFilterResourceType =
  typeof AggregatorFilterResourceType.Type;

export const AggregatorFilterServicePrincipal =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Type: optionalKey(AggregatorFilterType),
      Value: optionalKey(Schema_Array(ServicePrincipalValue)),
    }).annotate({ identifier: "AggregatorFilterServicePrincipal" }),
  );

export type AggregatorFilterServicePrincipal =
  typeof AggregatorFilterServicePrincipal.Type;

export const AzureConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tenantIdentifier: AzureTenantIdentifier,
      clientIdentifier: AzureClientIdentifier,
    }).annotate({ identifier: "AzureConnectorConfiguration" }),
);

export type AzureConnectorConfiguration =
  typeof AzureConnectorConfiguration.Type;

export const GcpConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gcpOrganizationId: optionalKey(GcpOrganizationId),
    serviceAccountEmail: GcpServiceAccountEmail,
    workloadIdentityPoolProvider: GcpWorkloadIdentityPoolProvider,
  }).annotate({ identifier: "GcpConnectorConfiguration" }),
);

export type GcpConnectorConfiguration = typeof GcpConnectorConfiguration.Type;

export const RecordingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    useOnly: optionalKey(RecordingStrategyType),
  }).annotate({ identifier: "RecordingStrategy" }),
);

export type RecordingStrategy = typeof RecordingStrategy.Type;

export const RecordingModeOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(Description),
    resourceTypes: Schema_Array(ResourceType),
    recordingFrequency: RecordingFrequency,
  }).annotate({ identifier: "RecordingModeOverride" }),
);

export type RecordingModeOverride = typeof RecordingModeOverride.Type;

export const SourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSource: optionalKey(EventSource),
    MessageType: optionalKey(MessageType),
    MaximumExecutionFrequency: optionalKey(MaximumExecutionFrequency),
  }).annotate({ identifier: "SourceDetail" }),
);

export type SourceDetail = typeof SourceDetail.Type;

export const ResourceValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: ResourceValueType,
  }).annotate({ identifier: "ResourceValue" }),
);

export type ResourceValue = typeof ResourceValue.Type;

export const GetDiscoveredResourceCountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      totalDiscoveredResources: optionalKey(
        Schema_Number.annotate({ format: "int64", default: 0 }).check(isInt()),
      ),
      resourceCounts: optionalKey(Schema_Array(ResourceCount)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type GetDiscoveredResourceCountsResponse =
  typeof GetDiscoveredResourceCountsResponse.Type;

export const DescribeAggregationAuthorizationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregationAuthorizations: optionalKey(
        Schema_Array(AggregationAuthorization),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAggregationAuthorizationsResponse =
  typeof DescribeAggregationAuthorizationsResponse.Type;

export const PutAggregationAuthorizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregationAuthorization: optionalKey(AggregationAuthorization),
    }),
  );

export type PutAggregationAuthorizationResponse =
  typeof PutAggregationAuthorizationResponse.Type;

export const DescribePendingAggregationRequestsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PendingAggregationRequests: optionalKey(
        Schema_Array(PendingAggregationRequest),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribePendingAggregationRequestsResponse =
  typeof DescribePendingAggregationRequestsResponse.Type;

export const GetAggregateConfigRuleComplianceSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: optionalKey(ConfigRuleComplianceSummaryFilters),
      GroupByKey: optionalKey(ConfigRuleComplianceSummaryGroupKey),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateConfigRuleComplianceSummaryRequest =
  typeof GetAggregateConfigRuleComplianceSummaryRequest.Type;

export const GetAggregateConformancePackComplianceSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: optionalKey(AggregateConformancePackComplianceSummaryFilters),
      GroupByKey: optionalKey(
        AggregateConformancePackComplianceSummaryGroupKey,
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateConformancePackComplianceSummaryRequest =
  typeof GetAggregateConformancePackComplianceSummaryRequest.Type;

export const GetAggregateDiscoveredResourceCountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: optionalKey(ResourceCountFilters),
      GroupByKey: optionalKey(ResourceCountGroupKey),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateDiscoveredResourceCountsRequest =
  typeof GetAggregateDiscoveredResourceCountsRequest.Type;

export const DescribeConfigRuleEvaluationStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRulesEvaluationStatus: optionalKey(
        Schema_Array(ConfigRuleEvaluationStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConfigRuleEvaluationStatusResponse =
  typeof DescribeConfigRuleEvaluationStatusResponse.Type;

export const ListConformancePackComplianceScoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(ConformancePackComplianceScoresFilters),
      SortOrder: optionalKey(SortOrder),
      SortBy: optionalKey(SortBy),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListConformancePackComplianceScoresRequest =
  typeof ListConformancePackComplianceScoresRequest.Type;

export const ListConformancePackComplianceScoresResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ConformancePackComplianceScores: Schema_Array(
        ConformancePackComplianceScore,
      ),
    }),
  );

export type ListConformancePackComplianceScoresResponse =
  typeof ListConformancePackComplianceScoresResponse.Type;

export const BatchGetAggregateResourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ResourceIdentifiers: Schema_Array(AggregateResourceIdentifier).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
  );

export type BatchGetAggregateResourceConfigRequest =
  typeof BatchGetAggregateResourceConfigRequest.Type;

export const GetAggregateResourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ResourceIdentifier: AggregateResourceIdentifier,
    }),
  );

export type GetAggregateResourceConfigRequest =
  typeof GetAggregateResourceConfigRequest.Type;

export const ListAggregateDiscoveredResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceIdentifiers: optionalKey(
        Schema_Array(AggregateResourceIdentifier),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAggregateDiscoveredResourcesResponse =
  typeof ListAggregateDiscoveredResourcesResponse.Type;

export const BatchGetResourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceKeys: Schema_Array(ResourceKey).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
);

export type BatchGetResourceConfigRequest =
  typeof BatchGetResourceConfigRequest.Type;

export const DescribeRemediationExecutionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: optionalKey(
        Schema_Array(ResourceKey).check(isMinLength(1), isMaxLength(100)),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRemediationExecutionStatusRequest =
  typeof DescribeRemediationExecutionStatusRequest.Type;

export const StartRemediationExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema_Array(ResourceKey).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
  );

export type StartRemediationExecutionRequest =
  typeof StartRemediationExecutionRequest.Type;

export const StartRemediationExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailureMessage: optionalKey(Schema_String),
      FailedItems: optionalKey(
        Schema_Array(ResourceKey).check(isMinLength(1), isMaxLength(100)),
      ),
    }),
  );

export type StartRemediationExecutionResponse =
  typeof StartRemediationExecutionResponse.Type;

export const ListAggregateDiscoveredResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ResourceType: ResourceType,
      Filters: optionalKey(ResourceFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAggregateDiscoveredResourcesRequest =
  typeof ListAggregateDiscoveredResourcesRequest.Type;

export const ListDiscoveredResourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceIdentifiers: optionalKey(Schema_Array(ResourceIdentifier)),
      nextToken: optionalKey(Schema_String),
    }),
);

export type ListDiscoveredResourcesResponse =
  typeof ListDiscoveredResourcesResponse.Type;

export const ConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(Schema_String),
    accountId: optionalKey(AccountId),
    configurationItemCaptureTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    configurationItemStatus: optionalKey(ConfigurationItemStatus),
    configurationStateId: optionalKey(Schema_String),
    configurationItemMD5Hash: optionalKey(Schema_String),
    arn: optionalKey(Schema_String),
    resourceType: optionalKey(ResourceType),
    resourceId: optionalKey(ResourceId),
    resourceName: optionalKey(Schema_String),
    awsRegion: optionalKey(AwsRegion),
    availabilityZone: optionalKey(Schema_String),
    resourceCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    tags: optionalKey(Tags),
    relatedEvents: optionalKey(Schema_Array(Schema_String)),
    relationships: optionalKey(Schema_Array(Relationship)),
    configuration: optionalKey(Schema_String),
    supplementaryConfiguration: optionalKey(SupplementaryConfiguration),
    recordingFrequency: optionalKey(RecordingFrequency),
    configurationItemDeliveryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ConfigurationItem" }),
);

export type ConfigurationItem = typeof ConfigurationItem.Type;

export const DescribeRetentionConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RetentionConfigurations: optionalKey(
        Schema_Array(RetentionConfiguration),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRetentionConfigurationsResponse =
  typeof DescribeRetentionConfigurationsResponse.Type;

export const PutRetentionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RetentionConfiguration: optionalKey(RetentionConfiguration),
    }),
  );

export type PutRetentionConfigurationResponse =
  typeof PutRetentionConfigurationResponse.Type;

export const DescribeAggregateComplianceByConfigRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: optionalKey(ConfigRuleComplianceFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAggregateComplianceByConfigRulesRequest =
  typeof DescribeAggregateComplianceByConfigRulesRequest.Type;

export const GetAggregateDiscoveredResourceCountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TotalDiscoveredResources: Schema_Number.annotate({
        format: "int64",
        default: 0,
      }).check(isInt()),
      GroupByKey: optionalKey(StringWithCharLimit256),
      GroupedResourceCounts: optionalKey(Schema_Array(GroupedResourceCount)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateDiscoveredResourceCountsResponse =
  typeof GetAggregateDiscoveredResourceCountsResponse.Type;

export const PutEvaluationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Evaluations: optionalKey(
      Schema_Array(Evaluation).check(isMinLength(0), isMaxLength(100)),
    ),
    ResultToken: Schema_String,
    TestMode: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type PutEvaluationsRequest = typeof PutEvaluationsRequest.Type;

export const PutEvaluationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedEvaluations: optionalKey(
      Schema_Array(Evaluation).check(isMinLength(0), isMaxLength(100)),
    ),
  }),
);

export type PutEvaluationsResponse = typeof PutEvaluationsResponse.Type;

export const PutExternalEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ExternalEvaluation: ExternalEvaluation,
    }),
);

export type PutExternalEvaluationRequest =
  typeof PutExternalEvaluationRequest.Type;

export const ListResourceEvaluationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceEvaluations: optionalKey(Schema_Array(ResourceEvaluation)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListResourceEvaluationsResponse =
  typeof ListResourceEvaluationsResponse.Type;

export const EvaluationResultIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationResultQualifier: optionalKey(EvaluationResultQualifier),
    OrderingTimestamp: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ResourceEvaluationId: optionalKey(ResourceEvaluationId),
  }).annotate({ identifier: "EvaluationResultIdentifier" }),
);

export type EvaluationResultIdentifier = typeof EvaluationResultIdentifier.Type;

export const DeleteRemediationExceptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema_Array(RemediationExceptionResourceKey).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
  );

export type DeleteRemediationExceptionsRequest =
  typeof DeleteRemediationExceptionsRequest.Type;

export const DescribeRemediationExceptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: optionalKey(
        Schema_Array(RemediationExceptionResourceKey).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRemediationExceptionsRequest =
  typeof DescribeRemediationExceptionsRequest.Type;

export const PutRemediationExceptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema_Array(RemediationExceptionResourceKey).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      Message: optionalKey(StringWithCharLimit1024),
      ExpirationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type PutRemediationExceptionsRequest =
  typeof PutRemediationExceptionsRequest.Type;

export const FailedDeleteRemediationExceptionsBatch =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailureMessage: optionalKey(Schema_String),
      FailedItems: optionalKey(
        Schema_Array(RemediationExceptionResourceKey).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
    }).annotate({ identifier: "FailedDeleteRemediationExceptionsBatch" }),
  );

export type FailedDeleteRemediationExceptionsBatch =
  typeof FailedDeleteRemediationExceptionsBatch.Type;

export const DescribeRemediationExceptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RemediationExceptions: optionalKey(
        Schema_Array(RemediationException).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRemediationExceptionsResponse =
  typeof DescribeRemediationExceptionsResponse.Type;

export const FailedRemediationExceptionBatch = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      FailureMessage: optionalKey(Schema_String),
      FailedItems: optionalKey(
        Schema_Array(RemediationException).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
    }).annotate({ identifier: "FailedRemediationExceptionBatch" }),
);

export type FailedRemediationExceptionBatch =
  typeof FailedRemediationExceptionBatch.Type;

export const BatchGetAggregateResourceConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BaseConfigurationItems: optionalKey(Schema_Array(BaseConfigurationItem)),
      UnprocessedResourceIdentifiers: optionalKey(
        Schema_Array(AggregateResourceIdentifier),
      ),
    }),
  );

export type BatchGetAggregateResourceConfigResponse =
  typeof BatchGetAggregateResourceConfigResponse.Type;

export const BatchGetResourceConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      baseConfigurationItems: optionalKey(Schema_Array(BaseConfigurationItem)),
      unprocessedResourceKeys: optionalKey(
        Schema_Array(ResourceKey).check(isMinLength(1), isMaxLength(100)),
      ),
    }),
);

export type BatchGetResourceConfigResponse =
  typeof BatchGetResourceConfigResponse.Type;

export const DescribeAggregateComplianceByConformancePacksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: optionalKey(AggregateConformancePackComplianceFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAggregateComplianceByConformancePacksRequest =
  typeof DescribeAggregateComplianceByConformancePacksRequest.Type;

export const DescribeConformancePackComplianceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: ConformancePackName,
      Filters: optionalKey(ConformancePackComplianceFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConformancePackComplianceRequest =
  typeof DescribeConformancePackComplianceRequest.Type;

export const GetConformancePackComplianceDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: ConformancePackName,
      Filters: optionalKey(ConformancePackEvaluationFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetConformancePackComplianceDetailsRequest =
  typeof GetConformancePackComplianceDetailsRequest.Type;

export const GetConformancePackComplianceSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackComplianceSummaryList: optionalKey(
        Schema_Array(ConformancePackComplianceSummary).check(
          isMinLength(1),
          isMaxLength(5),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetConformancePackComplianceSummaryResponse =
  typeof GetConformancePackComplianceSummaryResponse.Type;

export const AggregateComplianceByConformancePack =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: optionalKey(ConformancePackName),
      Compliance: optionalKey(AggregateConformancePackCompliance),
      AccountId: optionalKey(AccountId),
      AwsRegion: optionalKey(AwsRegion),
    }).annotate({ identifier: "AggregateComplianceByConformancePack" }),
  );

export type AggregateComplianceByConformancePack =
  typeof AggregateComplianceByConformancePack.Type;

export const DescribeConfigRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleNames: optionalKey(
      Schema_Array(ConfigRuleName).check(isMinLength(0), isMaxLength(25)),
    ),
    Filters: optionalKey(DescribeConfigRulesFilters),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeConfigRulesRequest = typeof DescribeConfigRulesRequest.Type;

export const DeliveryChannel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(ChannelName),
    s3BucketName: optionalKey(Schema_String),
    s3KeyPrefix: optionalKey(Schema_String),
    s3KmsKeyArn: optionalKey(Schema_String),
    snsTopicARN: optionalKey(Schema_String),
    configSnapshotDeliveryProperties: optionalKey(
      ConfigSnapshotDeliveryProperties,
    ),
  }).annotate({ identifier: "DeliveryChannel" }),
);

export type DeliveryChannel = typeof DeliveryChannel.Type;

export const DescribeConfigurationAggregatorSourcesStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregatedSourceStatusList: optionalKey(
        Schema_Array(AggregatedSourceStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConfigurationAggregatorSourcesStatusResponse =
  typeof DescribeConfigurationAggregatorSourcesStatusResponse.Type;

export const DescribeConfigurationRecorderStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationRecordersStatus: optionalKey(
        Schema_Array(ConfigurationRecorderStatus),
      ),
    }),
  );

export type DescribeConfigurationRecorderStatusResponse =
  typeof DescribeConfigurationRecorderStatusResponse.Type;

export const DescribeConformancePackComplianceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackRuleComplianceList: Schema_Array(
        ConformancePackRuleCompliance,
      ).check(isMinLength(0), isMaxLength(1000)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConformancePackComplianceResponse =
  typeof DescribeConformancePackComplianceResponse.Type;

export const DescribeConformancePackStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackNames: optionalKey(
        Schema_Array(ConformancePackName).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      Filters: optionalKey(DescribeConformancePacksFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConformancePackStatusRequest =
  typeof DescribeConformancePackStatusRequest.Type;

export const DescribeConformancePacksRequest =
  DescribeConformancePackStatusRequest;

export type DescribeConformancePacksRequest =
  typeof DescribeConformancePacksRequest.Type;

export const DescribeConformancePackStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackStatusDetails: optionalKey(
        Schema_Array(ConformancePackStatusDetail).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConformancePackStatusResponse =
  typeof DescribeConformancePackStatusResponse.Type;

export const DescribeOrganizationConfigRuleStatusesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleStatuses: optionalKey(
        Schema_Array(OrganizationConfigRuleStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeOrganizationConfigRuleStatusesResponse =
  typeof DescribeOrganizationConfigRuleStatusesResponse.Type;

export const DescribeOrganizationConformancePackStatusesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackStatuses: optionalKey(
        Schema_Array(OrganizationConformancePackStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeOrganizationConformancePackStatusesResponse =
  typeof DescribeOrganizationConformancePackStatusesResponse.Type;

export const GetAggregateConformancePackComplianceSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregateConformancePackComplianceSummaries: optionalKey(
        Schema_Array(AggregateConformancePackComplianceSummary),
      ),
      GroupByKey: optionalKey(StringWithCharLimit256),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateConformancePackComplianceSummaryResponse =
  typeof GetAggregateConformancePackComplianceSummaryResponse.Type;

export const GetComplianceSummaryByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ComplianceSummary: optionalKey(ComplianceSummary),
    }),
  );

export type GetComplianceSummaryByConfigRuleResponse =
  typeof GetComplianceSummaryByConfigRuleResponse.Type;

export const AggregateComplianceCount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: optionalKey(StringWithCharLimit256),
    ComplianceSummary: optionalKey(ComplianceSummary),
  }).annotate({ identifier: "AggregateComplianceCount" }),
);

export type AggregateComplianceCount = typeof AggregateComplianceCount.Type;

export const ComplianceSummaryByResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceType: optionalKey(StringWithCharLimit256),
      ComplianceSummary: optionalKey(ComplianceSummary),
    }).annotate({ identifier: "ComplianceSummaryByResourceType" }),
);

export type ComplianceSummaryByResourceType =
  typeof ComplianceSummaryByResourceType.Type;

export const AggregateComplianceByConfigRule = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRuleName: optionalKey(ConfigRuleName),
      Compliance: optionalKey(Compliance),
      AccountId: optionalKey(AccountId),
      AwsRegion: optionalKey(AwsRegion),
    }).annotate({ identifier: "AggregateComplianceByConfigRule" }),
);

export type AggregateComplianceByConfigRule =
  typeof AggregateComplianceByConfigRule.Type;

export const ComplianceByConfigRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: optionalKey(StringWithCharLimit64),
    Compliance: optionalKey(Compliance),
  }).annotate({ identifier: "ComplianceByConfigRule" }),
);

export type ComplianceByConfigRule = typeof ComplianceByConfigRule.Type;

export const ComplianceByResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(StringWithCharLimit256),
    ResourceId: optionalKey(BaseResourceId),
    Compliance: optionalKey(Compliance),
  }).annotate({ identifier: "ComplianceByResource" }),
);

export type ComplianceByResource = typeof ComplianceByResource.Type;

export const GetOrganizationConfigRuleDetailedStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
      Filters: optionalKey(StatusDetailFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetOrganizationConfigRuleDetailedStatusRequest =
  typeof GetOrganizationConfigRuleDetailedStatusRequest.Type;

export const GetOrganizationConfigRuleDetailedStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleDetailedStatus: optionalKey(
        Schema_Array(MemberAccountStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetOrganizationConfigRuleDetailedStatusResponse =
  typeof GetOrganizationConfigRuleDetailedStatusResponse.Type;

export const GetOrganizationConformancePackDetailedStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      Filters: optionalKey(OrganizationResourceDetailedStatusFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetOrganizationConformancePackDetailedStatusRequest =
  typeof GetOrganizationConformancePackDetailedStatusRequest.Type;

export const GetOrganizationConformancePackDetailedStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackDetailedStatuses: optionalKey(
        Schema_Array(OrganizationConformancePackDetailedStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetOrganizationConformancePackDetailedStatusResponse =
  typeof GetOrganizationConformancePackDetailedStatusResponse.Type;

export const GetResourceEvaluationSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceEvaluationId: optionalKey(ResourceEvaluationId),
      EvaluationMode: optionalKey(EvaluationMode),
      EvaluationStatus: optionalKey(EvaluationStatus),
      EvaluationStartTimestamp: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Compliance: optionalKey(ComplianceType),
      EvaluationContext: optionalKey(EvaluationContext),
      ResourceDetails: optionalKey(ResourceDetails),
    }),
  );

export type GetResourceEvaluationSummaryResponse =
  typeof GetResourceEvaluationSummaryResponse.Type;

export const StartResourceEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceDetails: ResourceDetails,
      EvaluationContext: optionalKey(EvaluationContext),
      EvaluationMode: EvaluationMode,
      EvaluationTimeout: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
      ClientToken: optionalKey(ClientToken),
    }),
);

export type StartResourceEvaluationRequest =
  typeof StartResourceEvaluationRequest.Type;

export const ListStoredQueriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StoredQueryMetadata: optionalKey(Schema_Array(StoredQueryMetadata)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListStoredQueriesResponse = typeof ListStoredQueriesResponse.Type;

export const GetStoredQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StoredQuery: optionalKey(StoredQuery),
  }),
);

export type GetStoredQueryResponse = typeof GetStoredQueryResponse.Type;

export const ListConfigurationRecordersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(ConfigurationRecorderFilter)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListConfigurationRecordersRequest =
  typeof ListConfigurationRecordersRequest.Type;

export const ListConfigurationRecordersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationRecorderSummaries: Schema_Array(
        ConfigurationRecorderSummary,
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListConfigurationRecordersResponse =
  typeof ListConfigurationRecordersResponse.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: optionalKey(Schema_String),
    Filters: optionalKey(
      Schema_Array(ConnectorFilter).check(isMinLength(0), isMaxLength(5)),
    ),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListConnectorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorSummaries: Schema_Array(ConnectorSummary).check(
      isMinLength(0),
      isMaxLength(100),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListConnectorsResponse = typeof ListConnectorsResponse.Type;

export const ListResourceEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(ResourceEvaluationFilters),
      Limit: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          isInt(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListResourceEvaluationsRequest =
  typeof ListResourceEvaluationsRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const PutAggregationAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthorizedAccountId: AccountId,
      AuthorizedAwsRegion: AwsRegion,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type PutAggregationAuthorizationRequest =
  typeof PutAggregationAuthorizationRequest.Type;

export const PutServiceLinkedConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServicePrincipal: ServicePrincipal,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type PutServiceLinkedConfigurationRecorderRequest =
  typeof PutServiceLinkedConfigurationRecorderRequest.Type;

export const PutStoredQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    StoredQuery: StoredQuery,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type PutStoredQueryRequest = typeof PutStoredQueryRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: AmazonResourceName,
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PutOrganizationConformancePackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      TemplateS3Uri: optionalKey(TemplateS3Uri),
      TemplateBody: optionalKey(TemplateBody),
      DeliveryS3Bucket: optionalKey(DeliveryS3Bucket),
      DeliveryS3KeyPrefix: optionalKey(DeliveryS3KeyPrefix),
      ConformancePackInputParameters: optionalKey(
        Schema_Array(ConformancePackInputParameter).check(
          isMinLength(0),
          isMaxLength(330),
        ),
      ),
      ExcludedAccounts: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(1000)),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type PutOrganizationConformancePackRequest =
  typeof PutOrganizationConformancePackRequest.Type;

export const OrganizationConformancePack = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      OrganizationConformancePackArn: StringWithCharLimit256,
      DeliveryS3Bucket: optionalKey(DeliveryS3Bucket),
      DeliveryS3KeyPrefix: optionalKey(DeliveryS3KeyPrefix),
      ConformancePackInputParameters: optionalKey(
        Schema_Array(ConformancePackInputParameter).check(
          isMinLength(0),
          isMaxLength(330),
        ),
      ),
      ExcludedAccounts: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(1000)),
      ),
      LastUpdateTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "OrganizationConformancePack" }),
);

export type OrganizationConformancePack =
  typeof OrganizationConformancePack.Type;

export const PutConformancePackRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConformancePackName: ConformancePackName,
    TemplateS3Uri: optionalKey(TemplateS3Uri),
    TemplateBody: optionalKey(TemplateBody),
    DeliveryS3Bucket: optionalKey(DeliveryS3Bucket),
    DeliveryS3KeyPrefix: optionalKey(DeliveryS3KeyPrefix),
    ConformancePackInputParameters: optionalKey(
      Schema_Array(ConformancePackInputParameter).check(
        isMinLength(0),
        isMaxLength(330),
      ),
    ),
    TemplateSSMDocumentDetails: optionalKey(TemplateSSMDocumentDetails),
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
    Source: optionalKey(ConformancePackSource),
    Scope: optionalKey(ConformancePackScope),
  }),
);

export type PutConformancePackRequest = typeof PutConformancePackRequest.Type;

export const ConformancePackDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConformancePackName: ConformancePackName,
    ConformancePackArn: ConformancePackArn,
    ConformancePackId: ConformancePackId,
    DeliveryS3Bucket: optionalKey(DeliveryS3Bucket),
    DeliveryS3KeyPrefix: optionalKey(DeliveryS3KeyPrefix),
    ConformancePackInputParameters: optionalKey(
      Schema_Array(ConformancePackInputParameter).check(
        isMinLength(0),
        isMaxLength(330),
      ),
    ),
    LastUpdateRequestedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(StringWithCharLimit256),
    TemplateSSMDocumentDetails: optionalKey(TemplateSSMDocumentDetails),
    Type: optionalKey(ConformancePackType),
    Source: optionalKey(ConformancePackSource),
    Scope: optionalKey(ConformancePackScope),
  }).annotate({ identifier: "ConformancePackDetail" }),
);

export type ConformancePackDetail = typeof ConformancePackDetail.Type;

export const PutOrganizationConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
      OrganizationManagedRuleMetadata: optionalKey(
        OrganizationManagedRuleMetadata,
      ),
      OrganizationCustomRuleMetadata: optionalKey(
        OrganizationCustomRuleMetadata,
      ),
      ExcludedAccounts: optionalKey(
        Schema_Array(AccountId).check(isMinLength(0), isMaxLength(1000)),
      ),
      OrganizationCustomPolicyRuleMetadata: optionalKey(
        OrganizationCustomPolicyRuleMetadata,
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type PutOrganizationConfigRuleRequest =
  typeof PutOrganizationConfigRuleRequest.Type;

export const OrganizationConfigRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OrganizationConfigRuleName: OrganizationConfigRuleName,
    OrganizationConfigRuleArn: StringWithCharLimit256,
    OrganizationManagedRuleMetadata: optionalKey(
      OrganizationManagedRuleMetadata,
    ),
    OrganizationCustomRuleMetadata: optionalKey(OrganizationCustomRuleMetadata),
    ExcludedAccounts: optionalKey(
      Schema_Array(AccountId).check(isMinLength(0), isMaxLength(1000)),
    ),
    LastUpdateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OrganizationCustomPolicyRuleMetadata: optionalKey(
      OrganizationCustomPolicyRuleMetadataNoPolicy,
    ),
  }).annotate({ identifier: "OrganizationConfigRule" }),
);

export type OrganizationConfigRule = typeof OrganizationConfigRule.Type;

export const PutThirdPartyServiceLinkedConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServicePrincipal: ServicePrincipal,
      ConnectorArn: AmazonResourceName,
      ScopeConfiguration: ScopeConfiguration,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
  );

export type PutThirdPartyServiceLinkedConfigurationRecorderRequest =
  typeof PutThirdPartyServiceLinkedConfigurationRecorderRequest.Type;

export const SelectAggregateResourceConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Results: optionalKey(Schema_Array(Schema_String)),
      QueryInfo: optionalKey(QueryInfo),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type SelectAggregateResourceConfigResponse =
  typeof SelectAggregateResourceConfigResponse.Type;

export const SelectResourceConfigResponse =
  SelectAggregateResourceConfigResponse;

export type SelectResourceConfigResponse =
  typeof SelectResourceConfigResponse.Type;

export const DeliveryChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(Schema_String),
    configSnapshotDeliveryInfo: optionalKey(ConfigExportDeliveryInfo),
    configHistoryDeliveryInfo: optionalKey(ConfigExportDeliveryInfo),
    configStreamDeliveryInfo: optionalKey(ConfigStreamDeliveryInfo),
  }).annotate({ identifier: "DeliveryChannelStatus" }),
);

export type DeliveryChannelStatus = typeof DeliveryChannelStatus.Type;

export const RemediationExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceKey: optionalKey(ResourceKey),
    State: optionalKey(RemediationExecutionState),
    StepDetails: optionalKey(Schema_Array(RemediationExecutionStep)),
    InvocationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RemediationExecutionStatus" }),
);

export type RemediationExecutionStatus = typeof RemediationExecutionStatus.Type;

export const AggregatorFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(AggregatorFilterResourceType),
    ServicePrincipal: optionalKey(AggregatorFilterServicePrincipal),
  }).annotate({ identifier: "AggregatorFilters" }),
);

export type AggregatorFilters = typeof AggregatorFilters.Type;

export const ConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    azure: optionalKey(AzureConnectorConfiguration),
    gcp: optionalKey(GcpConnectorConfiguration),
  }).annotate({ identifier: "ConnectorConfiguration" }),
);

export type ConnectorConfiguration = typeof ConnectorConfiguration.Type;

export const RecordingGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allSupported: optionalKey(Schema_Boolean.annotate({ default: false })),
    includeGlobalResourceTypes: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    resourceTypes: optionalKey(Schema_Array(ResourceType)),
    exclusionByResourceTypes: optionalKey(ExclusionByResourceTypes),
    recordingStrategy: optionalKey(RecordingStrategy),
  }).annotate({ identifier: "RecordingGroup" }),
);

export type RecordingGroup = typeof RecordingGroup.Type;

export const RecordingMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recordingFrequency: RecordingFrequency,
    recordingModeOverrides: optionalKey(
      Schema_Array(RecordingModeOverride).check(isMinLength(0), isMaxLength(1)),
    ),
  }).annotate({ identifier: "RecordingMode" }),
);

export type RecordingMode = typeof RecordingMode.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Owner: Owner,
    SourceIdentifier: optionalKey(StringWithCharLimit256),
    SourceDetails: optionalKey(
      Schema_Array(SourceDetail).check(isMinLength(0), isMaxLength(25)),
    ),
    CustomPolicyDetails: optionalKey(CustomPolicyDetails),
  }).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const RemediationParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceValue: optionalKey(ResourceValue),
    StaticValue: optionalKey(StaticValue),
  }).annotate({ identifier: "RemediationParameterValue" }),
);

export type RemediationParameterValue = typeof RemediationParameterValue.Type;

export const GetAggregateResourceConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationItem: optionalKey(ConfigurationItem),
    }),
  );

export type GetAggregateResourceConfigResponse =
  typeof GetAggregateResourceConfigResponse.Type;

export const GetResourceConfigHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      configurationItems: optionalKey(Schema_Array(ConfigurationItem)),
      nextToken: optionalKey(Schema_String),
    }),
  );

export type GetResourceConfigHistoryResponse =
  typeof GetResourceConfigHistoryResponse.Type;

export const AggregateEvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationResultIdentifier: optionalKey(EvaluationResultIdentifier),
    ComplianceType: optionalKey(ComplianceType),
    ResultRecordedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ConfigRuleInvokedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Annotation: optionalKey(StringWithCharLimit256),
    AccountId: optionalKey(AccountId),
    AwsRegion: optionalKey(AwsRegion),
  }).annotate({ identifier: "AggregateEvaluationResult" }),
);

export type AggregateEvaluationResult = typeof AggregateEvaluationResult.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvaluationResultIdentifier: optionalKey(EvaluationResultIdentifier),
    ComplianceType: optionalKey(ComplianceType),
    ResultRecordedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ConfigRuleInvokedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Annotation: optionalKey(StringWithCharLimit256),
    ResultToken: optionalKey(Schema_String),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const ConformancePackEvaluationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ComplianceType: ConformancePackComplianceType,
      EvaluationResultIdentifier: EvaluationResultIdentifier,
      ConfigRuleInvokedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ResultRecordedTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Annotation: optionalKey(Annotation),
    }).annotate({ identifier: "ConformancePackEvaluationResult" }),
);

export type ConformancePackEvaluationResult =
  typeof ConformancePackEvaluationResult.Type;

export const DeleteRemediationExceptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedBatches: optionalKey(
        Schema_Array(FailedDeleteRemediationExceptionsBatch),
      ),
    }),
  );

export type DeleteRemediationExceptionsResponse =
  typeof DeleteRemediationExceptionsResponse.Type;

export const PutRemediationExceptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedBatches: optionalKey(Schema_Array(FailedRemediationExceptionBatch)),
    }),
  );

export type PutRemediationExceptionsResponse =
  typeof PutRemediationExceptionsResponse.Type;

export const DescribeAggregateComplianceByConformancePacksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregateComplianceByConformancePacks: optionalKey(
        Schema_Array(AggregateComplianceByConformancePack),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAggregateComplianceByConformancePacksResponse =
  typeof DescribeAggregateComplianceByConformancePacksResponse.Type;

export const DescribeDeliveryChannelsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliveryChannels: optionalKey(Schema_Array(DeliveryChannel)),
    }),
  );

export type DescribeDeliveryChannelsResponse =
  typeof DescribeDeliveryChannelsResponse.Type;

export const PutDeliveryChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryChannel: DeliveryChannel,
  }),
);

export type PutDeliveryChannelRequest = typeof PutDeliveryChannelRequest.Type;

export const GetAggregateConfigRuleComplianceSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupByKey: optionalKey(StringWithCharLimit256),
      AggregateComplianceCounts: optionalKey(
        Schema_Array(AggregateComplianceCount),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateConfigRuleComplianceSummaryResponse =
  typeof GetAggregateConfigRuleComplianceSummaryResponse.Type;

export const GetComplianceSummaryByResourceTypeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ComplianceSummariesByResourceType: optionalKey(
        Schema_Array(ComplianceSummaryByResourceType),
      ),
    }),
  );

export type GetComplianceSummaryByResourceTypeResponse =
  typeof GetComplianceSummaryByResourceTypeResponse.Type;

export const DescribeAggregateComplianceByConfigRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregateComplianceByConfigRules: optionalKey(
        Schema_Array(AggregateComplianceByConfigRule),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeAggregateComplianceByConfigRulesResponse =
  typeof DescribeAggregateComplianceByConfigRulesResponse.Type;

export const DescribeComplianceByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ComplianceByConfigRules: optionalKey(
        Schema_Array(ComplianceByConfigRule),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeComplianceByConfigRuleResponse =
  typeof DescribeComplianceByConfigRuleResponse.Type;

export const DescribeComplianceByResourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ComplianceByResources: optionalKey(Schema_Array(ComplianceByResource)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeComplianceByResourceResponse =
  typeof DescribeComplianceByResourceResponse.Type;

export const DescribeOrganizationConformancePacksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConformancePacks: optionalKey(
        Schema_Array(OrganizationConformancePack),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeOrganizationConformancePacksResponse =
  typeof DescribeOrganizationConformancePacksResponse.Type;

export const DescribeConformancePacksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackDetails: optionalKey(
        Schema_Array(ConformancePackDetail).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConformancePacksResponse =
  typeof DescribeConformancePacksResponse.Type;

export const DescribeOrganizationConfigRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OrganizationConfigRules: optionalKey(
        Schema_Array(OrganizationConfigRule),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeOrganizationConfigRulesResponse =
  typeof DescribeOrganizationConfigRulesResponse.Type;

export const DescribeDeliveryChannelStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliveryChannelsStatus: optionalKey(Schema_Array(DeliveryChannelStatus)),
    }),
  );

export type DescribeDeliveryChannelStatusResponse =
  typeof DescribeDeliveryChannelStatusResponse.Type;

export const DescribeRemediationExecutionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RemediationExecutionStatuses: optionalKey(
        Schema_Array(RemediationExecutionStatus),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeRemediationExecutionStatusResponse =
  typeof DescribeRemediationExecutionStatusResponse.Type;

export const PutConfigurationAggregatorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      AccountAggregationSources: optionalKey(
        Schema_Array(AccountAggregationSource).check(
          isMinLength(0),
          isMaxLength(1),
        ),
      ),
      OrganizationAggregationSource: optionalKey(OrganizationAggregationSource),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
      AggregatorFilters: optionalKey(AggregatorFilters),
    }),
  );

export type PutConfigurationAggregatorRequest =
  typeof PutConfigurationAggregatorRequest.Type;

export const ConfigurationAggregator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigurationAggregatorName: optionalKey(ConfigurationAggregatorName),
    ConfigurationAggregatorArn: optionalKey(ConfigurationAggregatorArn),
    AccountAggregationSources: optionalKey(
      Schema_Array(AccountAggregationSource).check(
        isMinLength(0),
        isMaxLength(1),
      ),
    ),
    OrganizationAggregationSource: optionalKey(OrganizationAggregationSource),
    CreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastUpdatedTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedBy: optionalKey(StringWithCharLimit256),
    AggregatorFilters: optionalKey(AggregatorFilters),
  }).annotate({ identifier: "ConfigurationAggregator" }),
);

export type ConfigurationAggregator = typeof ConfigurationAggregator.Type;

export const PutConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectorConfiguration: ConnectorConfiguration,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type PutConnectorRequest = typeof PutConnectorRequest.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ConnectorName,
    arn: AmazonResourceName,
    connectorConfiguration: ConnectorConfiguration,
    createdTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const ConfigurationRecorder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(AmazonResourceName),
    name: optionalKey(RecorderName),
    roleARN: optionalKey(Schema_String),
    recordingGroup: optionalKey(RecordingGroup),
    recordingMode: optionalKey(RecordingMode),
    recordingScope: optionalKey(RecordingScope),
    servicePrincipal: optionalKey(ServicePrincipal),
    connectorArn: optionalKey(AmazonResourceName),
    scopeConfiguration: optionalKey(ScopeConfiguration),
  }).annotate({ identifier: "ConfigurationRecorder" }),
);

export type ConfigurationRecorder = typeof ConfigurationRecorder.Type;

export const ConfigRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: optionalKey(ConfigRuleName),
    ConfigRuleArn: optionalKey(StringWithCharLimit256),
    ConfigRuleId: optionalKey(StringWithCharLimit64),
    Description: optionalKey(EmptiableStringWithCharLimit256),
    Scope: optionalKey(Scope),
    Source: Source,
    InputParameters: optionalKey(StringWithCharLimit1024),
    MaximumExecutionFrequency: optionalKey(MaximumExecutionFrequency),
    ConfigRuleState: optionalKey(ConfigRuleState),
    CreatedBy: optionalKey(StringWithCharLimit256),
    EvaluationModes: optionalKey(Schema_Array(EvaluationModeConfiguration)),
    RuleEvaluationVisibility: optionalKey(RuleEvaluationVisibility),
  }).annotate({ identifier: "ConfigRule" }),
);

export type ConfigRule = typeof ConfigRule.Type;

export const RemediationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RemediationParameterValue).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).annotate({
      identifier: "RemediationParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RemediationParameters = typeof RemediationParameters.Type;

export const GetAggregateComplianceDetailsByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AggregateEvaluationResults: optionalKey(
        Schema_Array(AggregateEvaluationResult),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetAggregateComplianceDetailsByConfigRuleResponse =
  typeof GetAggregateComplianceDetailsByConfigRuleResponse.Type;

export const GetComplianceDetailsByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EvaluationResults: optionalKey(Schema_Array(EvaluationResult)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetComplianceDetailsByConfigRuleResponse =
  typeof GetComplianceDetailsByConfigRuleResponse.Type;

export const GetComplianceDetailsByResourceResponse =
  GetComplianceDetailsByConfigRuleResponse;

export type GetComplianceDetailsByResourceResponse =
  typeof GetComplianceDetailsByResourceResponse.Type;

export const GetConformancePackComplianceDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackRuleEvaluationResults: optionalKey(
        Schema_Array(ConformancePackEvaluationResult).check(
          isMinLength(0),
          isMaxLength(100),
        ),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type GetConformancePackComplianceDetailsResponse =
  typeof GetConformancePackComplianceDetailsResponse.Type;

export const DescribeConfigurationAggregatorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregators: optionalKey(
        Schema_Array(ConfigurationAggregator),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeConfigurationAggregatorsResponse =
  typeof DescribeConfigurationAggregatorsResponse.Type;

export const PutConfigurationAggregatorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationAggregator: optionalKey(ConfigurationAggregator),
    }),
  );

export type PutConfigurationAggregatorResponse =
  typeof PutConfigurationAggregatorResponse.Type;

export const GetConnectorResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Connector: Connector,
  }),
);

export type GetConnectorResponse = typeof GetConnectorResponse.Type;

export const AssociateResourceTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationRecorder: ConfigurationRecorder,
    }),
);

export type AssociateResourceTypesResponse =
  typeof AssociateResourceTypesResponse.Type;

export const DescribeConfigurationRecordersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConfigurationRecorders: optionalKey(Schema_Array(ConfigurationRecorder)),
    }),
  );

export type DescribeConfigurationRecordersResponse =
  typeof DescribeConfigurationRecordersResponse.Type;

export const DisassociateResourceTypesResponse = AssociateResourceTypesResponse;

export type DisassociateResourceTypesResponse =
  typeof DisassociateResourceTypesResponse.Type;

export const PutConfigurationRecorderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigurationRecorder: ConfigurationRecorder,
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      ),
    }),
);

export type PutConfigurationRecorderRequest =
  typeof PutConfigurationRecorderRequest.Type;

export const DescribeConfigRulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ConfigRules: optionalKey(Schema_Array(ConfigRule)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeConfigRulesResponse =
  typeof DescribeConfigRulesResponse.Type;

export const PutConfigRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRule: ConfigRule,
    Tags: optionalKey(Schema_Array(Tag).check(isMinLength(0), isMaxLength(50))),
  }),
);

export type PutConfigRuleRequest = typeof PutConfigRuleRequest.Type;

export const RemediationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConfigRuleName: ConfigRuleName,
    TargetType: RemediationTargetType,
    TargetId: StringWithCharLimit256,
    TargetVersion: optionalKey(Schema_String),
    Parameters: optionalKey(RemediationParameters),
    ResourceType: optionalKey(Schema_String),
    Automatic: optionalKey(Schema_Boolean.annotate({ default: false })),
    ExecutionControls: optionalKey(ExecutionControls),
    MaximumAutomaticAttempts: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    RetryAttemptSeconds: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(2678000).annotate({
          expected: "a value less than or equal to 2678000",
        }),
      ),
    ),
    Arn: optionalKey(StringWithCharLimit1024),
    CreatedByService: optionalKey(StringWithCharLimit1024),
  }).annotate({ identifier: "RemediationConfiguration" }),
);

export type RemediationConfiguration = typeof RemediationConfiguration.Type;

export const DescribeRemediationConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RemediationConfigurations: optionalKey(
        Schema_Array(RemediationConfiguration).check(
          isMinLength(0),
          isMaxLength(25),
        ),
      ),
    }),
  );

export type DescribeRemediationConfigurationsResponse =
  typeof DescribeRemediationConfigurationsResponse.Type;

export const PutRemediationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RemediationConfigurations: Schema_Array(RemediationConfiguration).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    }),
  );

export type PutRemediationConfigurationsRequest =
  typeof PutRemediationConfigurationsRequest.Type;

export const FailedRemediationBatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailureMessage: optionalKey(Schema_String),
    FailedItems: optionalKey(
      Schema_Array(RemediationConfiguration).check(
        isMinLength(0),
        isMaxLength(25),
      ),
    ),
  }).annotate({ identifier: "FailedRemediationBatch" }),
);

export type FailedRemediationBatch = typeof FailedRemediationBatch.Type;

export const PutRemediationConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      FailedBatches: optionalKey(Schema_Array(FailedRemediationBatch)),
    }),
  );

export type PutRemediationConfigurationsResponse =
  typeof PutRemediationConfigurationsResponse.Type;
