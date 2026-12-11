// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:config-aggregator\\/config-aggregator-[a-z\\d]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[0-9a-zA-Z\\\\*\\\\.\\\\\\/\\\\?-]*$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^guard-2\\.x\\.x$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      configSnapshotId: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAggregationAuthorizationsRequest =
  typeof DescribeAggregationAuthorizationsRequest.Type;

export const NoSuchConfigRuleInConformancePackException = ConflictException;

export type NoSuchConfigRuleInConformancePackException =
  typeof NoSuchConfigRuleInConformancePackException.Type;

export const DescribePendingAggregationRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
  Schema.Record(Schema.String, Schema.Never),
);

export type Unit = typeof Unit.Type;

export const InvalidTimeRangeException = ConflictException;

export type InvalidTimeRangeException = typeof InvalidTimeRangeException.Type;

export const ListStoredQueriesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NextToken: Schema.optionalKey(Schema.String),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      RetentionPeriodInDays: Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(30).annotate({
          expected: "a value greater than or equal to 30",
        }),
        Schema.isLessThanOrEqualTo(2557).annotate({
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
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "AmazonResourceName",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type AmazonResourceName = typeof AmazonResourceName.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AWS::EC2::CustomerGateway"),
    Schema.Literal("AWS::EC2::EIP"),
    Schema.Literal("AWS::EC2::Host"),
    Schema.Literal("AWS::EC2::Instance"),
    Schema.Literal("AWS::EC2::InternetGateway"),
    Schema.Literal("AWS::EC2::NetworkAcl"),
    Schema.Literal("AWS::EC2::NetworkInterface"),
    Schema.Literal("AWS::EC2::RouteTable"),
    Schema.Literal("AWS::EC2::SecurityGroup"),
    Schema.Literal("AWS::EC2::Subnet"),
    Schema.Literal("AWS::CloudTrail::Trail"),
    Schema.Literal("AWS::EC2::Volume"),
    Schema.Literal("AWS::EC2::VPC"),
    Schema.Literal("AWS::EC2::VPNConnection"),
    Schema.Literal("AWS::EC2::VPNGateway"),
    Schema.Literal("AWS::EC2::RegisteredHAInstance"),
    Schema.Literal("AWS::EC2::NatGateway"),
    Schema.Literal("AWS::EC2::EgressOnlyInternetGateway"),
    Schema.Literal("AWS::EC2::VPCEndpoint"),
    Schema.Literal("AWS::EC2::VPCEndpointService"),
    Schema.Literal("AWS::EC2::FlowLog"),
    Schema.Literal("AWS::EC2::VPCPeeringConnection"),
    Schema.Literal("AWS::Elasticsearch::Domain"),
    Schema.Literal("AWS::IAM::Group"),
    Schema.Literal("AWS::IAM::Policy"),
    Schema.Literal("AWS::IAM::Role"),
    Schema.Literal("AWS::IAM::User"),
    Schema.Literal("AWS::ElasticLoadBalancingV2::LoadBalancer"),
    Schema.Literal("AWS::ACM::Certificate"),
    Schema.Literal("AWS::RDS::DBInstance"),
    Schema.Literal("AWS::RDS::DBSubnetGroup"),
    Schema.Literal("AWS::RDS::DBSecurityGroup"),
    Schema.Literal("AWS::RDS::DBSnapshot"),
    Schema.Literal("AWS::RDS::DBCluster"),
    Schema.Literal("AWS::RDS::DBClusterSnapshot"),
    Schema.Literal("AWS::RDS::EventSubscription"),
    Schema.Literal("AWS::S3::Bucket"),
    Schema.Literal("AWS::S3::AccountPublicAccessBlock"),
    Schema.Literal("AWS::Redshift::Cluster"),
    Schema.Literal("AWS::Redshift::ClusterSnapshot"),
    Schema.Literal("AWS::Redshift::ClusterParameterGroup"),
    Schema.Literal("AWS::Redshift::ClusterSecurityGroup"),
    Schema.Literal("AWS::Redshift::ClusterSubnetGroup"),
    Schema.Literal("AWS::Redshift::EventSubscription"),
    Schema.Literal("AWS::SSM::ManagedInstanceInventory"),
    Schema.Literal("AWS::CloudWatch::Alarm"),
    Schema.Literal("AWS::CloudFormation::Stack"),
    Schema.Literal("AWS::ElasticLoadBalancing::LoadBalancer"),
    Schema.Literal("AWS::AutoScaling::AutoScalingGroup"),
    Schema.Literal("AWS::AutoScaling::LaunchConfiguration"),
    Schema.Literal("AWS::AutoScaling::ScalingPolicy"),
    Schema.Literal("AWS::AutoScaling::ScheduledAction"),
    Schema.Literal("AWS::DynamoDB::Table"),
    Schema.Literal("AWS::CodeBuild::Project"),
    Schema.Literal("AWS::WAF::RateBasedRule"),
    Schema.Literal("AWS::WAF::Rule"),
    Schema.Literal("AWS::WAF::RuleGroup"),
    Schema.Literal("AWS::WAF::WebACL"),
    Schema.Literal("AWS::WAFRegional::RateBasedRule"),
    Schema.Literal("AWS::WAFRegional::Rule"),
    Schema.Literal("AWS::WAFRegional::RuleGroup"),
    Schema.Literal("AWS::WAFRegional::WebACL"),
    Schema.Literal("AWS::CloudFront::Distribution"),
    Schema.Literal("AWS::CloudFront::StreamingDistribution"),
    Schema.Literal("AWS::Lambda::Function"),
    Schema.Literal("AWS::NetworkFirewall::Firewall"),
    Schema.Literal("AWS::NetworkFirewall::FirewallPolicy"),
    Schema.Literal("AWS::NetworkFirewall::RuleGroup"),
    Schema.Literal("AWS::ElasticBeanstalk::Application"),
    Schema.Literal("AWS::ElasticBeanstalk::ApplicationVersion"),
    Schema.Literal("AWS::ElasticBeanstalk::Environment"),
    Schema.Literal("AWS::WAFv2::WebACL"),
    Schema.Literal("AWS::WAFv2::RuleGroup"),
    Schema.Literal("AWS::WAFv2::IPSet"),
    Schema.Literal("AWS::WAFv2::RegexPatternSet"),
    Schema.Literal("AWS::WAFv2::ManagedRuleSet"),
    Schema.Literal("AWS::XRay::EncryptionConfig"),
    Schema.Literal("AWS::SSM::AssociationCompliance"),
    Schema.Literal("AWS::SSM::PatchCompliance"),
    Schema.Literal("AWS::Shield::Protection"),
    Schema.Literal("AWS::ShieldRegional::Protection"),
    Schema.Literal("AWS::Config::ConformancePackCompliance"),
    Schema.Literal("AWS::Config::ResourceCompliance"),
    Schema.Literal("AWS::ApiGateway::Stage"),
    Schema.Literal("AWS::ApiGateway::RestApi"),
    Schema.Literal("AWS::ApiGatewayV2::Stage"),
    Schema.Literal("AWS::ApiGatewayV2::Api"),
    Schema.Literal("AWS::CodePipeline::Pipeline"),
    Schema.Literal("AWS::ServiceCatalog::CloudFormationProvisionedProduct"),
    Schema.Literal("AWS::ServiceCatalog::CloudFormationProduct"),
    Schema.Literal("AWS::ServiceCatalog::Portfolio"),
    Schema.Literal("AWS::SQS::Queue"),
    Schema.Literal("AWS::KMS::Key"),
    Schema.Literal("AWS::QLDB::Ledger"),
    Schema.Literal("AWS::SecretsManager::Secret"),
    Schema.Literal("AWS::SNS::Topic"),
    Schema.Literal("AWS::SSM::FileData"),
    Schema.Literal("AWS::Backup::BackupPlan"),
    Schema.Literal("AWS::Backup::BackupSelection"),
    Schema.Literal("AWS::Backup::BackupVault"),
    Schema.Literal("AWS::Backup::RecoveryPoint"),
    Schema.Literal("AWS::ECR::Repository"),
    Schema.Literal("AWS::ECS::Cluster"),
    Schema.Literal("AWS::ECS::Service"),
    Schema.Literal("AWS::ECS::TaskDefinition"),
    Schema.Literal("AWS::EFS::AccessPoint"),
    Schema.Literal("AWS::EFS::FileSystem"),
    Schema.Literal("AWS::EKS::Cluster"),
    Schema.Literal("AWS::OpenSearch::Domain"),
    Schema.Literal("AWS::EC2::TransitGateway"),
    Schema.Literal("AWS::Kinesis::Stream"),
    Schema.Literal("AWS::Kinesis::StreamConsumer"),
    Schema.Literal("AWS::CodeDeploy::Application"),
    Schema.Literal("AWS::CodeDeploy::DeploymentConfig"),
    Schema.Literal("AWS::CodeDeploy::DeploymentGroup"),
    Schema.Literal("AWS::EC2::LaunchTemplate"),
    Schema.Literal("AWS::ECR::PublicRepository"),
    Schema.Literal("AWS::GuardDuty::Detector"),
    Schema.Literal("AWS::EMR::SecurityConfiguration"),
    Schema.Literal("AWS::SageMaker::CodeRepository"),
    Schema.Literal("AWS::Route53Resolver::ResolverEndpoint"),
    Schema.Literal("AWS::Route53Resolver::ResolverRule"),
    Schema.Literal("AWS::Route53Resolver::ResolverRuleAssociation"),
    Schema.Literal("AWS::DMS::ReplicationSubnetGroup"),
    Schema.Literal("AWS::DMS::EventSubscription"),
    Schema.Literal("AWS::MSK::Cluster"),
    Schema.Literal("AWS::StepFunctions::Activity"),
    Schema.Literal("AWS::WorkSpaces::Workspace"),
    Schema.Literal("AWS::WorkSpaces::ConnectionAlias"),
    Schema.Literal("AWS::SageMaker::Model"),
    Schema.Literal("AWS::ElasticLoadBalancingV2::Listener"),
    Schema.Literal("AWS::StepFunctions::StateMachine"),
    Schema.Literal("AWS::Batch::JobQueue"),
    Schema.Literal("AWS::Batch::ComputeEnvironment"),
    Schema.Literal("AWS::AccessAnalyzer::Analyzer"),
    Schema.Literal("AWS::Athena::WorkGroup"),
    Schema.Literal("AWS::Athena::DataCatalog"),
    Schema.Literal("AWS::Detective::Graph"),
    Schema.Literal("AWS::GlobalAccelerator::Accelerator"),
    Schema.Literal("AWS::GlobalAccelerator::EndpointGroup"),
    Schema.Literal("AWS::GlobalAccelerator::Listener"),
    Schema.Literal("AWS::EC2::TransitGatewayAttachment"),
    Schema.Literal("AWS::EC2::TransitGatewayRouteTable"),
    Schema.Literal("AWS::DMS::Certificate"),
    Schema.Literal("AWS::AppConfig::Application"),
    Schema.Literal("AWS::AppSync::GraphQLApi"),
    Schema.Literal("AWS::DataSync::LocationSMB"),
    Schema.Literal("AWS::DataSync::LocationFSxLustre"),
    Schema.Literal("AWS::DataSync::LocationS3"),
    Schema.Literal("AWS::DataSync::LocationEFS"),
    Schema.Literal("AWS::DataSync::Task"),
    Schema.Literal("AWS::DataSync::LocationNFS"),
    Schema.Literal("AWS::EC2::NetworkInsightsAccessScopeAnalysis"),
    Schema.Literal("AWS::EKS::FargateProfile"),
    Schema.Literal("AWS::Glue::Job"),
    Schema.Literal("AWS::GuardDuty::ThreatIntelSet"),
    Schema.Literal("AWS::GuardDuty::IPSet"),
    Schema.Literal("AWS::SageMaker::Workteam"),
    Schema.Literal("AWS::SageMaker::NotebookInstanceLifecycleConfig"),
    Schema.Literal("AWS::ServiceDiscovery::Service"),
    Schema.Literal("AWS::ServiceDiscovery::PublicDnsNamespace"),
    Schema.Literal("AWS::SES::ContactList"),
    Schema.Literal("AWS::SES::ConfigurationSet"),
    Schema.Literal("AWS::Route53::HostedZone"),
    Schema.Literal("AWS::IoTEvents::Input"),
    Schema.Literal("AWS::IoTEvents::DetectorModel"),
    Schema.Literal("AWS::IoTEvents::AlarmModel"),
    Schema.Literal("AWS::ServiceDiscovery::HttpNamespace"),
    Schema.Literal("AWS::Events::EventBus"),
    Schema.Literal("AWS::ImageBuilder::ContainerRecipe"),
    Schema.Literal("AWS::ImageBuilder::DistributionConfiguration"),
    Schema.Literal("AWS::ImageBuilder::InfrastructureConfiguration"),
    Schema.Literal("AWS::DataSync::LocationObjectStorage"),
    Schema.Literal("AWS::DataSync::LocationHDFS"),
    Schema.Literal("AWS::Glue::Classifier"),
    Schema.Literal("AWS::Route53RecoveryReadiness::Cell"),
    Schema.Literal("AWS::Route53RecoveryReadiness::ReadinessCheck"),
    Schema.Literal("AWS::ECR::RegistryPolicy"),
    Schema.Literal("AWS::Backup::ReportPlan"),
    Schema.Literal("AWS::Lightsail::Certificate"),
    Schema.Literal("AWS::RUM::AppMonitor"),
    Schema.Literal("AWS::Events::Endpoint"),
    Schema.Literal("AWS::SES::ReceiptRuleSet"),
    Schema.Literal("AWS::Events::Archive"),
    Schema.Literal("AWS::Events::ApiDestination"),
    Schema.Literal("AWS::Lightsail::Disk"),
    Schema.Literal("AWS::FIS::ExperimentTemplate"),
    Schema.Literal("AWS::DataSync::LocationFSxWindows"),
    Schema.Literal("AWS::SES::ReceiptFilter"),
    Schema.Literal("AWS::GuardDuty::Filter"),
    Schema.Literal("AWS::SES::Template"),
    Schema.Literal("AWS::AmazonMQ::Broker"),
    Schema.Literal("AWS::AppConfig::Environment"),
    Schema.Literal("AWS::AppConfig::ConfigurationProfile"),
    Schema.Literal("AWS::Cloud9::EnvironmentEC2"),
    Schema.Literal("AWS::EventSchemas::Registry"),
    Schema.Literal("AWS::EventSchemas::RegistryPolicy"),
    Schema.Literal("AWS::EventSchemas::Discoverer"),
    Schema.Literal("AWS::FraudDetector::Label"),
    Schema.Literal("AWS::FraudDetector::EntityType"),
    Schema.Literal("AWS::FraudDetector::Variable"),
    Schema.Literal("AWS::FraudDetector::Outcome"),
    Schema.Literal("AWS::IoT::Authorizer"),
    Schema.Literal("AWS::IoT::SecurityProfile"),
    Schema.Literal("AWS::IoT::RoleAlias"),
    Schema.Literal("AWS::IoT::Dimension"),
    Schema.Literal("AWS::IoTAnalytics::Datastore"),
    Schema.Literal("AWS::Lightsail::Bucket"),
    Schema.Literal("AWS::Lightsail::StaticIp"),
    Schema.Literal("AWS::MediaPackage::PackagingGroup"),
    Schema.Literal("AWS::Route53RecoveryReadiness::RecoveryGroup"),
    Schema.Literal("AWS::ResilienceHub::ResiliencyPolicy"),
    Schema.Literal("AWS::Transfer::Workflow"),
    Schema.Literal("AWS::EKS::IdentityProviderConfig"),
    Schema.Literal("AWS::EKS::Addon"),
    Schema.Literal("AWS::Glue::MLTransform"),
    Schema.Literal("AWS::IoT::Policy"),
    Schema.Literal("AWS::IoT::MitigationAction"),
    Schema.Literal("AWS::IoTTwinMaker::Workspace"),
    Schema.Literal("AWS::IoTTwinMaker::Entity"),
    Schema.Literal("AWS::IoTAnalytics::Dataset"),
    Schema.Literal("AWS::IoTAnalytics::Pipeline"),
    Schema.Literal("AWS::IoTAnalytics::Channel"),
    Schema.Literal("AWS::IoTSiteWise::Dashboard"),
    Schema.Literal("AWS::IoTSiteWise::Project"),
    Schema.Literal("AWS::IoTSiteWise::Portal"),
    Schema.Literal("AWS::IoTSiteWise::AssetModel"),
    Schema.Literal("AWS::IVS::Channel"),
    Schema.Literal("AWS::IVS::RecordingConfiguration"),
    Schema.Literal("AWS::IVS::PlaybackKeyPair"),
    Schema.Literal("AWS::KinesisAnalyticsV2::Application"),
    Schema.Literal("AWS::RDS::GlobalCluster"),
    Schema.Literal("AWS::S3::MultiRegionAccessPoint"),
    Schema.Literal("AWS::DeviceFarm::TestGridProject"),
    Schema.Literal("AWS::Budgets::BudgetsAction"),
    Schema.Literal("AWS::Lex::Bot"),
    Schema.Literal("AWS::CodeGuruReviewer::RepositoryAssociation"),
    Schema.Literal("AWS::IoT::CustomMetric"),
    Schema.Literal("AWS::Route53Resolver::FirewallDomainList"),
    Schema.Literal("AWS::RoboMaker::RobotApplicationVersion"),
    Schema.Literal("AWS::EC2::TrafficMirrorSession"),
    Schema.Literal("AWS::IoTSiteWise::Gateway"),
    Schema.Literal("AWS::Lex::BotAlias"),
    Schema.Literal("AWS::LookoutMetrics::Alert"),
    Schema.Literal("AWS::IoT::AccountAuditConfiguration"),
    Schema.Literal("AWS::EC2::TrafficMirrorTarget"),
    Schema.Literal("AWS::S3::StorageLens"),
    Schema.Literal("AWS::IoT::ScheduledAudit"),
    Schema.Literal("AWS::Events::Connection"),
    Schema.Literal("AWS::EventSchemas::Schema"),
    Schema.Literal("AWS::MediaPackage::PackagingConfiguration"),
    Schema.Literal("AWS::KinesisVideo::SignalingChannel"),
    Schema.Literal("AWS::AppStream::DirectoryConfig"),
    Schema.Literal("AWS::LookoutVision::Project"),
    Schema.Literal("AWS::Route53RecoveryControl::Cluster"),
    Schema.Literal("AWS::Route53RecoveryControl::SafetyRule"),
    Schema.Literal("AWS::Route53RecoveryControl::ControlPanel"),
    Schema.Literal("AWS::Route53RecoveryControl::RoutingControl"),
    Schema.Literal("AWS::Route53RecoveryReadiness::ResourceSet"),
    Schema.Literal("AWS::RoboMaker::SimulationApplication"),
    Schema.Literal("AWS::RoboMaker::RobotApplication"),
    Schema.Literal("AWS::HealthLake::FHIRDatastore"),
    Schema.Literal("AWS::Pinpoint::Segment"),
    Schema.Literal("AWS::Pinpoint::ApplicationSettings"),
    Schema.Literal("AWS::Events::Rule"),
    Schema.Literal("AWS::EC2::DHCPOptions"),
    Schema.Literal("AWS::EC2::NetworkInsightsPath"),
    Schema.Literal("AWS::EC2::TrafficMirrorFilter"),
    Schema.Literal("AWS::EC2::IPAM"),
    Schema.Literal("AWS::IoTTwinMaker::Scene"),
    Schema.Literal("AWS::NetworkManager::TransitGatewayRegistration"),
    Schema.Literal("AWS::CustomerProfiles::Domain"),
    Schema.Literal("AWS::AutoScaling::WarmPool"),
    Schema.Literal("AWS::Connect::PhoneNumber"),
    Schema.Literal("AWS::AppConfig::DeploymentStrategy"),
    Schema.Literal("AWS::AppFlow::Flow"),
    Schema.Literal("AWS::AuditManager::Assessment"),
    Schema.Literal("AWS::CloudWatch::MetricStream"),
    Schema.Literal("AWS::DeviceFarm::InstanceProfile"),
    Schema.Literal("AWS::DeviceFarm::Project"),
    Schema.Literal("AWS::EC2::EC2Fleet"),
    Schema.Literal("AWS::EC2::SubnetRouteTableAssociation"),
    Schema.Literal("AWS::ECR::PullThroughCacheRule"),
    Schema.Literal("AWS::GroundStation::Config"),
    Schema.Literal("AWS::ImageBuilder::ImagePipeline"),
    Schema.Literal("AWS::IoT::FleetMetric"),
    Schema.Literal("AWS::IoTWireless::ServiceProfile"),
    Schema.Literal("AWS::NetworkManager::Device"),
    Schema.Literal("AWS::NetworkManager::GlobalNetwork"),
    Schema.Literal("AWS::NetworkManager::Link"),
    Schema.Literal("AWS::NetworkManager::Site"),
    Schema.Literal("AWS::Panorama::Package"),
    Schema.Literal("AWS::Pinpoint::App"),
    Schema.Literal("AWS::Redshift::ScheduledAction"),
    Schema.Literal("AWS::Route53Resolver::FirewallRuleGroupAssociation"),
    Schema.Literal("AWS::SageMaker::AppImageConfig"),
    Schema.Literal("AWS::SageMaker::Image"),
    Schema.Literal("AWS::ECS::TaskSet"),
    Schema.Literal("AWS::Cassandra::Keyspace"),
    Schema.Literal("AWS::Signer::SigningProfile"),
    Schema.Literal("AWS::Amplify::App"),
    Schema.Literal("AWS::AppMesh::VirtualNode"),
    Schema.Literal("AWS::AppMesh::VirtualService"),
    Schema.Literal("AWS::AppRunner::VpcConnector"),
    Schema.Literal("AWS::AppStream::Application"),
    Schema.Literal("AWS::CodeArtifact::Repository"),
    Schema.Literal("AWS::EC2::PrefixList"),
    Schema.Literal("AWS::EC2::SpotFleet"),
    Schema.Literal("AWS::Evidently::Project"),
    Schema.Literal("AWS::Forecast::Dataset"),
    Schema.Literal("AWS::IAM::SAMLProvider"),
    Schema.Literal("AWS::IAM::ServerCertificate"),
    Schema.Literal("AWS::Pinpoint::Campaign"),
    Schema.Literal("AWS::Pinpoint::InAppTemplate"),
    Schema.Literal("AWS::SageMaker::Domain"),
    Schema.Literal("AWS::Transfer::Agreement"),
    Schema.Literal("AWS::Transfer::Connector"),
    Schema.Literal("AWS::KinesisFirehose::DeliveryStream"),
    Schema.Literal("AWS::Amplify::Branch"),
    Schema.Literal("AWS::AppIntegrations::EventIntegration"),
    Schema.Literal("AWS::AppMesh::Route"),
    Schema.Literal("AWS::Athena::PreparedStatement"),
    Schema.Literal("AWS::EC2::IPAMScope"),
    Schema.Literal("AWS::Evidently::Launch"),
    Schema.Literal("AWS::Forecast::DatasetGroup"),
    Schema.Literal("AWS::GreengrassV2::ComponentVersion"),
    Schema.Literal("AWS::GroundStation::MissionProfile"),
    Schema.Literal("AWS::MediaConnect::FlowEntitlement"),
    Schema.Literal("AWS::MediaConnect::FlowVpcInterface"),
    Schema.Literal("AWS::MediaTailor::PlaybackConfiguration"),
    Schema.Literal("AWS::MSK::Configuration"),
    Schema.Literal("AWS::Personalize::Dataset"),
    Schema.Literal("AWS::Personalize::Schema"),
    Schema.Literal("AWS::Personalize::Solution"),
    Schema.Literal("AWS::Pinpoint::EmailTemplate"),
    Schema.Literal("AWS::Pinpoint::EventStream"),
    Schema.Literal("AWS::ResilienceHub::App"),
    Schema.Literal("AWS::ACMPCA::CertificateAuthority"),
    Schema.Literal("AWS::AppConfig::HostedConfigurationVersion"),
    Schema.Literal("AWS::AppMesh::VirtualGateway"),
    Schema.Literal("AWS::AppMesh::VirtualRouter"),
    Schema.Literal("AWS::AppRunner::Service"),
    Schema.Literal("AWS::CustomerProfiles::ObjectType"),
    Schema.Literal("AWS::DMS::Endpoint"),
    Schema.Literal("AWS::EC2::CapacityReservation"),
    Schema.Literal("AWS::EC2::ClientVpnEndpoint"),
    Schema.Literal("AWS::Kendra::Index"),
    Schema.Literal("AWS::KinesisVideo::Stream"),
    Schema.Literal("AWS::Logs::Destination"),
    Schema.Literal("AWS::Pinpoint::EmailChannel"),
    Schema.Literal("AWS::S3::AccessPoint"),
    Schema.Literal("AWS::NetworkManager::CustomerGatewayAssociation"),
    Schema.Literal("AWS::NetworkManager::LinkAssociation"),
    Schema.Literal("AWS::IoTWireless::MulticastGroup"),
    Schema.Literal("AWS::Personalize::DatasetGroup"),
    Schema.Literal("AWS::IoTTwinMaker::ComponentType"),
    Schema.Literal("AWS::CodeBuild::ReportGroup"),
    Schema.Literal("AWS::SageMaker::FeatureGroup"),
    Schema.Literal("AWS::MSK::BatchScramSecret"),
    Schema.Literal("AWS::AppStream::Stack"),
    Schema.Literal("AWS::IoT::JobTemplate"),
    Schema.Literal("AWS::IoTWireless::FuotaTask"),
    Schema.Literal("AWS::IoT::ProvisioningTemplate"),
    Schema.Literal("AWS::InspectorV2::Filter"),
    Schema.Literal(
      "AWS::Route53Resolver::ResolverQueryLoggingConfigAssociation",
    ),
    Schema.Literal("AWS::ServiceDiscovery::Instance"),
    Schema.Literal("AWS::Transfer::Certificate"),
    Schema.Literal("AWS::MediaConnect::FlowSource"),
    Schema.Literal("AWS::APS::RuleGroupsNamespace"),
    Schema.Literal("AWS::CodeGuruProfiler::ProfilingGroup"),
    Schema.Literal("AWS::Route53Resolver::ResolverQueryLoggingConfig"),
    Schema.Literal("AWS::Batch::SchedulingPolicy"),
    Schema.Literal("AWS::ACMPCA::CertificateAuthorityActivation"),
    Schema.Literal("AWS::AppMesh::GatewayRoute"),
    Schema.Literal("AWS::AppMesh::Mesh"),
    Schema.Literal("AWS::Connect::Instance"),
    Schema.Literal("AWS::Connect::QuickConnect"),
    Schema.Literal("AWS::EC2::CarrierGateway"),
    Schema.Literal("AWS::EC2::IPAMPool"),
    Schema.Literal("AWS::EC2::TransitGatewayConnect"),
    Schema.Literal("AWS::EC2::TransitGatewayMulticastDomain"),
    Schema.Literal("AWS::ECS::CapacityProvider"),
    Schema.Literal("AWS::IAM::InstanceProfile"),
    Schema.Literal("AWS::IoT::CACertificate"),
    Schema.Literal("AWS::IoTTwinMaker::SyncJob"),
    Schema.Literal("AWS::KafkaConnect::Connector"),
    Schema.Literal("AWS::Lambda::CodeSigningConfig"),
    Schema.Literal("AWS::NetworkManager::ConnectPeer"),
    Schema.Literal("AWS::ResourceExplorer2::Index"),
    Schema.Literal("AWS::AppStream::Fleet"),
    Schema.Literal("AWS::Cognito::UserPool"),
    Schema.Literal("AWS::Cognito::UserPoolClient"),
    Schema.Literal("AWS::Cognito::UserPoolGroup"),
    Schema.Literal("AWS::EC2::NetworkInsightsAccessScope"),
    Schema.Literal("AWS::EC2::NetworkInsightsAnalysis"),
    Schema.Literal("AWS::Grafana::Workspace"),
    Schema.Literal("AWS::GroundStation::DataflowEndpointGroup"),
    Schema.Literal("AWS::ImageBuilder::ImageRecipe"),
    Schema.Literal("AWS::KMS::Alias"),
    Schema.Literal("AWS::M2::Environment"),
    Schema.Literal("AWS::QuickSight::DataSource"),
    Schema.Literal("AWS::QuickSight::Template"),
    Schema.Literal("AWS::QuickSight::Theme"),
    Schema.Literal("AWS::RDS::OptionGroup"),
    Schema.Literal("AWS::Redshift::EndpointAccess"),
    Schema.Literal("AWS::Route53Resolver::FirewallRuleGroup"),
    Schema.Literal("AWS::SSM::Document"),
    Schema.Literal("AWS::AppConfig::ExtensionAssociation"),
    Schema.Literal("AWS::AppIntegrations::Application"),
    Schema.Literal("AWS::AppSync::ApiCache"),
    Schema.Literal("AWS::Bedrock::Guardrail"),
    Schema.Literal("AWS::Bedrock::KnowledgeBase"),
    Schema.Literal("AWS::Cognito::IdentityPool"),
    Schema.Literal("AWS::Connect::Rule"),
    Schema.Literal("AWS::Connect::User"),
    Schema.Literal("AWS::EC2::ClientVpnTargetNetworkAssociation"),
    Schema.Literal("AWS::EC2::EIPAssociation"),
    Schema.Literal("AWS::EC2::IPAMResourceDiscovery"),
    Schema.Literal("AWS::EC2::IPAMResourceDiscoveryAssociation"),
    Schema.Literal("AWS::EC2::InstanceConnectEndpoint"),
    Schema.Literal("AWS::EC2::SnapshotBlockPublicAccess"),
    Schema.Literal("AWS::EC2::VPCBlockPublicAccessExclusion"),
    Schema.Literal("AWS::EC2::VPCBlockPublicAccessOptions"),
    Schema.Literal("AWS::EC2::VPCEndpointConnectionNotification"),
    Schema.Literal("AWS::EC2::VPNConnectionRoute"),
    Schema.Literal("AWS::Evidently::Segment"),
    Schema.Literal("AWS::IAM::OIDCProvider"),
    Schema.Literal("AWS::InspectorV2::Activation"),
    Schema.Literal("AWS::MSK::ClusterPolicy"),
    Schema.Literal("AWS::MSK::VpcConnection"),
    Schema.Literal("AWS::MediaConnect::Gateway"),
    Schema.Literal("AWS::MemoryDB::SubnetGroup"),
    Schema.Literal("AWS::OpenSearchServerless::Collection"),
    Schema.Literal("AWS::OpenSearchServerless::VpcEndpoint"),
    Schema.Literal("AWS::Redshift::EndpointAuthorization"),
    Schema.Literal("AWS::Route53Profiles::Profile"),
    Schema.Literal("AWS::S3::StorageLensGroup"),
    Schema.Literal("AWS::S3Express::BucketPolicy"),
    Schema.Literal("AWS::S3Express::DirectoryBucket"),
    Schema.Literal("AWS::SageMaker::InferenceExperiment"),
    Schema.Literal("AWS::SecurityHub::Standard"),
    Schema.Literal("AWS::Transfer::Profile"),
    Schema.Literal("AWS::CloudFormation::StackSet"),
    Schema.Literal("AWS::MediaPackageV2::Channel"),
    Schema.Literal("AWS::S3::AccessGrantsLocation"),
    Schema.Literal("AWS::S3::AccessGrant"),
    Schema.Literal("AWS::S3::AccessGrantsInstance"),
    Schema.Literal("AWS::EMRServerless::Application"),
    Schema.Literal("AWS::Config::AggregationAuthorization"),
    Schema.Literal("AWS::Bedrock::ApplicationInferenceProfile"),
    Schema.Literal("AWS::ApiGatewayV2::Integration"),
    Schema.Literal("AWS::SageMaker::MlflowTrackingServer"),
    Schema.Literal("AWS::SageMaker::ModelBiasJobDefinition"),
    Schema.Literal("AWS::SecretsManager::RotationSchedule"),
    Schema.Literal("AWS::Deadline::QueueFleetAssociation"),
    Schema.Literal("AWS::ECR::RepositoryCreationTemplate"),
    Schema.Literal("AWS::CloudFormation::LambdaHook"),
    Schema.Literal("AWS::EC2::SubnetNetworkAclAssociation"),
    Schema.Literal("AWS::ApiGateway::UsagePlan"),
    Schema.Literal("AWS::AppConfig::Extension"),
    Schema.Literal("AWS::Deadline::Fleet"),
    Schema.Literal("AWS::EMR::Studio"),
    Schema.Literal("AWS::S3Tables::TableBucket"),
    Schema.Literal("AWS::CloudFront::RealtimeLogConfig"),
    Schema.Literal("AWS::BackupGateway::Hypervisor"),
    Schema.Literal("AWS::BCMDataExports::Export"),
    Schema.Literal("AWS::CloudFormation::GuardHook"),
    Schema.Literal("AWS::CloudFront::PublicKey"),
    Schema.Literal("AWS::CloudTrail::EventDataStore"),
    Schema.Literal("AWS::EntityResolution::IdMappingWorkflow"),
    Schema.Literal("AWS::EntityResolution::SchemaMapping"),
    Schema.Literal("AWS::IoT::DomainConfiguration"),
    Schema.Literal("AWS::PCAConnectorAD::DirectoryRegistration"),
    Schema.Literal("AWS::RDS::Integration"),
    Schema.Literal("AWS::Config::ConformancePack"),
    Schema.Literal("AWS::RolesAnywhere::Profile"),
    Schema.Literal("AWS::CodeArtifact::Domain"),
    Schema.Literal("AWS::Backup::RestoreTestingPlan"),
    Schema.Literal("AWS::Config::StoredQuery"),
    Schema.Literal("AWS::SageMaker::DataQualityJobDefinition"),
    Schema.Literal("AWS::SageMaker::ModelExplainabilityJobDefinition"),
    Schema.Literal("AWS::SageMaker::ModelQualityJobDefinition"),
    Schema.Literal("AWS::SageMaker::StudioLifecycleConfig"),
    Schema.Literal("AWS::SES::DedicatedIpPool"),
    Schema.Literal("AWS::SES::MailManagerTrafficPolicy"),
    Schema.Literal("AWS::SSM::ResourceDataSync"),
    Schema.Literal("AWS::BedrockAgentCore::Runtime"),
    Schema.Literal("AWS::BedrockAgentCore::BrowserCustom"),
    Schema.Literal("AWS::ElasticLoadBalancingV2::TargetGroup"),
    Schema.Literal("AWS::EMRContainers::VirtualCluster"),
    Schema.Literal("AWS::EntityResolution::MatchingWorkflow"),
    Schema.Literal("AWS::IoTCoreDeviceAdvisor::SuiteDefinition"),
    Schema.Literal("AWS::EC2::SecurityGroupVpcAssociation"),
    Schema.Literal("AWS::EC2::VerifiedAccessInstance"),
    Schema.Literal("AWS::KafkaConnect::CustomPlugin"),
    Schema.Literal("AWS::NetworkManager::TransitGatewayPeering"),
    Schema.Literal("AWS::OpenSearchServerless::SecurityConfig"),
    Schema.Literal("AWS::Redshift::Integration"),
    Schema.Literal("AWS::RolesAnywhere::TrustAnchor"),
    Schema.Literal("AWS::Route53Profiles::ProfileAssociation"),
    Schema.Literal("AWS::SSMIncidents::ResponsePlan"),
    Schema.Literal("AWS::Transfer::Server"),
    Schema.Literal("AWS::Glue::Database"),
    Schema.Literal("AWS::Organizations::OrganizationalUnit"),
    Schema.Literal("AWS::EC2::IPAMPoolCidr"),
    Schema.Literal("AWS::EC2::VPCGatewayAttachment"),
    Schema.Literal("AWS::Bedrock::Prompt"),
    Schema.Literal("AWS::Comprehend::Flywheel"),
    Schema.Literal("AWS::DataSync::Agent"),
    Schema.Literal("AWS::MediaTailor::LiveSource"),
    Schema.Literal("AWS::MSK::ServerlessCluster"),
    Schema.Literal("AWS::IoTSiteWise::Asset"),
    Schema.Literal("AWS::B2BI::Capability"),
    Schema.Literal("AWS::CloudFront::KeyValueStore"),
    Schema.Literal("AWS::Deadline::Monitor"),
    Schema.Literal("AWS::GuardDuty::MalwareProtectionPlan"),
    Schema.Literal("AWS::Location::APIKey"),
    Schema.Literal("AWS::MediaPackageV2::OriginEndpoint"),
    Schema.Literal("AWS::PCAConnectorAD::Connector"),
    Schema.Literal("AWS::S3Tables::TableBucketPolicy"),
    Schema.Literal("AWS::SecretsManager::ResourcePolicy"),
    Schema.Literal("AWS::SSMContacts::Contact"),
    Schema.Literal("AWS::IoT::ThingGroup"),
    Schema.Literal("AWS::ImageBuilder::LifecyclePolicy"),
    Schema.Literal("AWS::GameLift::Build"),
    Schema.Literal("AWS::ECR::ReplicationConfiguration"),
    Schema.Literal("AWS::EC2::SubnetCidrBlock"),
    Schema.Literal("AWS::Connect::SecurityProfile"),
    Schema.Literal("AWS::CleanRoomsML::TrainingDataset"),
    Schema.Literal("AWS::AppStream::AppBlockBuilder"),
    Schema.Literal("AWS::Route53::DNSSEC"),
    Schema.Literal("AWS::SageMaker::UserProfile"),
    Schema.Literal("AWS::ApiGateway::Method"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const ConfigurationAggregatorName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern.annotate({ identifier: "ConfigurationAggregatorName" }),
    ),
);

export type ConfigurationAggregatorName =
  typeof ConfigurationAggregatorName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(schemaPattern_2.annotate({ identifier: "AccountId" })),
);

export type AccountId = typeof AccountId.Type;

export const AwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "AwsRegion",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type AwsRegion = typeof AwsRegion.Type;

export const ConfigRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ConfigRuleName" }),
  ),
);

export type ConfigRuleName = typeof ConfigRuleName.Type;

export const RecorderName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "RecorderName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type RecorderName = typeof RecorderName.Type;

export const ConformancePackName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ConformancePackName" }),
  ),
);

export type ConformancePackName = typeof ConformancePackName.Type;

export const ChannelName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ChannelName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ChannelName = typeof ChannelName.Type;

export const StringWithCharLimit64 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "StringWithCharLimit64",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type StringWithCharLimit64 = typeof StringWithCharLimit64.Type;

export const OrganizationConfigRuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_5.annotate({ identifier: "OrganizationConfigRuleName" }),
  ),
);

export type OrganizationConfigRuleName = typeof OrganizationConfigRuleName.Type;

export const OrganizationConformancePackName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_4.annotate({
        identifier: "OrganizationConformancePackName",
      }),
    ),
);

export type OrganizationConformancePackName =
  typeof OrganizationConformancePackName.Type;

export const ResourceTypeString = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(196).annotate({
      identifier: "ResourceTypeString",
      expected: "a string with at most 196 code points",
    }),
  ),
);

export type ResourceTypeString = typeof ResourceTypeString.Type;

export const ResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(768).annotate({
      identifier: "ResourceId",
      expected: "a string with at most 768 code points",
    }),
  ),
);

export type ResourceId = typeof ResourceId.Type;

export const RetentionConfigurationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "RetentionConfigurationName" }),
  ),
);

export type RetentionConfigurationName = typeof RetentionConfigurationName.Type;

export const ServicePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ServicePrincipal" }),
  ),
);

export type ServicePrincipal = typeof ServicePrincipal.Type;

export const QueryName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_7.annotate({ identifier: "QueryName" }),
  ),
);

export type QueryName = typeof QueryName.Type;

export const ComplianceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLIANT"),
    Schema.Literal("NON_COMPLIANT"),
    Schema.Literal("NOT_APPLICABLE"),
    Schema.Literal("INSUFFICIENT_DATA"),
  ]).annotate({ identifier: "ComplianceType" }),
);

export type ComplianceType = typeof ComplianceType.Type;

export const StringWithCharLimit256 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "StringWithCharLimit256",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type StringWithCharLimit256 = typeof StringWithCharLimit256.Type;

export const BaseResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(768).annotate({
      identifier: "BaseResourceId",
      expected: "a string with at most 768 code points",
    }),
  ),
);

export type BaseResourceId = typeof BaseResourceId.Type;

export const AggregatedSourceStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("FAILED"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("OUTDATED"),
  ]).annotate({ identifier: "AggregatedSourceStatusType" }),
);

export type AggregatedSourceStatusType = typeof AggregatedSourceStatusType.Type;

export const ConfigRuleComplianceSummaryGroupKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ACCOUNT_ID"),
      Schema.Literal("AWS_REGION"),
    ]).annotate({ identifier: "ConfigRuleComplianceSummaryGroupKey" }),
  );

export type ConfigRuleComplianceSummaryGroupKey =
  typeof ConfigRuleComplianceSummaryGroupKey.Type;

export const AggregateConformancePackComplianceSummaryGroupKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ACCOUNT_ID"),
      Schema.Literal("AWS_REGION"),
    ]).annotate({
      identifier: "AggregateConformancePackComplianceSummaryGroupKey",
    }),
  );

export type AggregateConformancePackComplianceSummaryGroupKey =
  typeof AggregateConformancePackComplianceSummaryGroupKey.Type;

export const ResourceCountGroupKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RESOURCE_TYPE"),
    Schema.Literal("ACCOUNT_ID"),
    Schema.Literal("AWS_REGION"),
  ]).annotate({ identifier: "ResourceCountGroupKey" }),
);

export type ResourceCountGroupKey = typeof ResourceCountGroupKey.Type;

export const ResourceEvaluationId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ResourceEvaluationId",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ResourceEvaluationId = typeof ResourceEvaluationId.Type;

export const PolicyText = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "PolicyText",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type PolicyText = typeof PolicyText.Type;

export const ChronologicalOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Reverse"), Schema.Literal("Forward")]).annotate(
    { identifier: "ChronologicalOrder" },
  ),
);

export type ChronologicalOrder = typeof ChronologicalOrder.Type;

export const EvaluationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DETECTIVE"),
    Schema.Literal("PROACTIVE"),
  ]).annotate({ identifier: "EvaluationMode" }),
);

export type EvaluationMode = typeof EvaluationMode.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ASCENDING"),
    Schema.Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const SortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SCORE").annotate({ identifier: "SortBy" }),
);

export type SortBy = typeof SortBy.Type;

export const OrganizationAggregationSource = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RoleArn: Schema.String,
      AwsRegions: Schema.optionalKey(
        Schema.Array(Schema.String).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      AllAwsRegions: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "OrganizationAggregationSource" }),
);

export type OrganizationAggregationSource =
  typeof OrganizationAggregationSource.Type;

export const TemplateS3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_8.annotate({ identifier: "TemplateS3Uri" }),
  ),
);

export type TemplateS3Uri = typeof TemplateS3Uri.Type;

export const TemplateBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(51200).annotate({
      identifier: "TemplateBody",
      expected: "a string with at most 51200 code points",
    }),
  ),
);

export type TemplateBody = typeof TemplateBody.Type;

export const DeliveryS3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      identifier: "DeliveryS3Bucket",
      expected: "a string with at most 63 code points",
    }),
  ),
);

export type DeliveryS3Bucket = typeof DeliveryS3Bucket.Type;

export const DeliveryS3KeyPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "DeliveryS3KeyPrefix",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type DeliveryS3KeyPrefix = typeof DeliveryS3KeyPrefix.Type;

export const ConformancePackArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ConformancePackArn",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ConformancePackArn = typeof ConformancePackArn.Type;

export const StringWithCharLimit1024 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "StringWithCharLimit1024",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type StringWithCharLimit1024 = typeof StringWithCharLimit1024.Type;

export const SchemaVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_9.annotate({ identifier: "SchemaVersionId" }),
  ),
);

export type SchemaVersionId = typeof SchemaVersionId.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const QueryArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
    schemaPattern_10.annotate({ identifier: "QueryArn" }),
  ),
);

export type QueryArn = typeof QueryArn.Type;

export const Expression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "Expression",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type Expression = typeof Expression.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(64).annotate({
      expected: "a string with at least 64 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ClientToken",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RecordingScope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("INTERNAL"), Schema.Literal("PAID")]).annotate({
    identifier: "RecordingScope",
  }),
);

export type RecordingScope = typeof RecordingScope.Type;

export const ConfigurationItemStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OK"),
    Schema.Literal("ResourceDiscovered"),
    Schema.Literal("ResourceNotRecorded"),
    Schema.Literal("ResourceDeleted"),
    Schema.Literal("ResourceDeletedNotRecorded"),
  ]).annotate({ identifier: "ConfigurationItemStatus" }),
);

export type ConfigurationItemStatus = typeof ConfigurationItemStatus.Type;

export const SupplementaryConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "SupplementaryConfiguration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SupplementaryConfiguration = typeof SupplementaryConfiguration.Type;

export const RecordingFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONTINUOUS"),
    Schema.Literal("DAILY"),
  ]).annotate({ identifier: "RecordingFrequency" }),
);

export type RecordingFrequency = typeof RecordingFrequency.Type;

export const ConformancePackComplianceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("COMPLIANT"),
      Schema.Literal("NON_COMPLIANT"),
      Schema.Literal("INSUFFICIENT_DATA"),
    ]).annotate({ identifier: "ConformancePackComplianceType" }),
);

export type ConformancePackComplianceType =
  typeof ConformancePackComplianceType.Type;

export const RuleEvaluationVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EXTERNAL"),
    Schema.Literal("INTERNAL"),
  ]).annotate({ identifier: "RuleEvaluationVisibility" }),
);

export type RuleEvaluationVisibility = typeof RuleEvaluationVisibility.Type;

export const EmptiableStringWithCharLimit256 = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        identifier: "EmptiableStringWithCharLimit256",
        expected: "a string with at most 256 code points",
      }),
    ),
);

export type EmptiableStringWithCharLimit256 =
  typeof EmptiableStringWithCharLimit256.Type;

export const MaximumExecutionFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("One_Hour"),
    Schema.Literal("Three_Hours"),
    Schema.Literal("Six_Hours"),
    Schema.Literal("Twelve_Hours"),
    Schema.Literal("TwentyFour_Hours"),
  ]).annotate({ identifier: "MaximumExecutionFrequency" }),
);

export type MaximumExecutionFrequency = typeof MaximumExecutionFrequency.Type;

export const ConfigRuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETING"),
    Schema.Literal("DELETING_RESULTS"),
    Schema.Literal("EVALUATING"),
  ]).annotate({ identifier: "ConfigRuleState" }),
);

export type ConfigRuleState = typeof ConfigRuleState.Type;

export const AggregatedSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACCOUNT"),
    Schema.Literal("ORGANIZATION"),
  ]).annotate({ identifier: "AggregatedSourceType" }),
);

export type AggregatedSourceType = typeof AggregatedSourceType.Type;

export const ConfigurationAggregatorArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_11.annotate({ identifier: "ConfigurationAggregatorArn" }),
  ),
);

export type ConfigurationAggregatorArn = typeof ConfigurationAggregatorArn.Type;

export const RecorderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("Success"),
    Schema.Literal("Failure"),
    Schema.Literal("NotApplicable"),
  ]).annotate({ identifier: "RecorderStatus" }),
);

export type RecorderStatus = typeof RecorderStatus.Type;

export const StringWithCharLimit128 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "StringWithCharLimit128",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type StringWithCharLimit128 = typeof StringWithCharLimit128.Type;

export const ConformancePackId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ConformancePackId",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ConformancePackId = typeof ConformancePackId.Type;

export const ConformancePackState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_COMPLETE"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "ConformancePackState" }),
);

export type ConformancePackState = typeof ConformancePackState.Type;

export const StackArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "StackArn",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type StackArn = typeof StackArn.Type;

export const ConformancePackStatusReason = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        identifier: "ConformancePackStatusReason",
        expected: "a string with at most 2000 code points",
      }),
    ),
);

export type ConformancePackStatusReason =
  typeof ConformancePackStatusReason.Type;

export const OrganizationRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_SUCCESSFUL"),
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_SUCCESSFUL"),
    Schema.Literal("DELETE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("UPDATE_SUCCESSFUL"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "OrganizationRuleStatus" }),
);

export type OrganizationRuleStatus = typeof OrganizationRuleStatus.Type;

export const OrganizationResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_SUCCESSFUL"),
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_SUCCESSFUL"),
    Schema.Literal("DELETE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("UPDATE_SUCCESSFUL"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "OrganizationResourceStatus" }),
);

export type OrganizationResourceStatus = typeof OrganizationResourceStatus.Type;

export const RemediationTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("SSM_DOCUMENT").annotate({
    identifier: "RemediationTargetType",
  }),
);

export type RemediationTargetType = typeof RemediationTargetType.Type;

export const RemediationExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("QUEUED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("FAILED"),
    Schema.Literal("UNKNOWN"),
  ]).annotate({ identifier: "RemediationExecutionState" }),
);

export type RemediationExecutionState = typeof RemediationExecutionState.Type;

export const AggregateConformancePackComplianceCount =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      CompliantConformancePackCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      NonCompliantConformancePackCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "AggregateConformancePackComplianceCount" }),
  );

export type AggregateConformancePackComplianceCount =
  typeof AggregateConformancePackComplianceCount.Type;

export const ComplianceContributorCount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CappedCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CapExceeded: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ComplianceContributorCount" }),
);

export type ComplianceContributorCount = typeof ComplianceContributorCount.Type;

export const Annotation = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "Annotation",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type Annotation = typeof Annotation.Type;

export const ConnectorName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ConnectorName",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ConnectorName = typeof ConnectorName.Type;

export const MemberAccountRuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE_SUCCESSFUL"),
    Schema.Literal("CREATE_IN_PROGRESS"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("DELETE_SUCCESSFUL"),
    Schema.Literal("DELETE_FAILED"),
    Schema.Literal("DELETE_IN_PROGRESS"),
    Schema.Literal("UPDATE_SUCCESSFUL"),
    Schema.Literal("UPDATE_IN_PROGRESS"),
    Schema.Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "MemberAccountRuleStatus" }),
);

export type MemberAccountRuleStatus = typeof MemberAccountRuleStatus.Type;

export const OrganizationResourceDetailedStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("CREATE_SUCCESSFUL"),
      Schema.Literal("CREATE_IN_PROGRESS"),
      Schema.Literal("CREATE_FAILED"),
      Schema.Literal("DELETE_SUCCESSFUL"),
      Schema.Literal("DELETE_FAILED"),
      Schema.Literal("DELETE_IN_PROGRESS"),
      Schema.Literal("UPDATE_SUCCESSFUL"),
      Schema.Literal("UPDATE_IN_PROGRESS"),
      Schema.Literal("UPDATE_FAILED"),
    ]).annotate({ identifier: "OrganizationResourceDetailedStatus" }),
  );

export type OrganizationResourceDetailedStatus =
  typeof OrganizationResourceDetailedStatus.Type;

export const ResourceEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("SUCCEEDED"),
  ]).annotate({ identifier: "ResourceEvaluationStatus" }),
);

export type ResourceEvaluationStatus = typeof ResourceEvaluationStatus.Type;

export const EvaluationContextIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        identifier: "EvaluationContextIdentifier",
        expected: "a string with at most 128 code points",
      }),
    ),
);

export type EvaluationContextIdentifier =
  typeof EvaluationContextIdentifier.Type;

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(51200).annotate({
      identifier: "ResourceConfiguration",
      expected: "a string with at most 51200 code points",
    }),
  ),
);

export type ResourceConfiguration = typeof ResourceConfiguration.Type;

export const ResourceConfigurationSchemaType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("CFN_RESOURCE_SCHEMA").annotate({
      identifier: "ResourceConfigurationSchemaType",
    }),
);

export type ResourceConfigurationSchemaType =
  typeof ResourceConfigurationSchemaType.Type;

export const QueryId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
    schemaPattern_12.annotate({ identifier: "QueryId" }),
  ),
);

export type QueryId = typeof QueryId.Type;

export const QueryDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_13.annotate({ identifier: "QueryDescription" }),
  ),
);

export type QueryDescription = typeof QueryDescription.Type;

export const QueryExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_13.annotate({ identifier: "QueryExpression" }),
  ),
);

export type QueryExpression = typeof QueryExpression.Type;

export const ConfigurationRecorderFilterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Literal("recordingScope").annotate({
      identifier: "ConfigurationRecorderFilterName",
    }),
);

export type ConfigurationRecorderFilterName =
  typeof ConfigurationRecorderFilterName.Type;

export const ConfigurationRecorderFilterValue =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      schemaPattern_14.annotate({
        identifier: "ConfigurationRecorderFilterValue",
      }),
    ),
  );

export type ConfigurationRecorderFilterValue =
  typeof ConfigurationRecorderFilterValue.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("AZURE").annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const ConnectorFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("provider").annotate({ identifier: "ConnectorFilterName" }),
);

export type ConnectorFilterName = typeof ConnectorFilterName.Type;

export const AzureTenantIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "AzureTenantIdentifier",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type AzureTenantIdentifier = typeof AzureTenantIdentifier.Type;

export const TimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "TimeWindow" }),
);

export type TimeWindow = typeof TimeWindow.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "ParameterName",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ParameterName = typeof ParameterName.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "ParameterValue",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type ParameterValue = typeof ParameterValue.Type;

export const SSMDocumentName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_15.annotate({ identifier: "SSMDocumentName" }),
  ),
);

export type SSMDocumentName = typeof SSMDocumentName.Type;

export const SSMDocumentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_16.annotate({ identifier: "SSMDocumentVersion" }),
  ),
);

export type SSMDocumentVersion = typeof SSMDocumentVersion.Type;

export const StringWithCharLimit256Min0 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "StringWithCharLimit256Min0",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type StringWithCharLimit256Min0 = typeof StringWithCharLimit256Min0.Type;

export const StringWithCharLimit768 = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(768).annotate({
      identifier: "StringWithCharLimit768",
      expected: "a string with at most 768 code points",
    }),
  ),
);

export type StringWithCharLimit768 = typeof StringWithCharLimit768.Type;

export const OrganizationConfigRuleTriggerType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ConfigurationItemChangeNotification"),
      Schema.Literal("OversizedConfigurationItemChangeNotification"),
      Schema.Literal("ScheduledNotification"),
    ]).annotate({ identifier: "OrganizationConfigRuleTriggerType" }),
  );

export type OrganizationConfigRuleTriggerType =
  typeof OrganizationConfigRuleTriggerType.Type;

export const OrganizationConfigRuleTriggerTypeNoSN =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("ConfigurationItemChangeNotification"),
      Schema.Literal("OversizedConfigurationItemChangeNotification"),
    ]).annotate({ identifier: "OrganizationConfigRuleTriggerTypeNoSN" }),
  );

export type OrganizationConfigRuleTriggerTypeNoSN =
  typeof OrganizationConfigRuleTriggerTypeNoSN.Type;

export const PolicyRuntime = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_17.annotate({ identifier: "PolicyRuntime" }),
  ),
);

export type PolicyRuntime = typeof PolicyRuntime.Type;

export const ScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ScopeType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ScopeType = typeof ScopeType.Type;

export const ScopeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ScopeValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ScopeValue = typeof ScopeValue.Type;

export const ThirdPartyCloudRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ThirdPartyCloudRegion",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ThirdPartyCloudRegion = typeof ThirdPartyCloudRegion.Type;

export const FieldInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "FieldInfo" }),
);

export type FieldInfo = typeof FieldInfo.Type;

export const Owner = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CUSTOM_LAMBDA"),
    Schema.Literal("AWS"),
    Schema.Literal("CUSTOM_POLICY"),
  ]).annotate({ identifier: "Owner" }),
);

export type Owner = typeof Owner.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Success"),
    Schema.Literal("Failure"),
    Schema.Literal("Not_Applicable"),
  ]).annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const SsmControls = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConcurrentExecutionRatePercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    ErrorPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }).annotate({ identifier: "SsmControls" }),
);

export type SsmControls = typeof SsmControls.Type;

export const RemediationExecutionStepState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("SUCCEEDED"),
      Schema.Literal("PENDING"),
      Schema.Literal("FAILED"),
      Schema.Literal("IN_PROGRESS"),
      Schema.Literal("EXITED"),
      Schema.Literal("UNKNOWN"),
    ]).annotate({ identifier: "RemediationExecutionStepState" }),
);

export type RemediationExecutionStepState =
  typeof RemediationExecutionStepState.Type;

export const AggregatorFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("INCLUDE").annotate({ identifier: "AggregatorFilterType" }),
);

export type AggregatorFilterType = typeof AggregatorFilterType.Type;

export const ResourceTypeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_18.annotate({ identifier: "ResourceTypeValue" }),
  ),
);

export type ResourceTypeValue = typeof ResourceTypeValue.Type;

export const ServicePrincipalValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_6.annotate({ identifier: "ServicePrincipalValue" }),
  ),
);

export type ServicePrincipalValue = typeof ServicePrincipalValue.Type;

export const AzureClientIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "AzureClientIdentifier",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type AzureClientIdentifier = typeof AzureClientIdentifier.Type;

export const RecordingStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALL_SUPPORTED_RESOURCE_TYPES"),
    Schema.Literal("INCLUSION_BY_RESOURCE_TYPES"),
    Schema.Literal("EXCLUSION_BY_RESOURCE_TYPES"),
  ]).annotate({ identifier: "RecordingStrategyType" }),
);

export type RecordingStrategyType = typeof RecordingStrategyType.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "Description",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type Description = typeof Description.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("aws.config").annotate({ identifier: "EventSource" }),
);

export type EventSource = typeof EventSource.Type;

export const MessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ConfigurationItemChangeNotification"),
    Schema.Literal("ConfigurationSnapshotDeliveryCompleted"),
    Schema.Literal("ScheduledNotification"),
    Schema.Literal("OversizedConfigurationItemChangeNotification"),
  ]).annotate({ identifier: "MessageType" }),
);

export type MessageType = typeof MessageType.Type;

export const ResourceValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("RESOURCE_ID").annotate({ identifier: "ResourceValueType" }),
);

export type ResourceValueType = typeof ResourceValueType.Type;

export const DeleteConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: AmazonResourceName,
  }),
);

export type DeleteConnectorRequest = typeof DeleteConnectorRequest.Type;

export const GetConnectorRequest = DeleteConnectorRequest;

export type GetConnectorRequest = typeof GetConnectorRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: AmazonResourceName,
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutConnectorResponse = DeleteConnectorRequest;

export type PutConnectorResponse = typeof PutConnectorResponse.Type;

export const AssociateResourceTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigurationRecorderArn: AmazonResourceName,
      ResourceTypes: Schema.Array(ResourceType),
    }),
);

export type AssociateResourceTypesRequest =
  typeof AssociateResourceTypesRequest.Type;

export const DisassociateResourceTypesRequest = AssociateResourceTypesRequest;

export type DisassociateResourceTypesRequest =
  typeof DisassociateResourceTypesRequest.Type;

export const ResourceCount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Schema.optionalKey(ResourceType),
    count: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "ResourceCount" }),
);

export type ResourceCount = typeof ResourceCount.Type;

export const ExclusionByResourceTypes = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceTypes: Schema.optionalKey(Schema.Array(ResourceType)),
  }).annotate({ identifier: "ExclusionByResourceTypes" }),
);

export type ExclusionByResourceTypes = typeof ExclusionByResourceTypes.Type;

export const DeleteConfigurationAggregatorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
    }),
  );

export type DeleteConfigurationAggregatorRequest =
  typeof DeleteConfigurationAggregatorRequest.Type;

export const DescribeConfigurationAggregatorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorNames: Schema.optionalKey(
        Schema.Array(ConfigurationAggregatorName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type DescribeConfigurationAggregatorsRequest =
  typeof DescribeConfigurationAggregatorsRequest.Type;

export const AccountAggregationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountIds: Schema.Array(AccountId).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    AllAwsRegions: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    AwsRegions: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }).annotate({ identifier: "AccountAggregationSource" }),
);

export type AccountAggregationSource = typeof AccountAggregationSource.Type;

export const DeleteAggregationAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AuthorizedAccountId: AccountId,
      AuthorizedAwsRegion: AwsRegion,
    }),
  );

export type DeleteAggregationAuthorizationRequest =
  typeof DeleteAggregationAuthorizationRequest.Type;

export const DeletePendingAggregationRequestRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RequesterAccountId: AccountId,
      RequesterAwsRegion: AwsRegion,
    }),
  );

export type DeletePendingAggregationRequestRequest =
  typeof DeletePendingAggregationRequestRequest.Type;

export const AggregationAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AggregationAuthorizationArn: Schema.optionalKey(Schema.String),
    AuthorizedAccountId: Schema.optionalKey(AccountId),
    AuthorizedAwsRegion: Schema.optionalKey(AwsRegion),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AggregationAuthorization" }),
);

export type AggregationAuthorization = typeof AggregationAuthorization.Type;

export const PendingAggregationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RequesterAccountId: Schema.optionalKey(AccountId),
    RequesterAwsRegion: Schema.optionalKey(AwsRegion),
  }).annotate({ identifier: "PendingAggregationRequest" }),
);

export type PendingAggregationRequest = typeof PendingAggregationRequest.Type;

export const ConfigRuleComplianceSummaryFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
      AwsRegion: Schema.optionalKey(AwsRegion),
    }).annotate({ identifier: "ConfigRuleComplianceSummaryFilters" }),
  );

export type ConfigRuleComplianceSummaryFilters =
  typeof ConfigRuleComplianceSummaryFilters.Type;

export const AggregateConformancePackComplianceSummaryFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
      AwsRegion: Schema.optionalKey(AwsRegion),
    }).annotate({
      identifier: "AggregateConformancePackComplianceSummaryFilters",
    }),
  );

export type AggregateConformancePackComplianceSummaryFilters =
  typeof AggregateConformancePackComplianceSummaryFilters.Type;

export const ResourceCountFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(ResourceType),
    AccountId: Schema.optionalKey(AccountId),
    Region: Schema.optionalKey(AwsRegion),
  }).annotate({ identifier: "ResourceCountFilters" }),
);

export type ResourceCountFilters = typeof ResourceCountFilters.Type;

export const DeleteConfigRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: ConfigRuleName,
  }),
);

export type DeleteConfigRuleRequest = typeof DeleteConfigRuleRequest.Type;

export const DeleteRemediationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceType: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteRemediationConfigurationRequest =
  typeof DeleteRemediationConfigurationRequest.Type;

export const DescribeConfigRuleEvaluationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleNames: Schema.optionalKey(
        Schema.Array(ConfigRuleName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(50).annotate({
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
    Schema.Struct({
      ConfigRuleNames: Schema.Array(ConfigRuleName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    }),
  );

export type DescribeRemediationConfigurationsRequest =
  typeof DescribeRemediationConfigurationsRequest.Type;

export const GetCustomRulePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: Schema.optionalKey(ConfigRuleName),
  }),
);

export type GetCustomRulePolicyRequest = typeof GetCustomRulePolicyRequest.Type;

export const StartConfigRulesEvaluationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleNames: Schema.optionalKey(
        Schema.Array(ConfigRuleName).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
    }),
  );

export type StartConfigRulesEvaluationRequest =
  typeof StartConfigRulesEvaluationRequest.Type;

export const ConfigRuleEvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: Schema.optionalKey(ConfigRuleName),
    ConfigRuleArn: Schema.optionalKey(Schema.String),
    ConfigRuleId: Schema.optionalKey(Schema.String),
    LastSuccessfulInvocationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastFailedInvocationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastSuccessfulEvaluationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastFailedEvaluationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    FirstActivatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastDeactivatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastErrorCode: Schema.optionalKey(Schema.String),
    LastErrorMessage: Schema.optionalKey(Schema.String),
    FirstEvaluationStarted: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    LastDebugLogDeliveryStatus: Schema.optionalKey(Schema.String),
    LastDebugLogDeliveryStatusReason: Schema.optionalKey(Schema.String),
    LastDebugLogDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ConfigRuleEvaluationStatus" }),
);

export type ConfigRuleEvaluationStatus = typeof ConfigRuleEvaluationStatus.Type;

export const DeleteConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationRecorderName: RecorderName,
    }),
  );

export type DeleteConfigurationRecorderRequest =
  typeof DeleteConfigurationRecorderRequest.Type;

export const DeleteServiceLinkedConfigurationRecorderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: AmazonResourceName,
      Name: RecorderName,
    }),
  );

export type DeleteServiceLinkedConfigurationRecorderResponse =
  typeof DeleteServiceLinkedConfigurationRecorderResponse.Type;

export const PutServiceLinkedConfigurationRecorderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Schema.optionalKey(AmazonResourceName),
      Name: Schema.optionalKey(RecorderName),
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
    Schema.Struct({
      ConformancePackName: ConformancePackName,
    }),
);

export type DeleteConformancePackRequest =
  typeof DeleteConformancePackRequest.Type;

export const DescribeConformancePackStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackNames: Schema.optionalKey(
        Schema.Array(ConformancePackName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConformancePackStatusRequest =
  typeof DescribeConformancePackStatusRequest.Type;

export const DescribeConformancePacksRequest =
  DescribeConformancePackStatusRequest;

export type DescribeConformancePacksRequest =
  typeof DescribeConformancePacksRequest.Type;

export const GetConformancePackComplianceSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackNames: Schema.Array(ConformancePackName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetConformancePackComplianceSummaryRequest =
  typeof GetConformancePackComplianceSummaryRequest.Type;

export const ConformancePackComplianceScoresFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackNames: Schema.Array(ConformancePackName).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    }).annotate({ identifier: "ConformancePackComplianceScoresFilters" }),
  );

export type ConformancePackComplianceScoresFilters =
  typeof ConformancePackComplianceScoresFilters.Type;

export const ConformancePackComplianceScore = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Score: Schema.optionalKey(Schema.String),
      ConformancePackName: Schema.optionalKey(ConformancePackName),
      LastUpdatedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ConformancePackComplianceScore" }),
);

export type ConformancePackComplianceScore =
  typeof ConformancePackComplianceScore.Type;

export const DeleteDeliveryChannelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DeliveryChannelName: ChannelName,
    }),
);

export type DeleteDeliveryChannelRequest =
  typeof DeleteDeliveryChannelRequest.Type;

export const DeliverConfigSnapshotRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deliveryChannelName: ChannelName,
    }),
);

export type DeliverConfigSnapshotRequest =
  typeof DeliverConfigSnapshotRequest.Type;

export const DescribeDeliveryChannelStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeliveryChannelNames: Schema.optionalKey(Schema.Array(ChannelName)),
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
    Schema.Struct({
      ConfigRuleName: StringWithCharLimit64,
    }),
);

export type DeleteEvaluationResultsRequest =
  typeof DeleteEvaluationResultsRequest.Type;

export const DescribeOrganizationConfigRuleStatusesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRuleNames: Schema.optionalKey(
        Schema.Array(StringWithCharLimit64).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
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
    Schema.Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
    }),
  );

export type DeleteOrganizationConformancePackRequest =
  typeof DeleteOrganizationConformancePackRequest.Type;

export const DescribeOrganizationConformancePackStatusesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackNames: Schema.optionalKey(
        Schema.Array(OrganizationConformancePackName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      ResourceType: ResourceTypeString,
      ResourceId: ResourceId,
    }),
);

export type DeleteResourceConfigRequest =
  typeof DeleteResourceConfigRequest.Type;

export const ListDiscoveredResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceType: ResourceType,
      resourceIds: Schema.optionalKey(Schema.Array(ResourceId)),
      resourceName: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      includeDeletedResources: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDiscoveredResourcesRequest =
  typeof ListDiscoveredResourcesRequest.Type;

export const AggregateResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SourceAccountId: AccountId,
      SourceRegion: AwsRegion,
      ResourceId: ResourceId,
      ResourceType: ResourceType,
      ResourceName: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "AggregateResourceIdentifier" }),
);

export type AggregateResourceIdentifier =
  typeof AggregateResourceIdentifier.Type;

export const ResourceKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: ResourceType,
    resourceId: ResourceId,
  }).annotate({ identifier: "ResourceKey" }),
);

export type ResourceKey = typeof ResourceKey.Type;

export const ResourceFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountId),
    ResourceId: Schema.optionalKey(ResourceId),
    ResourceName: Schema.optionalKey(Schema.String),
    Region: Schema.optionalKey(AwsRegion),
  }).annotate({ identifier: "ResourceFilters" }),
);

export type ResourceFilters = typeof ResourceFilters.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Schema.optionalKey(ResourceType),
    resourceId: Schema.optionalKey(ResourceId),
    resourceName: Schema.optionalKey(Schema.String),
    resourceDeletionTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ResourceIdentifier" }),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceType: Schema.optionalKey(ResourceType),
    resourceId: Schema.optionalKey(ResourceId),
    resourceName: Schema.optionalKey(Schema.String),
    relationshipName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Relationship" }),
);

export type Relationship = typeof Relationship.Type;

export const DeleteRetentionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RetentionConfigurationName: RetentionConfigurationName,
    }),
  );

export type DeleteRetentionConfigurationRequest =
  typeof DeleteRetentionConfigurationRequest.Type;

export const DescribeRetentionConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RetentionConfigurationNames: Schema.optionalKey(
        Schema.Array(RetentionConfigurationName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRetentionConfigurationsRequest =
  typeof DescribeRetentionConfigurationsRequest.Type;

export const RetentionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: RetentionConfigurationName,
    RetentionPeriodInDays: Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
      Schema.isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
      Schema.isLessThanOrEqualTo(2557).annotate({
        expected: "a value less than or equal to 2557",
      }),
    ),
  }).annotate({ identifier: "RetentionConfiguration" }),
);

export type RetentionConfiguration = typeof RetentionConfiguration.Type;

export const DeleteServiceLinkedConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServicePrincipal: Schema.optionalKey(ServicePrincipal),
      Arn: Schema.optionalKey(AmazonResourceName),
    }),
  );

export type DeleteServiceLinkedConfigurationRecorderRequest =
  typeof DeleteServiceLinkedConfigurationRecorderRequest.Type;

export const DescribeConfigurationRecorderStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationRecorderNames: Schema.optionalKey(
        Schema.Array(RecorderName),
      ),
      ServicePrincipal: Schema.optionalKey(ServicePrincipal),
      Arn: Schema.optionalKey(AmazonResourceName),
    }),
  );

export type DescribeConfigurationRecorderStatusRequest =
  typeof DescribeConfigurationRecorderStatusRequest.Type;

export const DescribeConfigurationRecordersRequest =
  DescribeConfigurationRecorderStatusRequest;

export type DescribeConfigurationRecordersRequest =
  typeof DescribeConfigurationRecordersRequest.Type;

export const DeleteStoredQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryName: QueryName,
  }),
);

export type DeleteStoredQueryRequest = typeof DeleteStoredQueryRequest.Type;

export const GetStoredQueryRequest = DeleteStoredQueryRequest;

export type GetStoredQueryRequest = typeof GetStoredQueryRequest.Type;

export const DescribeComplianceByConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleNames: Schema.optionalKey(
        Schema.Array(ConfigRuleName).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      ComplianceTypes: Schema.optionalKey(
        Schema.Array(ComplianceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeComplianceByConfigRuleRequest =
  typeof DescribeComplianceByConfigRuleRequest.Type;

export const GetAggregateComplianceDetailsByConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ConfigRuleName: ConfigRuleName,
      AccountId: AccountId,
      AwsRegion: AwsRegion,
      ComplianceType: Schema.optionalKey(ComplianceType),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateComplianceDetailsByConfigRuleRequest =
  typeof GetAggregateComplianceDetailsByConfigRuleRequest.Type;

export const GetComplianceDetailsByConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleName: StringWithCharLimit64,
      ComplianceTypes: Schema.optionalKey(
        Schema.Array(ComplianceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetComplianceDetailsByConfigRuleRequest =
  typeof GetComplianceDetailsByConfigRuleRequest.Type;

export const ConfigRuleComplianceFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigRuleName: Schema.optionalKey(ConfigRuleName),
      ComplianceType: Schema.optionalKey(ComplianceType),
      AccountId: Schema.optionalKey(AccountId),
      AwsRegion: Schema.optionalKey(AwsRegion),
    }).annotate({ identifier: "ConfigRuleComplianceFilters" }),
);

export type ConfigRuleComplianceFilters =
  typeof ConfigRuleComplianceFilters.Type;

export const GetComplianceSummaryByResourceTypeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceTypes: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }),
  );

export type GetComplianceSummaryByResourceTypeRequest =
  typeof GetComplianceSummaryByResourceTypeRequest.Type;

export const GetDiscoveredResourceCountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      resourceTypes: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetDiscoveredResourceCountsRequest =
  typeof GetDiscoveredResourceCountsRequest.Type;

export const PutOrganizationConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRuleArn: Schema.optionalKey(StringWithCharLimit256),
    }),
  );

export type PutOrganizationConfigRuleResponse =
  typeof PutOrganizationConfigRuleResponse.Type;

export const PutOrganizationConformancePackResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackArn: Schema.optionalKey(
        StringWithCharLimit256,
      ),
    }),
  );

export type PutOrganizationConformancePackResponse =
  typeof PutOrganizationConformancePackResponse.Type;

export const GroupedResourceCount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: StringWithCharLimit256,
    ResourceCount: Schema.Number.annotate({
      format: "int64",
      default: 0,
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  }).annotate({ identifier: "GroupedResourceCount" }),
);

export type GroupedResourceCount = typeof GroupedResourceCount.Type;

export const StaticValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Values: Schema.Array(StringWithCharLimit256).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
  }).annotate({ identifier: "StaticValue" }),
);

export type StaticValue = typeof StaticValue.Type;

export const DescribeComplianceByResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceType: Schema.optionalKey(StringWithCharLimit256),
      ResourceId: Schema.optionalKey(BaseResourceId),
      ComplianceTypes: Schema.optionalKey(
        Schema.Array(ComplianceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeComplianceByResourceRequest =
  typeof DescribeComplianceByResourceRequest.Type;

export const Evaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceResourceType: StringWithCharLimit256,
    ComplianceResourceId: BaseResourceId,
    ComplianceType: ComplianceType,
    Annotation: Schema.optionalKey(StringWithCharLimit256),
    OrderingTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "Evaluation" }),
);

export type Evaluation = typeof Evaluation.Type;

export const ExternalEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceResourceType: StringWithCharLimit256,
    ComplianceResourceId: BaseResourceId,
    ComplianceType: ComplianceType,
    Annotation: Schema.optionalKey(StringWithCharLimit256),
    OrderingTimestamp: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ExternalEvaluation" }),
);

export type ExternalEvaluation = typeof ExternalEvaluation.Type;

export const DescribeConfigurationAggregatorSourcesStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      UpdateStatus: Schema.optionalKey(
        Schema.Array(AggregatedSourceStatusType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      ResourceType: Schema.optionalKey(StringWithCharLimit256),
      ResourceId: Schema.optionalKey(BaseResourceId),
      ComplianceTypes: Schema.optionalKey(
        Schema.Array(ComplianceType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(3).annotate({
            expected: "a value with a length of at most 3",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
      ResourceEvaluationId: Schema.optionalKey(ResourceEvaluationId),
    }),
  );

export type GetComplianceDetailsByResourceRequest =
  typeof GetComplianceDetailsByResourceRequest.Type;

export const GetResourceEvaluationSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceEvaluationId: ResourceEvaluationId,
    }),
  );

export type GetResourceEvaluationSummaryRequest =
  typeof GetResourceEvaluationSummaryRequest.Type;

export const StartResourceEvaluationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceEvaluationId: Schema.optionalKey(ResourceEvaluationId),
    }),
);

export type StartResourceEvaluationResponse =
  typeof StartResourceEvaluationResponse.Type;

export const GetCustomRulePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyText: Schema.optionalKey(PolicyText),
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
    Schema.Struct({
      resourceType: ResourceType,
      resourceId: ResourceId,
      laterTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      earlierTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      chronologicalOrder: Schema.optionalKey(ChronologicalOrder),
      limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type GetResourceConfigHistoryRequest =
  typeof GetResourceConfigHistoryRequest.Type;

export const ResourceEvaluation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceEvaluationId: Schema.optionalKey(ResourceEvaluationId),
    EvaluationMode: Schema.optionalKey(EvaluationMode),
    EvaluationStartTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ResourceEvaluation" }),
);

export type ResourceEvaluation = typeof ResourceEvaluation.Type;

export const EvaluationModeConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Mode: Schema.optionalKey(EvaluationMode),
    }).annotate({ identifier: "EvaluationModeConfiguration" }),
);

export type EvaluationModeConfiguration =
  typeof EvaluationModeConfiguration.Type;

export const EvaluationResultQualifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: Schema.optionalKey(ConfigRuleName),
    ResourceType: Schema.optionalKey(StringWithCharLimit256),
    ResourceId: Schema.optionalKey(BaseResourceId),
    EvaluationMode: Schema.optionalKey(EvaluationMode),
  }).annotate({ identifier: "EvaluationResultQualifier" }),
);

export type EvaluationResultQualifier = typeof EvaluationResultQualifier.Type;

export const PutConformancePackResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConformancePackArn: Schema.optionalKey(ConformancePackArn),
  }),
);

export type PutConformancePackResponse = typeof PutConformancePackResponse.Type;

export const RemediationExceptionResourceKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceType: Schema.optionalKey(StringWithCharLimit256),
      ResourceId: Schema.optionalKey(StringWithCharLimit1024),
    }).annotate({ identifier: "RemediationExceptionResourceKey" }),
);

export type RemediationExceptionResourceKey =
  typeof RemediationExceptionResourceKey.Type;

export const RemediationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: ConfigRuleName,
    ResourceType: StringWithCharLimit256,
    ResourceId: StringWithCharLimit1024,
    Message: Schema.optionalKey(StringWithCharLimit1024),
    ExpirationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "RemediationException" }),
);

export type RemediationException = typeof RemediationException.Type;

export const PutResourceConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: ResourceTypeString,
    SchemaVersionId: SchemaVersionId,
    ResourceId: ResourceId,
    ResourceName: Schema.optionalKey(Schema.String),
    Configuration: Schema.String,
    Tags: Schema.optionalKey(Tags),
  }),
);

export type PutResourceConfigRequest = typeof PutResourceConfigRequest.Type;

export const PutStoredQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryArn: Schema.optionalKey(QueryArn),
  }),
);

export type PutStoredQueryResponse = typeof PutStoredQueryResponse.Type;

export const SelectAggregateResourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Expression: Expression,
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type SelectAggregateResourceConfigRequest =
  typeof SelectAggregateResourceConfigRequest.Type;

export const SelectResourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Expression: Expression,
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type SelectResourceConfigRequest =
  typeof SelectResourceConfigRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: AmazonResourceName,
    TagKeys: Schema.Array(TagKey).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const BaseConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    version: Schema.optionalKey(Schema.String),
    accountId: Schema.optionalKey(AccountId),
    configurationItemCaptureTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    configurationItemStatus: Schema.optionalKey(ConfigurationItemStatus),
    configurationStateId: Schema.optionalKey(Schema.String),
    arn: Schema.optionalKey(Schema.String),
    resourceType: Schema.optionalKey(ResourceType),
    resourceId: Schema.optionalKey(ResourceId),
    resourceName: Schema.optionalKey(Schema.String),
    awsRegion: Schema.optionalKey(AwsRegion),
    availabilityZone: Schema.optionalKey(Schema.String),
    resourceCreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    configuration: Schema.optionalKey(Schema.String),
    supplementaryConfiguration: Schema.optionalKey(SupplementaryConfiguration),
    recordingFrequency: Schema.optionalKey(RecordingFrequency),
    configurationItemDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "BaseConfigurationItem" }),
);

export type BaseConfigurationItem = typeof BaseConfigurationItem.Type;

export const AggregateConformancePackComplianceFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackName: Schema.optionalKey(ConformancePackName),
      ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
      AccountId: Schema.optionalKey(AccountId),
      AwsRegion: Schema.optionalKey(AwsRegion),
    }).annotate({ identifier: "AggregateConformancePackComplianceFilters" }),
  );

export type AggregateConformancePackComplianceFilters =
  typeof AggregateConformancePackComplianceFilters.Type;

export const ConformancePackComplianceFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleNames: Schema.optionalKey(
        Schema.Array(StringWithCharLimit64).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
    }).annotate({ identifier: "ConformancePackComplianceFilters" }),
  );

export type ConformancePackComplianceFilters =
  typeof ConformancePackComplianceFilters.Type;

export const ConformancePackEvaluationFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleNames: Schema.optionalKey(
        Schema.Array(StringWithCharLimit64).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
      ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
      ResourceType: Schema.optionalKey(StringWithCharLimit256),
      ResourceIds: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    }).annotate({ identifier: "ConformancePackEvaluationFilters" }),
  );

export type ConformancePackEvaluationFilters =
  typeof ConformancePackEvaluationFilters.Type;

export const ConformancePackComplianceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackComplianceStatus: ConformancePackComplianceType,
    }).annotate({ identifier: "ConformancePackComplianceSummary" }),
  );

export type ConformancePackComplianceSummary =
  typeof ConformancePackComplianceSummary.Type;

export const AggregateConformancePackCompliance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
      CompliantRuleCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      NonCompliantRuleCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      TotalRuleCount: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "AggregateConformancePackCompliance" }),
  );

export type AggregateConformancePackCompliance =
  typeof AggregateConformancePackCompliance.Type;

export const DescribeConfigRulesFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvaluationMode: Schema.optionalKey(EvaluationMode),
    RuleEvaluationVisibility: Schema.optionalKey(RuleEvaluationVisibility),
  }).annotate({ identifier: "DescribeConfigRulesFilters" }),
);

export type DescribeConfigRulesFilters = typeof DescribeConfigRulesFilters.Type;

export const ConfigSnapshotDeliveryProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deliveryFrequency: Schema.optionalKey(MaximumExecutionFrequency),
    }).annotate({ identifier: "ConfigSnapshotDeliveryProperties" }),
  );

export type ConfigSnapshotDeliveryProperties =
  typeof ConfigSnapshotDeliveryProperties.Type;

export const AggregatedSourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SourceId: Schema.optionalKey(Schema.String),
    SourceType: Schema.optionalKey(AggregatedSourceType),
    AwsRegion: Schema.optionalKey(AwsRegion),
    LastUpdateStatus: Schema.optionalKey(AggregatedSourceStatusType),
    LastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastErrorCode: Schema.optionalKey(Schema.String),
    LastErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AggregatedSourceStatus" }),
);

export type AggregatedSourceStatus = typeof AggregatedSourceStatus.Type;

export const ConfigurationRecorderStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: Schema.optionalKey(AmazonResourceName),
      name: Schema.optionalKey(Schema.String),
      lastStartTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      lastStopTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      recording: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      lastStatus: Schema.optionalKey(RecorderStatus),
      lastErrorCode: Schema.optionalKey(Schema.String),
      lastErrorMessage: Schema.optionalKey(Schema.String),
      lastStatusChangeTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      servicePrincipal: Schema.optionalKey(ServicePrincipal),
    }).annotate({ identifier: "ConfigurationRecorderStatus" }),
);

export type ConfigurationRecorderStatus =
  typeof ConfigurationRecorderStatus.Type;

export const ConformancePackRuleCompliance = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigRuleName: Schema.optionalKey(ConfigRuleName),
      ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
      Controls: Schema.optionalKey(
        Schema.Array(StringWithCharLimit128).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
      ),
    }).annotate({ identifier: "ConformancePackRuleCompliance" }),
);

export type ConformancePackRuleCompliance =
  typeof ConformancePackRuleCompliance.Type;

export const Scope = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceResourceTypes: Schema.optionalKey(
      Schema.Array(StringWithCharLimit256).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    TagKey: Schema.optionalKey(StringWithCharLimit128),
    TagValue: Schema.optionalKey(StringWithCharLimit256),
    ComplianceResourceId: Schema.optionalKey(BaseResourceId),
    ServicePrincipals: Schema.optionalKey(
      Schema.Array(StringWithCharLimit128).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "Scope" }),
);

export type Scope = typeof Scope.Type;

export const ConformancePackStatusDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackId: ConformancePackId,
      ConformancePackArn: ConformancePackArn,
      ConformancePackState: ConformancePackState,
      StackArn: StackArn,
      ConformancePackStatusReason: Schema.optionalKey(
        ConformancePackStatusReason,
      ),
      LastUpdateRequestedTime: Schema.Number.annotate({
        format: "double",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
      LastUpdateCompletedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "ConformancePackStatusDetail" }),
);

export type ConformancePackStatusDetail =
  typeof ConformancePackStatusDetail.Type;

export const OrganizationConfigRuleStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
      OrganizationRuleStatus: OrganizationRuleStatus,
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
      LastUpdateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "OrganizationConfigRuleStatus" }),
);

export type OrganizationConfigRuleStatus =
  typeof OrganizationConfigRuleStatus.Type;

export const OrganizationConformancePackStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      Status: OrganizationResourceStatus,
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
      LastUpdateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "OrganizationConformancePackStatus" }),
  );

export type OrganizationConformancePackStatus =
  typeof OrganizationConformancePackStatus.Type;

export const AggregateConformancePackComplianceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ComplianceSummary: Schema.optionalKey(
        AggregateConformancePackComplianceCount,
      ),
      GroupName: Schema.optionalKey(StringWithCharLimit256),
    }).annotate({ identifier: "AggregateConformancePackComplianceSummary" }),
  );

export type AggregateConformancePackComplianceSummary =
  typeof AggregateConformancePackComplianceSummary.Type;

export const ComplianceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CompliantResourceCount: Schema.optionalKey(ComplianceContributorCount),
    NonCompliantResourceCount: Schema.optionalKey(ComplianceContributorCount),
    ComplianceSummaryTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ComplianceSummary" }),
);

export type ComplianceSummary = typeof ComplianceSummary.Type;

export const Compliance = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ComplianceType: Schema.optionalKey(ComplianceType),
    ComplianceContributorCount: Schema.optionalKey(ComplianceContributorCount),
  }).annotate({ identifier: "Compliance" }),
);

export type Compliance = typeof Compliance.Type;

export const StatusDetailFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountId),
    MemberAccountRuleStatus: Schema.optionalKey(MemberAccountRuleStatus),
  }).annotate({ identifier: "StatusDetailFilters" }),
);

export type StatusDetailFilters = typeof StatusDetailFilters.Type;

export const MemberAccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountId: AccountId,
    ConfigRuleName: StringWithCharLimit64,
    MemberAccountRuleStatus: MemberAccountRuleStatus,
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
    LastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "MemberAccountStatus" }),
);

export type MemberAccountStatus = typeof MemberAccountStatus.Type;

export const OrganizationResourceDetailedStatusFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: Schema.optionalKey(AccountId),
      Status: Schema.optionalKey(OrganizationResourceDetailedStatus),
    }).annotate({ identifier: "OrganizationResourceDetailedStatusFilters" }),
  );

export type OrganizationResourceDetailedStatusFilters =
  typeof OrganizationResourceDetailedStatusFilters.Type;

export const OrganizationConformancePackDetailedStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AccountId: AccountId,
      ConformancePackName: StringWithCharLimit256,
      Status: OrganizationResourceDetailedStatus,
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
      LastUpdateTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "OrganizationConformancePackDetailedStatus" }),
  );

export type OrganizationConformancePackDetailedStatus =
  typeof OrganizationConformancePackDetailedStatus.Type;

export const EvaluationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Status: ResourceEvaluationStatus,
    FailureReason: Schema.optionalKey(StringWithCharLimit1024),
  }).annotate({ identifier: "EvaluationStatus" }),
);

export type EvaluationStatus = typeof EvaluationStatus.Type;

export const EvaluationContext = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvaluationContextIdentifier: Schema.optionalKey(
      EvaluationContextIdentifier,
    ),
  }).annotate({ identifier: "EvaluationContext" }),
);

export type EvaluationContext = typeof EvaluationContext.Type;

export const ResourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceId: BaseResourceId,
    ResourceType: StringWithCharLimit256,
    ResourceConfiguration: ResourceConfiguration,
    ResourceConfigurationSchemaType: Schema.optionalKey(
      ResourceConfigurationSchemaType,
    ),
  }).annotate({ identifier: "ResourceDetails" }),
);

export type ResourceDetails = typeof ResourceDetails.Type;

export const StoredQueryMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryId: QueryId,
    QueryArn: QueryArn,
    QueryName: QueryName,
    Description: Schema.optionalKey(QueryDescription),
  }).annotate({ identifier: "StoredQueryMetadata" }),
);

export type StoredQueryMetadata = typeof StoredQueryMetadata.Type;

export const StoredQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    QueryId: Schema.optionalKey(QueryId),
    QueryArn: Schema.optionalKey(QueryArn),
    QueryName: QueryName,
    Description: Schema.optionalKey(QueryDescription),
    Expression: Schema.optionalKey(QueryExpression),
  }).annotate({ identifier: "StoredQuery" }),
);

export type StoredQuery = typeof StoredQuery.Type;

export const ConfigurationRecorderFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      filterName: Schema.optionalKey(ConfigurationRecorderFilterName),
      filterValue: Schema.optionalKey(
        Schema.Array(ConfigurationRecorderFilterValue),
      ),
    }).annotate({ identifier: "ConfigurationRecorderFilter" }),
);

export type ConfigurationRecorderFilter =
  typeof ConfigurationRecorderFilter.Type;

export const ConfigurationRecorderSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      arn: AmazonResourceName,
      name: RecorderName,
      servicePrincipal: Schema.optionalKey(ServicePrincipal),
      recordingScope: RecordingScope,
      provider: Schema.optionalKey(Provider),
    }).annotate({ identifier: "ConfigurationRecorderSummary" }),
);

export type ConfigurationRecorderSummary =
  typeof ConfigurationRecorderSummary.Type;

export const ConnectorFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    filterName: Schema.optionalKey(ConnectorFilterName),
    filterValues: Schema.optionalKey(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
  }).annotate({ identifier: "ConnectorFilter" }),
);

export type ConnectorFilter = typeof ConnectorFilter.Type;

export const ConnectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: AmazonResourceName,
    name: ConnectorName,
    provider: Provider,
    tenantIdentifier: AzureTenantIdentifier,
    createdTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "ConnectorSummary" }),
);

export type ConnectorSummary = typeof ConnectorSummary.Type;

export const ResourceEvaluationFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvaluationMode: Schema.optionalKey(EvaluationMode),
    TimeWindow: Schema.optionalKey(TimeWindow),
    EvaluationContextIdentifier: Schema.optionalKey(
      EvaluationContextIdentifier,
    ),
  }).annotate({ identifier: "ResourceEvaluationFilters" }),
);

export type ResourceEvaluationFilters = typeof ResourceEvaluationFilters.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(TagKey),
    Value: Schema.optionalKey(TagValue),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ConformancePackInputParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ParameterName: ParameterName,
      ParameterValue: ParameterValue,
    }).annotate({ identifier: "ConformancePackInputParameter" }),
);

export type ConformancePackInputParameter =
  typeof ConformancePackInputParameter.Type;

export const TemplateSSMDocumentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DocumentName: SSMDocumentName,
    DocumentVersion: Schema.optionalKey(SSMDocumentVersion),
  }).annotate({ identifier: "TemplateSSMDocumentDetails" }),
);

export type TemplateSSMDocumentDetails = typeof TemplateSSMDocumentDetails.Type;

export const OrganizationManagedRuleMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(StringWithCharLimit256Min0),
      RuleIdentifier: StringWithCharLimit256,
      InputParameters: Schema.optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      ResourceIdScope: Schema.optionalKey(StringWithCharLimit768),
      TagKeyScope: Schema.optionalKey(StringWithCharLimit128),
      TagValueScope: Schema.optionalKey(StringWithCharLimit256),
    }).annotate({ identifier: "OrganizationManagedRuleMetadata" }),
);

export type OrganizationManagedRuleMetadata =
  typeof OrganizationManagedRuleMetadata.Type;

export const OrganizationCustomRuleMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Description: Schema.optionalKey(StringWithCharLimit256Min0),
      LambdaFunctionArn: StringWithCharLimit256,
      OrganizationConfigRuleTriggerTypes: Schema.Array(
        OrganizationConfigRuleTriggerType,
      ),
      InputParameters: Schema.optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      ResourceIdScope: Schema.optionalKey(StringWithCharLimit768),
      TagKeyScope: Schema.optionalKey(StringWithCharLimit128),
      TagValueScope: Schema.optionalKey(StringWithCharLimit256),
    }).annotate({ identifier: "OrganizationCustomRuleMetadata" }),
);

export type OrganizationCustomRuleMetadata =
  typeof OrganizationCustomRuleMetadata.Type;

export const OrganizationCustomPolicyRuleMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Description: Schema.optionalKey(StringWithCharLimit256Min0),
      OrganizationConfigRuleTriggerTypes: Schema.optionalKey(
        Schema.Array(OrganizationConfigRuleTriggerTypeNoSN),
      ),
      InputParameters: Schema.optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      ResourceIdScope: Schema.optionalKey(StringWithCharLimit768),
      TagKeyScope: Schema.optionalKey(StringWithCharLimit128),
      TagValueScope: Schema.optionalKey(StringWithCharLimit256),
      PolicyRuntime: PolicyRuntime,
      PolicyText: PolicyText,
      DebugLogDeliveryAccounts: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
    }).annotate({ identifier: "OrganizationCustomPolicyRuleMetadata" }),
  );

export type OrganizationCustomPolicyRuleMetadata =
  typeof OrganizationCustomPolicyRuleMetadata.Type;

export const OrganizationCustomPolicyRuleMetadataNoPolicy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Description: Schema.optionalKey(StringWithCharLimit256Min0),
      OrganizationConfigRuleTriggerTypes: Schema.optionalKey(
        Schema.Array(OrganizationConfigRuleTriggerTypeNoSN),
      ),
      InputParameters: Schema.optionalKey(StringWithCharLimit1024),
      MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
      ResourceTypesScope: Schema.optionalKey(
        Schema.Array(StringWithCharLimit256).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      ResourceIdScope: Schema.optionalKey(StringWithCharLimit768),
      TagKeyScope: Schema.optionalKey(StringWithCharLimit128),
      TagValueScope: Schema.optionalKey(StringWithCharLimit256),
      PolicyRuntime: Schema.optionalKey(PolicyRuntime),
      DebugLogDeliveryAccounts: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
    }).annotate({ identifier: "OrganizationCustomPolicyRuleMetadataNoPolicy" }),
  );

export type OrganizationCustomPolicyRuleMetadataNoPolicy =
  typeof OrganizationCustomPolicyRuleMetadataNoPolicy.Type;

export const CustomPolicyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyRuntime: PolicyRuntime,
    PolicyText: PolicyText,
    EnableDebugLogDelivery: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "CustomPolicyDetails" }),
);

export type CustomPolicyDetails = typeof CustomPolicyDetails.Type;

export const ScopeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    scopeType: ScopeType,
    scopeValues: Schema.optionalKey(Schema.Array(ScopeValue)),
    allRegions: Schema.Boolean.annotate({ default: false }),
    includedRegions: Schema.optionalKey(
      Schema.Array(ThirdPartyCloudRegion).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
    ),
  }).annotate({ identifier: "ScopeConfiguration" }),
);

export type ScopeConfiguration = typeof ScopeConfiguration.Type;

export const QueryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SelectFields: Schema.optionalKey(Schema.Array(FieldInfo)),
  }).annotate({ identifier: "QueryInfo" }),
);

export type QueryInfo = typeof QueryInfo.Type;

export const ConfigExportDeliveryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lastStatus: Schema.optionalKey(DeliveryStatus),
    lastErrorCode: Schema.optionalKey(Schema.String),
    lastErrorMessage: Schema.optionalKey(Schema.String),
    lastAttemptTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastSuccessfulTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    nextDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ConfigExportDeliveryInfo" }),
);

export type ConfigExportDeliveryInfo = typeof ConfigExportDeliveryInfo.Type;

export const ConfigStreamDeliveryInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lastStatus: Schema.optionalKey(DeliveryStatus),
    lastErrorCode: Schema.optionalKey(Schema.String),
    lastErrorMessage: Schema.optionalKey(Schema.String),
    lastStatusChangeTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ConfigStreamDeliveryInfo" }),
);

export type ConfigStreamDeliveryInfo = typeof ConfigStreamDeliveryInfo.Type;

export const ExecutionControls = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SsmControls: Schema.optionalKey(SsmControls),
  }).annotate({ identifier: "ExecutionControls" }),
);

export type ExecutionControls = typeof ExecutionControls.Type;

export const RemediationExecutionStep = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    State: Schema.optionalKey(RemediationExecutionStepState),
    ErrorMessage: Schema.optionalKey(Schema.String),
    StartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    StopTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "RemediationExecutionStep" }),
);

export type RemediationExecutionStep = typeof RemediationExecutionStep.Type;

export const AggregatorFilterResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Type: Schema.optionalKey(AggregatorFilterType),
      Value: Schema.optionalKey(Schema.Array(ResourceTypeValue)),
    }).annotate({ identifier: "AggregatorFilterResourceType" }),
);

export type AggregatorFilterResourceType =
  typeof AggregatorFilterResourceType.Type;

export const AggregatorFilterServicePrincipal =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Type: Schema.optionalKey(AggregatorFilterType),
      Value: Schema.optionalKey(Schema.Array(ServicePrincipalValue)),
    }).annotate({ identifier: "AggregatorFilterServicePrincipal" }),
  );

export type AggregatorFilterServicePrincipal =
  typeof AggregatorFilterServicePrincipal.Type;

export const AzureConnectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tenantIdentifier: AzureTenantIdentifier,
      clientIdentifier: AzureClientIdentifier,
    }).annotate({ identifier: "AzureConnectorConfiguration" }),
);

export type AzureConnectorConfiguration =
  typeof AzureConnectorConfiguration.Type;

export const RecordingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    useOnly: Schema.optionalKey(RecordingStrategyType),
  }).annotate({ identifier: "RecordingStrategy" }),
);

export type RecordingStrategy = typeof RecordingStrategy.Type;

export const RecordingModeOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(Description),
    resourceTypes: Schema.Array(ResourceType),
    recordingFrequency: RecordingFrequency,
  }).annotate({ identifier: "RecordingModeOverride" }),
);

export type RecordingModeOverride = typeof RecordingModeOverride.Type;

export const SourceDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventSource: Schema.optionalKey(EventSource),
    MessageType: Schema.optionalKey(MessageType),
    MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
  }).annotate({ identifier: "SourceDetail" }),
);

export type SourceDetail = typeof SourceDetail.Type;

export const ResourceValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Value: ResourceValueType,
  }).annotate({ identifier: "ResourceValue" }),
);

export type ResourceValue = typeof ResourceValue.Type;

export const GetDiscoveredResourceCountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      totalDiscoveredResources: Schema.optionalKey(
        Schema.Number.annotate({ format: "int64", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
      resourceCounts: Schema.optionalKey(Schema.Array(ResourceCount)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetDiscoveredResourceCountsResponse =
  typeof GetDiscoveredResourceCountsResponse.Type;

export const DescribeAggregationAuthorizationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregationAuthorizations: Schema.optionalKey(
        Schema.Array(AggregationAuthorization),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAggregationAuthorizationsResponse =
  typeof DescribeAggregationAuthorizationsResponse.Type;

export const PutAggregationAuthorizationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregationAuthorization: Schema.optionalKey(AggregationAuthorization),
    }),
  );

export type PutAggregationAuthorizationResponse =
  typeof PutAggregationAuthorizationResponse.Type;

export const DescribePendingAggregationRequestsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PendingAggregationRequests: Schema.optionalKey(
        Schema.Array(PendingAggregationRequest),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribePendingAggregationRequestsResponse =
  typeof DescribePendingAggregationRequestsResponse.Type;

export const GetAggregateConfigRuleComplianceSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: Schema.optionalKey(ConfigRuleComplianceSummaryFilters),
      GroupByKey: Schema.optionalKey(ConfigRuleComplianceSummaryGroupKey),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateConfigRuleComplianceSummaryRequest =
  typeof GetAggregateConfigRuleComplianceSummaryRequest.Type;

export const GetAggregateConformancePackComplianceSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: Schema.optionalKey(
        AggregateConformancePackComplianceSummaryFilters,
      ),
      GroupByKey: Schema.optionalKey(
        AggregateConformancePackComplianceSummaryGroupKey,
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateConformancePackComplianceSummaryRequest =
  typeof GetAggregateConformancePackComplianceSummaryRequest.Type;

export const GetAggregateDiscoveredResourceCountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: Schema.optionalKey(ResourceCountFilters),
      GroupByKey: Schema.optionalKey(ResourceCountGroupKey),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateDiscoveredResourceCountsRequest =
  typeof GetAggregateDiscoveredResourceCountsRequest.Type;

export const DescribeConfigRuleEvaluationStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRulesEvaluationStatus: Schema.optionalKey(
        Schema.Array(ConfigRuleEvaluationStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConfigRuleEvaluationStatusResponse =
  typeof DescribeConfigRuleEvaluationStatusResponse.Type;

export const ListConformancePackComplianceScoresRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Filters: Schema.optionalKey(ConformancePackComplianceScoresFilters),
      SortOrder: Schema.optionalKey(SortOrder),
      SortBy: Schema.optionalKey(SortBy),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListConformancePackComplianceScoresRequest =
  typeof ListConformancePackComplianceScoresRequest.Type;

export const ListConformancePackComplianceScoresResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(Schema.String),
      ConformancePackComplianceScores: Schema.Array(
        ConformancePackComplianceScore,
      ),
    }),
  );

export type ListConformancePackComplianceScoresResponse =
  typeof ListConformancePackComplianceScoresResponse.Type;

export const BatchGetAggregateResourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ResourceIdentifiers: Schema.Array(AggregateResourceIdentifier).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
  );

export type BatchGetAggregateResourceConfigRequest =
  typeof BatchGetAggregateResourceConfigRequest.Type;

export const GetAggregateResourceConfigRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ResourceIdentifier: AggregateResourceIdentifier,
    }),
  );

export type GetAggregateResourceConfigRequest =
  typeof GetAggregateResourceConfigRequest.Type;

export const ListAggregateDiscoveredResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceIdentifiers: Schema.optionalKey(
        Schema.Array(AggregateResourceIdentifier),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListAggregateDiscoveredResourcesResponse =
  typeof ListAggregateDiscoveredResourcesResponse.Type;

export const BatchGetResourceConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceKeys: Schema.Array(ResourceKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
);

export type BatchGetResourceConfigRequest =
  typeof BatchGetResourceConfigRequest.Type;

export const DescribeRemediationExecutionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema.optionalKey(
        Schema.Array(ResourceKey).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRemediationExecutionStatusRequest =
  typeof DescribeRemediationExecutionStatusRequest.Type;

export const StartRemediationExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema.Array(ResourceKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
  );

export type StartRemediationExecutionRequest =
  typeof StartRemediationExecutionRequest.Type;

export const StartRemediationExecutionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FailureMessage: Schema.optionalKey(Schema.String),
      FailedItems: Schema.optionalKey(
        Schema.Array(ResourceKey).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }),
  );

export type StartRemediationExecutionResponse =
  typeof StartRemediationExecutionResponse.Type;

export const ListAggregateDiscoveredResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      ResourceType: ResourceType,
      Filters: Schema.optionalKey(ResourceFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListAggregateDiscoveredResourcesRequest =
  typeof ListAggregateDiscoveredResourcesRequest.Type;

export const ListDiscoveredResourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      resourceIdentifiers: Schema.optionalKey(Schema.Array(ResourceIdentifier)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDiscoveredResourcesResponse =
  typeof ListDiscoveredResourcesResponse.Type;

export const ConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    version: Schema.optionalKey(Schema.String),
    accountId: Schema.optionalKey(AccountId),
    configurationItemCaptureTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    configurationItemStatus: Schema.optionalKey(ConfigurationItemStatus),
    configurationStateId: Schema.optionalKey(Schema.String),
    configurationItemMD5Hash: Schema.optionalKey(Schema.String),
    arn: Schema.optionalKey(Schema.String),
    resourceType: Schema.optionalKey(ResourceType),
    resourceId: Schema.optionalKey(ResourceId),
    resourceName: Schema.optionalKey(Schema.String),
    awsRegion: Schema.optionalKey(AwsRegion),
    availabilityZone: Schema.optionalKey(Schema.String),
    resourceCreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    tags: Schema.optionalKey(Tags),
    relatedEvents: Schema.optionalKey(Schema.Array(Schema.String)),
    relationships: Schema.optionalKey(Schema.Array(Relationship)),
    configuration: Schema.optionalKey(Schema.String),
    supplementaryConfiguration: Schema.optionalKey(SupplementaryConfiguration),
    recordingFrequency: Schema.optionalKey(RecordingFrequency),
    configurationItemDeliveryTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ConfigurationItem" }),
);

export type ConfigurationItem = typeof ConfigurationItem.Type;

export const DescribeRetentionConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RetentionConfigurations: Schema.optionalKey(
        Schema.Array(RetentionConfiguration),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRetentionConfigurationsResponse =
  typeof DescribeRetentionConfigurationsResponse.Type;

export const PutRetentionConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RetentionConfiguration: Schema.optionalKey(RetentionConfiguration),
    }),
  );

export type PutRetentionConfigurationResponse =
  typeof PutRetentionConfigurationResponse.Type;

export const DescribeAggregateComplianceByConfigRulesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: Schema.optionalKey(ConfigRuleComplianceFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAggregateComplianceByConfigRulesRequest =
  typeof DescribeAggregateComplianceByConfigRulesRequest.Type;

export const GetAggregateDiscoveredResourceCountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      TotalDiscoveredResources: Schema.Number.annotate({
        format: "int64",
        default: 0,
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
      GroupByKey: Schema.optionalKey(StringWithCharLimit256),
      GroupedResourceCounts: Schema.optionalKey(
        Schema.Array(GroupedResourceCount),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateDiscoveredResourceCountsResponse =
  typeof GetAggregateDiscoveredResourceCountsResponse.Type;

export const PutEvaluationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Evaluations: Schema.optionalKey(
      Schema.Array(Evaluation).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    ResultToken: Schema.String,
    TestMode: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type PutEvaluationsRequest = typeof PutEvaluationsRequest.Type;

export const PutEvaluationsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedEvaluations: Schema.optionalKey(
      Schema.Array(Evaluation).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }),
);

export type PutEvaluationsResponse = typeof PutEvaluationsResponse.Type;

export const PutExternalEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ExternalEvaluation: ExternalEvaluation,
    }),
);

export type PutExternalEvaluationRequest =
  typeof PutExternalEvaluationRequest.Type;

export const ListResourceEvaluationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceEvaluations: Schema.optionalKey(Schema.Array(ResourceEvaluation)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListResourceEvaluationsResponse =
  typeof ListResourceEvaluationsResponse.Type;

export const EvaluationResultIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvaluationResultQualifier: Schema.optionalKey(EvaluationResultQualifier),
    OrderingTimestamp: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceEvaluationId: Schema.optionalKey(ResourceEvaluationId),
  }).annotate({ identifier: "EvaluationResultIdentifier" }),
);

export type EvaluationResultIdentifier = typeof EvaluationResultIdentifier.Type;

export const DeleteRemediationExceptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema.Array(RemediationExceptionResourceKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    }),
  );

export type DeleteRemediationExceptionsRequest =
  typeof DeleteRemediationExceptionsRequest.Type;

export const DescribeRemediationExceptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema.optionalKey(
        Schema.Array(RemediationExceptionResourceKey).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRemediationExceptionsRequest =
  typeof DescribeRemediationExceptionsRequest.Type;

export const PutRemediationExceptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigRuleName: ConfigRuleName,
      ResourceKeys: Schema.Array(RemediationExceptionResourceKey).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
      Message: Schema.optionalKey(StringWithCharLimit1024),
      ExpirationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type PutRemediationExceptionsRequest =
  typeof PutRemediationExceptionsRequest.Type;

export const FailedDeleteRemediationExceptionsBatch =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FailureMessage: Schema.optionalKey(Schema.String),
      FailedItems: Schema.optionalKey(
        Schema.Array(RemediationExceptionResourceKey).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }).annotate({ identifier: "FailedDeleteRemediationExceptionsBatch" }),
  );

export type FailedDeleteRemediationExceptionsBatch =
  typeof FailedDeleteRemediationExceptionsBatch.Type;

export const DescribeRemediationExceptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RemediationExceptions: Schema.optionalKey(
        Schema.Array(RemediationException).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRemediationExceptionsResponse =
  typeof DescribeRemediationExceptionsResponse.Type;

export const FailedRemediationExceptionBatch = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      FailureMessage: Schema.optionalKey(Schema.String),
      FailedItems: Schema.optionalKey(
        Schema.Array(RemediationException).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
    }).annotate({ identifier: "FailedRemediationExceptionBatch" }),
);

export type FailedRemediationExceptionBatch =
  typeof FailedRemediationExceptionBatch.Type;

export const BatchGetAggregateResourceConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BaseConfigurationItems: Schema.optionalKey(
        Schema.Array(BaseConfigurationItem),
      ),
      UnprocessedResourceIdentifiers: Schema.optionalKey(
        Schema.Array(AggregateResourceIdentifier),
      ),
    }),
  );

export type BatchGetAggregateResourceConfigResponse =
  typeof BatchGetAggregateResourceConfigResponse.Type;

export const BatchGetResourceConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      baseConfigurationItems: Schema.optionalKey(
        Schema.Array(BaseConfigurationItem),
      ),
      unprocessedResourceKeys: Schema.optionalKey(
        Schema.Array(ResourceKey).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
    }),
);

export type BatchGetResourceConfigResponse =
  typeof BatchGetResourceConfigResponse.Type;

export const DescribeAggregateComplianceByConformancePacksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      Filters: Schema.optionalKey(AggregateConformancePackComplianceFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAggregateComplianceByConformancePacksRequest =
  typeof DescribeAggregateComplianceByConformancePacksRequest.Type;

export const DescribeConformancePackComplianceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackName: ConformancePackName,
      Filters: Schema.optionalKey(ConformancePackComplianceFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConformancePackComplianceRequest =
  typeof DescribeConformancePackComplianceRequest.Type;

export const GetConformancePackComplianceDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackName: ConformancePackName,
      Filters: Schema.optionalKey(ConformancePackEvaluationFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetConformancePackComplianceDetailsRequest =
  typeof GetConformancePackComplianceDetailsRequest.Type;

export const GetConformancePackComplianceSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackComplianceSummaryList: Schema.optionalKey(
        Schema.Array(ConformancePackComplianceSummary).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetConformancePackComplianceSummaryResponse =
  typeof GetConformancePackComplianceSummaryResponse.Type;

export const AggregateComplianceByConformancePack =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackName: Schema.optionalKey(ConformancePackName),
      Compliance: Schema.optionalKey(AggregateConformancePackCompliance),
      AccountId: Schema.optionalKey(AccountId),
      AwsRegion: Schema.optionalKey(AwsRegion),
    }).annotate({ identifier: "AggregateComplianceByConformancePack" }),
  );

export type AggregateComplianceByConformancePack =
  typeof AggregateComplianceByConformancePack.Type;

export const DescribeConfigRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleNames: Schema.optionalKey(
      Schema.Array(ConfigRuleName).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    ),
    Filters: Schema.optionalKey(DescribeConfigRulesFilters),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeConfigRulesRequest = typeof DescribeConfigRulesRequest.Type;

export const DeliveryChannel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(ChannelName),
    s3BucketName: Schema.optionalKey(Schema.String),
    s3KeyPrefix: Schema.optionalKey(Schema.String),
    s3KmsKeyArn: Schema.optionalKey(Schema.String),
    snsTopicARN: Schema.optionalKey(Schema.String),
    configSnapshotDeliveryProperties: Schema.optionalKey(
      ConfigSnapshotDeliveryProperties,
    ),
  }).annotate({ identifier: "DeliveryChannel" }),
);

export type DeliveryChannel = typeof DeliveryChannel.Type;

export const DescribeConfigurationAggregatorSourcesStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregatedSourceStatusList: Schema.optionalKey(
        Schema.Array(AggregatedSourceStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConfigurationAggregatorSourcesStatusResponse =
  typeof DescribeConfigurationAggregatorSourcesStatusResponse.Type;

export const DescribeConfigurationRecorderStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationRecordersStatus: Schema.optionalKey(
        Schema.Array(ConfigurationRecorderStatus),
      ),
    }),
  );

export type DescribeConfigurationRecorderStatusResponse =
  typeof DescribeConfigurationRecorderStatusResponse.Type;

export const DescribeConformancePackComplianceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackRuleComplianceList: Schema.Array(
        ConformancePackRuleCompliance,
      ).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConformancePackComplianceResponse =
  typeof DescribeConformancePackComplianceResponse.Type;

export const DescribeConformancePackStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackStatusDetails: Schema.optionalKey(
        Schema.Array(ConformancePackStatusDetail).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConformancePackStatusResponse =
  typeof DescribeConformancePackStatusResponse.Type;

export const DescribeOrganizationConfigRuleStatusesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRuleStatuses: Schema.optionalKey(
        Schema.Array(OrganizationConfigRuleStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeOrganizationConfigRuleStatusesResponse =
  typeof DescribeOrganizationConfigRuleStatusesResponse.Type;

export const DescribeOrganizationConformancePackStatusesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackStatuses: Schema.optionalKey(
        Schema.Array(OrganizationConformancePackStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeOrganizationConformancePackStatusesResponse =
  typeof DescribeOrganizationConformancePackStatusesResponse.Type;

export const GetAggregateConformancePackComplianceSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregateConformancePackComplianceSummaries: Schema.optionalKey(
        Schema.Array(AggregateConformancePackComplianceSummary),
      ),
      GroupByKey: Schema.optionalKey(StringWithCharLimit256),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateConformancePackComplianceSummaryResponse =
  typeof GetAggregateConformancePackComplianceSummaryResponse.Type;

export const GetComplianceSummaryByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ComplianceSummary: Schema.optionalKey(ComplianceSummary),
    }),
  );

export type GetComplianceSummaryByConfigRuleResponse =
  typeof GetComplianceSummaryByConfigRuleResponse.Type;

export const AggregateComplianceCount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: Schema.optionalKey(StringWithCharLimit256),
    ComplianceSummary: Schema.optionalKey(ComplianceSummary),
  }).annotate({ identifier: "AggregateComplianceCount" }),
);

export type AggregateComplianceCount = typeof AggregateComplianceCount.Type;

export const ComplianceSummaryByResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceType: Schema.optionalKey(StringWithCharLimit256),
      ComplianceSummary: Schema.optionalKey(ComplianceSummary),
    }).annotate({ identifier: "ComplianceSummaryByResourceType" }),
);

export type ComplianceSummaryByResourceType =
  typeof ComplianceSummaryByResourceType.Type;

export const AggregateComplianceByConfigRule = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigRuleName: Schema.optionalKey(ConfigRuleName),
      Compliance: Schema.optionalKey(Compliance),
      AccountId: Schema.optionalKey(AccountId),
      AwsRegion: Schema.optionalKey(AwsRegion),
    }).annotate({ identifier: "AggregateComplianceByConfigRule" }),
);

export type AggregateComplianceByConfigRule =
  typeof AggregateComplianceByConfigRule.Type;

export const ComplianceByConfigRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: Schema.optionalKey(StringWithCharLimit64),
    Compliance: Schema.optionalKey(Compliance),
  }).annotate({ identifier: "ComplianceByConfigRule" }),
);

export type ComplianceByConfigRule = typeof ComplianceByConfigRule.Type;

export const ComplianceByResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(StringWithCharLimit256),
    ResourceId: Schema.optionalKey(BaseResourceId),
    Compliance: Schema.optionalKey(Compliance),
  }).annotate({ identifier: "ComplianceByResource" }),
);

export type ComplianceByResource = typeof ComplianceByResource.Type;

export const GetOrganizationConfigRuleDetailedStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
      Filters: Schema.optionalKey(StatusDetailFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetOrganizationConfigRuleDetailedStatusRequest =
  typeof GetOrganizationConfigRuleDetailedStatusRequest.Type;

export const GetOrganizationConfigRuleDetailedStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRuleDetailedStatus: Schema.optionalKey(
        Schema.Array(MemberAccountStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetOrganizationConfigRuleDetailedStatusResponse =
  typeof GetOrganizationConfigRuleDetailedStatusResponse.Type;

export const GetOrganizationConformancePackDetailedStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      Filters: Schema.optionalKey(OrganizationResourceDetailedStatusFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetOrganizationConformancePackDetailedStatusRequest =
  typeof GetOrganizationConformancePackDetailedStatusRequest.Type;

export const GetOrganizationConformancePackDetailedStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackDetailedStatuses: Schema.optionalKey(
        Schema.Array(OrganizationConformancePackDetailedStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetOrganizationConformancePackDetailedStatusResponse =
  typeof GetOrganizationConformancePackDetailedStatusResponse.Type;

export const GetResourceEvaluationSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceEvaluationId: Schema.optionalKey(ResourceEvaluationId),
      EvaluationMode: Schema.optionalKey(EvaluationMode),
      EvaluationStatus: Schema.optionalKey(EvaluationStatus),
      EvaluationStartTimestamp: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Compliance: Schema.optionalKey(ComplianceType),
      EvaluationContext: Schema.optionalKey(EvaluationContext),
      ResourceDetails: Schema.optionalKey(ResourceDetails),
    }),
  );

export type GetResourceEvaluationSummaryResponse =
  typeof GetResourceEvaluationSummaryResponse.Type;

export const StartResourceEvaluationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceDetails: ResourceDetails,
      EvaluationContext: Schema.optionalKey(EvaluationContext),
      EvaluationMode: EvaluationMode,
      EvaluationTimeout: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
      ClientToken: Schema.optionalKey(ClientToken),
    }),
);

export type StartResourceEvaluationRequest =
  typeof StartResourceEvaluationRequest.Type;

export const ListStoredQueriesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StoredQueryMetadata: Schema.optionalKey(Schema.Array(StoredQueryMetadata)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListStoredQueriesResponse = typeof ListStoredQueriesResponse.Type;

export const GetStoredQueryResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StoredQuery: Schema.optionalKey(StoredQuery),
  }),
);

export type GetStoredQueryResponse = typeof GetStoredQueryResponse.Type;

export const ListConfigurationRecordersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Filters: Schema.optionalKey(Schema.Array(ConfigurationRecorderFilter)),
      MaxResults: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListConfigurationRecordersRequest =
  typeof ListConfigurationRecordersRequest.Type;

export const ListConfigurationRecordersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationRecorderSummaries: Schema.Array(
        ConfigurationRecorderSummary,
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListConfigurationRecordersResponse =
  typeof ListConfigurationRecordersResponse.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    Filters: Schema.optionalKey(
      Schema.Array(ConnectorFilter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListConnectorsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConnectorSummaries: Schema.Array(ConnectorSummary).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListConnectorsResponse = typeof ListConnectorsResponse.Type;

export const ListResourceEvaluationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Filters: Schema.optionalKey(ResourceEvaluationFilters),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListResourceEvaluationsRequest =
  typeof ListResourceEvaluationsRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const PutAggregationAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AuthorizedAccountId: AccountId,
      AuthorizedAwsRegion: AwsRegion,
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type PutAggregationAuthorizationRequest =
  typeof PutAggregationAuthorizationRequest.Type;

export const PutServiceLinkedConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServicePrincipal: ServicePrincipal,
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type PutServiceLinkedConfigurationRecorderRequest =
  typeof PutServiceLinkedConfigurationRecorderRequest.Type;

export const PutStoredQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StoredQuery: StoredQuery,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type PutStoredQueryRequest = typeof PutStoredQueryRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: AmazonResourceName,
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const PutOrganizationConformancePackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      TemplateS3Uri: Schema.optionalKey(TemplateS3Uri),
      TemplateBody: Schema.optionalKey(TemplateBody),
      DeliveryS3Bucket: Schema.optionalKey(DeliveryS3Bucket),
      DeliveryS3KeyPrefix: Schema.optionalKey(DeliveryS3KeyPrefix),
      ConformancePackInputParameters: Schema.optionalKey(
        Schema.Array(ConformancePackInputParameter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(60).annotate({
            expected: "a value with a length of at most 60",
          }),
        ),
      ),
      ExcludedAccounts: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type PutOrganizationConformancePackRequest =
  typeof PutOrganizationConformancePackRequest.Type;

export const OrganizationConformancePack = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OrganizationConformancePackName: OrganizationConformancePackName,
      OrganizationConformancePackArn: StringWithCharLimit256,
      DeliveryS3Bucket: Schema.optionalKey(DeliveryS3Bucket),
      DeliveryS3KeyPrefix: Schema.optionalKey(DeliveryS3KeyPrefix),
      ConformancePackInputParameters: Schema.optionalKey(
        Schema.Array(ConformancePackInputParameter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(60).annotate({
            expected: "a value with a length of at most 60",
          }),
        ),
      ),
      ExcludedAccounts: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      LastUpdateTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    }).annotate({ identifier: "OrganizationConformancePack" }),
);

export type OrganizationConformancePack =
  typeof OrganizationConformancePack.Type;

export const PutConformancePackRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConformancePackName: ConformancePackName,
    TemplateS3Uri: Schema.optionalKey(TemplateS3Uri),
    TemplateBody: Schema.optionalKey(TemplateBody),
    DeliveryS3Bucket: Schema.optionalKey(DeliveryS3Bucket),
    DeliveryS3KeyPrefix: Schema.optionalKey(DeliveryS3KeyPrefix),
    ConformancePackInputParameters: Schema.optionalKey(
      Schema.Array(ConformancePackInputParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
    ),
    TemplateSSMDocumentDetails: Schema.optionalKey(TemplateSSMDocumentDetails),
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type PutConformancePackRequest = typeof PutConformancePackRequest.Type;

export const ConformancePackDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConformancePackName: ConformancePackName,
    ConformancePackArn: ConformancePackArn,
    ConformancePackId: ConformancePackId,
    DeliveryS3Bucket: Schema.optionalKey(DeliveryS3Bucket),
    DeliveryS3KeyPrefix: Schema.optionalKey(DeliveryS3KeyPrefix),
    ConformancePackInputParameters: Schema.optionalKey(
      Schema.Array(ConformancePackInputParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
    ),
    LastUpdateRequestedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(StringWithCharLimit256),
    TemplateSSMDocumentDetails: Schema.optionalKey(TemplateSSMDocumentDetails),
  }).annotate({ identifier: "ConformancePackDetail" }),
);

export type ConformancePackDetail = typeof ConformancePackDetail.Type;

export const PutOrganizationConfigRuleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRuleName: OrganizationConfigRuleName,
      OrganizationManagedRuleMetadata: Schema.optionalKey(
        OrganizationManagedRuleMetadata,
      ),
      OrganizationCustomRuleMetadata: Schema.optionalKey(
        OrganizationCustomRuleMetadata,
      ),
      ExcludedAccounts: Schema.optionalKey(
        Schema.Array(AccountId).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
      ),
      OrganizationCustomPolicyRuleMetadata: Schema.optionalKey(
        OrganizationCustomPolicyRuleMetadata,
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type PutOrganizationConfigRuleRequest =
  typeof PutOrganizationConfigRuleRequest.Type;

export const OrganizationConfigRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OrganizationConfigRuleName: OrganizationConfigRuleName,
    OrganizationConfigRuleArn: StringWithCharLimit256,
    OrganizationManagedRuleMetadata: Schema.optionalKey(
      OrganizationManagedRuleMetadata,
    ),
    OrganizationCustomRuleMetadata: Schema.optionalKey(
      OrganizationCustomRuleMetadata,
    ),
    ExcludedAccounts: Schema.optionalKey(
      Schema.Array(AccountId).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
    ),
    LastUpdateTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    OrganizationCustomPolicyRuleMetadata: Schema.optionalKey(
      OrganizationCustomPolicyRuleMetadataNoPolicy,
    ),
  }).annotate({ identifier: "OrganizationConfigRule" }),
);

export type OrganizationConfigRule = typeof OrganizationConfigRule.Type;

export const PutThirdPartyServiceLinkedConfigurationRecorderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ServicePrincipal: ServicePrincipal,
      ConnectorArn: AmazonResourceName,
      ScopeConfiguration: ScopeConfiguration,
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
  );

export type PutThirdPartyServiceLinkedConfigurationRecorderRequest =
  typeof PutThirdPartyServiceLinkedConfigurationRecorderRequest.Type;

export const SelectAggregateResourceConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Results: Schema.optionalKey(Schema.Array(Schema.String)),
      QueryInfo: Schema.optionalKey(QueryInfo),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type SelectAggregateResourceConfigResponse =
  typeof SelectAggregateResourceConfigResponse.Type;

export const SelectResourceConfigResponse =
  SelectAggregateResourceConfigResponse;

export type SelectResourceConfigResponse =
  typeof SelectResourceConfigResponse.Type;

export const DeliveryChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    configSnapshotDeliveryInfo: Schema.optionalKey(ConfigExportDeliveryInfo),
    configHistoryDeliveryInfo: Schema.optionalKey(ConfigExportDeliveryInfo),
    configStreamDeliveryInfo: Schema.optionalKey(ConfigStreamDeliveryInfo),
  }).annotate({ identifier: "DeliveryChannelStatus" }),
);

export type DeliveryChannelStatus = typeof DeliveryChannelStatus.Type;

export const RemediationExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceKey: Schema.optionalKey(ResourceKey),
    State: Schema.optionalKey(RemediationExecutionState),
    StepDetails: Schema.optionalKey(Schema.Array(RemediationExecutionStep)),
    InvocationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "RemediationExecutionStatus" }),
);

export type RemediationExecutionStatus = typeof RemediationExecutionStatus.Type;

export const AggregatorFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceType: Schema.optionalKey(AggregatorFilterResourceType),
    ServicePrincipal: Schema.optionalKey(AggregatorFilterServicePrincipal),
  }).annotate({ identifier: "AggregatorFilters" }),
);

export type AggregatorFilters = typeof AggregatorFilters.Type;

export const ConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    azure: Schema.optionalKey(AzureConnectorConfiguration),
  }).annotate({ identifier: "ConnectorConfiguration" }),
);

export type ConnectorConfiguration = typeof ConnectorConfiguration.Type;

export const RecordingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allSupported: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    includeGlobalResourceTypes: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    resourceTypes: Schema.optionalKey(Schema.Array(ResourceType)),
    exclusionByResourceTypes: Schema.optionalKey(ExclusionByResourceTypes),
    recordingStrategy: Schema.optionalKey(RecordingStrategy),
  }).annotate({ identifier: "RecordingGroup" }),
);

export type RecordingGroup = typeof RecordingGroup.Type;

export const RecordingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    recordingFrequency: RecordingFrequency,
    recordingModeOverrides: Schema.optionalKey(
      Schema.Array(RecordingModeOverride).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
  }).annotate({ identifier: "RecordingMode" }),
);

export type RecordingMode = typeof RecordingMode.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Owner: Owner,
    SourceIdentifier: Schema.optionalKey(StringWithCharLimit256),
    SourceDetails: Schema.optionalKey(
      Schema.Array(SourceDetail).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    ),
    CustomPolicyDetails: Schema.optionalKey(CustomPolicyDetails),
  }).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const RemediationParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceValue: Schema.optionalKey(ResourceValue),
    StaticValue: Schema.optionalKey(StaticValue),
  }).annotate({ identifier: "RemediationParameterValue" }),
);

export type RemediationParameterValue = typeof RemediationParameterValue.Type;

export const GetAggregateResourceConfigResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationItem: Schema.optionalKey(ConfigurationItem),
    }),
  );

export type GetAggregateResourceConfigResponse =
  typeof GetAggregateResourceConfigResponse.Type;

export const GetResourceConfigHistoryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      configurationItems: Schema.optionalKey(Schema.Array(ConfigurationItem)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetResourceConfigHistoryResponse =
  typeof GetResourceConfigHistoryResponse.Type;

export const AggregateEvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvaluationResultIdentifier: Schema.optionalKey(EvaluationResultIdentifier),
    ComplianceType: Schema.optionalKey(ComplianceType),
    ResultRecordedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ConfigRuleInvokedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Annotation: Schema.optionalKey(StringWithCharLimit256),
    AccountId: Schema.optionalKey(AccountId),
    AwsRegion: Schema.optionalKey(AwsRegion),
  }).annotate({ identifier: "AggregateEvaluationResult" }),
);

export type AggregateEvaluationResult = typeof AggregateEvaluationResult.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvaluationResultIdentifier: Schema.optionalKey(EvaluationResultIdentifier),
    ComplianceType: Schema.optionalKey(ComplianceType),
    ResultRecordedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ConfigRuleInvokedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Annotation: Schema.optionalKey(StringWithCharLimit256),
    ResultToken: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const ConformancePackEvaluationResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ComplianceType: ConformancePackComplianceType,
      EvaluationResultIdentifier: EvaluationResultIdentifier,
      ConfigRuleInvokedTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      ResultRecordedTime: Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
      Annotation: Schema.optionalKey(Annotation),
    }).annotate({ identifier: "ConformancePackEvaluationResult" }),
);

export type ConformancePackEvaluationResult =
  typeof ConformancePackEvaluationResult.Type;

export const DeleteRemediationExceptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FailedBatches: Schema.optionalKey(
        Schema.Array(FailedDeleteRemediationExceptionsBatch),
      ),
    }),
  );

export type DeleteRemediationExceptionsResponse =
  typeof DeleteRemediationExceptionsResponse.Type;

export const PutRemediationExceptionsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FailedBatches: Schema.optionalKey(
        Schema.Array(FailedRemediationExceptionBatch),
      ),
    }),
  );

export type PutRemediationExceptionsResponse =
  typeof PutRemediationExceptionsResponse.Type;

export const DescribeAggregateComplianceByConformancePacksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregateComplianceByConformancePacks: Schema.optionalKey(
        Schema.Array(AggregateComplianceByConformancePack),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAggregateComplianceByConformancePacksResponse =
  typeof DescribeAggregateComplianceByConformancePacksResponse.Type;

export const DescribeDeliveryChannelsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeliveryChannels: Schema.optionalKey(Schema.Array(DeliveryChannel)),
    }),
  );

export type DescribeDeliveryChannelsResponse =
  typeof DescribeDeliveryChannelsResponse.Type;

export const PutDeliveryChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeliveryChannel: DeliveryChannel,
  }),
);

export type PutDeliveryChannelRequest = typeof PutDeliveryChannelRequest.Type;

export const GetAggregateConfigRuleComplianceSummaryResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GroupByKey: Schema.optionalKey(StringWithCharLimit256),
      AggregateComplianceCounts: Schema.optionalKey(
        Schema.Array(AggregateComplianceCount),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateConfigRuleComplianceSummaryResponse =
  typeof GetAggregateConfigRuleComplianceSummaryResponse.Type;

export const GetComplianceSummaryByResourceTypeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ComplianceSummariesByResourceType: Schema.optionalKey(
        Schema.Array(ComplianceSummaryByResourceType),
      ),
    }),
  );

export type GetComplianceSummaryByResourceTypeResponse =
  typeof GetComplianceSummaryByResourceTypeResponse.Type;

export const DescribeAggregateComplianceByConfigRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregateComplianceByConfigRules: Schema.optionalKey(
        Schema.Array(AggregateComplianceByConfigRule),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeAggregateComplianceByConfigRulesResponse =
  typeof DescribeAggregateComplianceByConfigRulesResponse.Type;

export const DescribeComplianceByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ComplianceByConfigRules: Schema.optionalKey(
        Schema.Array(ComplianceByConfigRule),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeComplianceByConfigRuleResponse =
  typeof DescribeComplianceByConfigRuleResponse.Type;

export const DescribeComplianceByResourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ComplianceByResources: Schema.optionalKey(
        Schema.Array(ComplianceByResource),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeComplianceByResourceResponse =
  typeof DescribeComplianceByResourceResponse.Type;

export const DescribeOrganizationConformancePacksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConformancePacks: Schema.optionalKey(
        Schema.Array(OrganizationConformancePack),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeOrganizationConformancePacksResponse =
  typeof DescribeOrganizationConformancePacksResponse.Type;

export const DescribeConformancePacksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConformancePackDetails: Schema.optionalKey(
        Schema.Array(ConformancePackDetail).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConformancePacksResponse =
  typeof DescribeConformancePacksResponse.Type;

export const DescribeOrganizationConfigRulesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OrganizationConfigRules: Schema.optionalKey(
        Schema.Array(OrganizationConfigRule),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeOrganizationConfigRulesResponse =
  typeof DescribeOrganizationConfigRulesResponse.Type;

export const DescribeDeliveryChannelStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      DeliveryChannelsStatus: Schema.optionalKey(
        Schema.Array(DeliveryChannelStatus),
      ),
    }),
  );

export type DescribeDeliveryChannelStatusResponse =
  typeof DescribeDeliveryChannelStatusResponse.Type;

export const DescribeRemediationExecutionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RemediationExecutionStatuses: Schema.optionalKey(
        Schema.Array(RemediationExecutionStatus),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeRemediationExecutionStatusResponse =
  typeof DescribeRemediationExecutionStatusResponse.Type;

export const PutConfigurationAggregatorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregatorName: ConfigurationAggregatorName,
      AccountAggregationSources: Schema.optionalKey(
        Schema.Array(AccountAggregationSource).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(1).annotate({
            expected: "a value with a length of at most 1",
          }),
        ),
      ),
      OrganizationAggregationSource: Schema.optionalKey(
        OrganizationAggregationSource,
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
      AggregatorFilters: Schema.optionalKey(AggregatorFilters),
    }),
  );

export type PutConfigurationAggregatorRequest =
  typeof PutConfigurationAggregatorRequest.Type;

export const ConfigurationAggregator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigurationAggregatorName: Schema.optionalKey(
      ConfigurationAggregatorName,
    ),
    ConfigurationAggregatorArn: Schema.optionalKey(ConfigurationAggregatorArn),
    AccountAggregationSources: Schema.optionalKey(
      Schema.Array(AccountAggregationSource).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
    ),
    OrganizationAggregationSource: Schema.optionalKey(
      OrganizationAggregationSource,
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastUpdatedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    CreatedBy: Schema.optionalKey(StringWithCharLimit256),
    AggregatorFilters: Schema.optionalKey(AggregatorFilters),
  }).annotate({ identifier: "ConfigurationAggregator" }),
);

export type ConfigurationAggregator = typeof ConfigurationAggregator.Type;

export const PutConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConnectorConfiguration: ConnectorConfiguration,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type PutConnectorRequest = typeof PutConnectorRequest.Type;

export const Connector = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: ConnectorName,
    arn: AmazonResourceName,
    connectorConfiguration: ConnectorConfiguration,
    createdTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "Connector" }),
);

export type Connector = typeof Connector.Type;

export const ConfigurationRecorder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    arn: Schema.optionalKey(AmazonResourceName),
    name: Schema.optionalKey(RecorderName),
    roleARN: Schema.optionalKey(Schema.String),
    recordingGroup: Schema.optionalKey(RecordingGroup),
    recordingMode: Schema.optionalKey(RecordingMode),
    recordingScope: Schema.optionalKey(RecordingScope),
    servicePrincipal: Schema.optionalKey(ServicePrincipal),
    connectorArn: Schema.optionalKey(AmazonResourceName),
    scopeConfiguration: Schema.optionalKey(ScopeConfiguration),
  }).annotate({ identifier: "ConfigurationRecorder" }),
);

export type ConfigurationRecorder = typeof ConfigurationRecorder.Type;

export const ConfigRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: Schema.optionalKey(ConfigRuleName),
    ConfigRuleArn: Schema.optionalKey(StringWithCharLimit256),
    ConfigRuleId: Schema.optionalKey(StringWithCharLimit64),
    Description: Schema.optionalKey(EmptiableStringWithCharLimit256),
    Scope: Schema.optionalKey(Scope),
    Source: Source,
    InputParameters: Schema.optionalKey(StringWithCharLimit1024),
    MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
    ConfigRuleState: Schema.optionalKey(ConfigRuleState),
    CreatedBy: Schema.optionalKey(StringWithCharLimit256),
    EvaluationModes: Schema.optionalKey(
      Schema.Array(EvaluationModeConfiguration),
    ),
    RuleEvaluationVisibility: Schema.optionalKey(RuleEvaluationVisibility),
  }).annotate({ identifier: "ConfigRule" }),
);

export type ConfigRule = typeof ConfigRule.Type;

export const RemediationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, RemediationParameterValue).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({
      identifier: "RemediationParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RemediationParameters = typeof RemediationParameters.Type;

export const GetAggregateComplianceDetailsByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      AggregateEvaluationResults: Schema.optionalKey(
        Schema.Array(AggregateEvaluationResult),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetAggregateComplianceDetailsByConfigRuleResponse =
  typeof GetAggregateComplianceDetailsByConfigRuleResponse.Type;

export const GetComplianceDetailsByConfigRuleResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EvaluationResults: Schema.optionalKey(Schema.Array(EvaluationResult)),
      NextToken: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      ConformancePackName: ConformancePackName,
      ConformancePackRuleEvaluationResults: Schema.optionalKey(
        Schema.Array(ConformancePackEvaluationResult).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(100).annotate({
            expected: "a value with a length of at most 100",
          }),
        ),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type GetConformancePackComplianceDetailsResponse =
  typeof GetConformancePackComplianceDetailsResponse.Type;

export const DescribeConfigurationAggregatorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregators: Schema.optionalKey(
        Schema.Array(ConfigurationAggregator),
      ),
      NextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribeConfigurationAggregatorsResponse =
  typeof DescribeConfigurationAggregatorsResponse.Type;

export const PutConfigurationAggregatorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationAggregator: Schema.optionalKey(ConfigurationAggregator),
    }),
  );

export type PutConfigurationAggregatorResponse =
  typeof PutConfigurationAggregatorResponse.Type;

export const GetConnectorResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Connector: Connector,
  }),
);

export type GetConnectorResponse = typeof GetConnectorResponse.Type;

export const AssociateResourceTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigurationRecorder: ConfigurationRecorder,
    }),
);

export type AssociateResourceTypesResponse =
  typeof AssociateResourceTypesResponse.Type;

export const DescribeConfigurationRecordersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ConfigurationRecorders: Schema.optionalKey(
        Schema.Array(ConfigurationRecorder),
      ),
    }),
  );

export type DescribeConfigurationRecordersResponse =
  typeof DescribeConfigurationRecordersResponse.Type;

export const DisassociateResourceTypesResponse = AssociateResourceTypesResponse;

export type DisassociateResourceTypesResponse =
  typeof DisassociateResourceTypesResponse.Type;

export const PutConfigurationRecorderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigurationRecorder: ConfigurationRecorder,
      Tags: Schema.optionalKey(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    }),
);

export type PutConfigurationRecorderRequest =
  typeof PutConfigurationRecorderRequest.Type;

export const DescribeConfigRulesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConfigRules: Schema.optionalKey(Schema.Array(ConfigRule)),
      NextToken: Schema.optionalKey(Schema.String),
    }),
);

export type DescribeConfigRulesResponse =
  typeof DescribeConfigRulesResponse.Type;

export const PutConfigRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRule: ConfigRule,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
    ),
  }),
);

export type PutConfigRuleRequest = typeof PutConfigRuleRequest.Type;

export const RemediationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConfigRuleName: ConfigRuleName,
    TargetType: RemediationTargetType,
    TargetId: StringWithCharLimit256,
    TargetVersion: Schema.optionalKey(Schema.String),
    Parameters: Schema.optionalKey(RemediationParameters),
    ResourceType: Schema.optionalKey(Schema.String),
    Automatic: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    ExecutionControls: Schema.optionalKey(ExecutionControls),
    MaximumAutomaticAttempts: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
    ),
    RetryAttemptSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(2678000).annotate({
          expected: "a value less than or equal to 2678000",
        }),
      ),
    ),
    Arn: Schema.optionalKey(StringWithCharLimit1024),
    CreatedByService: Schema.optionalKey(StringWithCharLimit1024),
  }).annotate({ identifier: "RemediationConfiguration" }),
);

export type RemediationConfiguration = typeof RemediationConfiguration.Type;

export const DescribeRemediationConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RemediationConfigurations: Schema.optionalKey(
        Schema.Array(RemediationConfiguration).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
      ),
    }),
  );

export type DescribeRemediationConfigurationsResponse =
  typeof DescribeRemediationConfigurationsResponse.Type;

export const PutRemediationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      RemediationConfigurations: Schema.Array(RemediationConfiguration).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    }),
  );

export type PutRemediationConfigurationsRequest =
  typeof PutRemediationConfigurationsRequest.Type;

export const FailedRemediationBatch = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailureMessage: Schema.optionalKey(Schema.String),
    FailedItems: Schema.optionalKey(
      Schema.Array(RemediationConfiguration).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
    ),
  }).annotate({ identifier: "FailedRemediationBatch" }),
);

export type FailedRemediationBatch = typeof FailedRemediationBatch.Type;

export const PutRemediationConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      FailedBatches: Schema.optionalKey(Schema.Array(FailedRemediationBatch)),
    }),
  );

export type PutRemediationConfigurationsResponse =
  typeof PutRemediationConfigurationsResponse.Type;
