// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ResourceType =
  | "AWS::EC2::CustomerGateway"
  | "AWS::EC2::EIP"
  | "AWS::EC2::Host"
  | "AWS::EC2::Instance"
  | "AWS::EC2::InternetGateway"
  | "AWS::EC2::NetworkAcl"
  | "AWS::EC2::NetworkInterface"
  | "AWS::EC2::RouteTable"
  | "AWS::EC2::SecurityGroup"
  | "AWS::EC2::Subnet"
  | "AWS::CloudTrail::Trail"
  | "AWS::EC2::Volume"
  | "AWS::EC2::VPC"
  | "AWS::EC2::VPNConnection"
  | "AWS::EC2::VPNGateway"
  | "AWS::EC2::RegisteredHAInstance"
  | "AWS::EC2::NatGateway"
  | "AWS::EC2::EgressOnlyInternetGateway"
  | "AWS::EC2::VPCEndpoint"
  | "AWS::EC2::VPCEndpointService"
  | "AWS::EC2::FlowLog"
  | "AWS::EC2::VPCPeeringConnection"
  | "AWS::Elasticsearch::Domain"
  | "AWS::IAM::Group"
  | "AWS::IAM::Policy"
  | "AWS::IAM::Role"
  | "AWS::IAM::User"
  | "AWS::ElasticLoadBalancingV2::LoadBalancer"
  | "AWS::ACM::Certificate"
  | "AWS::RDS::DBInstance"
  | "AWS::RDS::DBSubnetGroup"
  | "AWS::RDS::DBSecurityGroup"
  | "AWS::RDS::DBSnapshot"
  | "AWS::RDS::DBCluster"
  | "AWS::RDS::DBClusterSnapshot"
  | "AWS::RDS::EventSubscription"
  | "AWS::S3::Bucket"
  | "AWS::S3::AccountPublicAccessBlock"
  | "AWS::Redshift::Cluster"
  | "AWS::Redshift::ClusterSnapshot"
  | "AWS::Redshift::ClusterParameterGroup"
  | "AWS::Redshift::ClusterSecurityGroup"
  | "AWS::Redshift::ClusterSubnetGroup"
  | "AWS::Redshift::EventSubscription"
  | "AWS::SSM::ManagedInstanceInventory"
  | "AWS::CloudWatch::Alarm"
  | "AWS::CloudFormation::Stack"
  | "AWS::ElasticLoadBalancing::LoadBalancer"
  | "AWS::AutoScaling::AutoScalingGroup"
  | "AWS::AutoScaling::LaunchConfiguration"
  | "AWS::AutoScaling::ScalingPolicy"
  | "AWS::AutoScaling::ScheduledAction"
  | "AWS::DynamoDB::Table"
  | "AWS::CodeBuild::Project"
  | "AWS::WAF::RateBasedRule"
  | "AWS::WAF::Rule"
  | "AWS::WAF::RuleGroup"
  | "AWS::WAF::WebACL"
  | "AWS::WAFRegional::RateBasedRule"
  | "AWS::WAFRegional::Rule"
  | "AWS::WAFRegional::RuleGroup"
  | "AWS::WAFRegional::WebACL"
  | "AWS::CloudFront::Distribution"
  | "AWS::CloudFront::StreamingDistribution"
  | "AWS::Lambda::Function"
  | "AWS::NetworkFirewall::Firewall"
  | "AWS::NetworkFirewall::FirewallPolicy"
  | "AWS::NetworkFirewall::RuleGroup"
  | "AWS::ElasticBeanstalk::Application"
  | "AWS::ElasticBeanstalk::ApplicationVersion"
  | "AWS::ElasticBeanstalk::Environment"
  | "AWS::WAFv2::WebACL"
  | "AWS::WAFv2::RuleGroup"
  | "AWS::WAFv2::IPSet"
  | "AWS::WAFv2::RegexPatternSet"
  | "AWS::WAFv2::ManagedRuleSet"
  | "AWS::XRay::EncryptionConfig"
  | "AWS::SSM::AssociationCompliance"
  | "AWS::SSM::PatchCompliance"
  | "AWS::Shield::Protection"
  | "AWS::ShieldRegional::Protection"
  | "AWS::Config::ConformancePackCompliance"
  | "AWS::Config::ResourceCompliance"
  | "AWS::ApiGateway::Stage"
  | "AWS::ApiGateway::RestApi"
  | "AWS::ApiGatewayV2::Stage"
  | "AWS::ApiGatewayV2::Api"
  | "AWS::CodePipeline::Pipeline"
  | "AWS::ServiceCatalog::CloudFormationProvisionedProduct"
  | "AWS::ServiceCatalog::CloudFormationProduct"
  | "AWS::ServiceCatalog::Portfolio"
  | "AWS::SQS::Queue"
  | "AWS::KMS::Key"
  | "AWS::QLDB::Ledger"
  | "AWS::SecretsManager::Secret"
  | "AWS::SNS::Topic"
  | "AWS::SSM::FileData"
  | "AWS::Backup::BackupPlan"
  | "AWS::Backup::BackupSelection"
  | "AWS::Backup::BackupVault"
  | "AWS::Backup::RecoveryPoint"
  | "AWS::ECR::Repository"
  | "AWS::ECS::Cluster"
  | "AWS::ECS::Service"
  | "AWS::ECS::TaskDefinition"
  | "AWS::EFS::AccessPoint"
  | "AWS::EFS::FileSystem"
  | "AWS::EKS::Cluster"
  | "AWS::OpenSearch::Domain"
  | "AWS::EC2::TransitGateway"
  | "AWS::Kinesis::Stream"
  | "AWS::Kinesis::StreamConsumer"
  | "AWS::CodeDeploy::Application"
  | "AWS::CodeDeploy::DeploymentConfig"
  | "AWS::CodeDeploy::DeploymentGroup"
  | "AWS::EC2::LaunchTemplate"
  | "AWS::ECR::PublicRepository"
  | "AWS::GuardDuty::Detector"
  | "AWS::EMR::SecurityConfiguration"
  | "AWS::SageMaker::CodeRepository"
  | "AWS::Route53Resolver::ResolverEndpoint"
  | "AWS::Route53Resolver::ResolverRule"
  | "AWS::Route53Resolver::ResolverRuleAssociation"
  | "AWS::DMS::ReplicationSubnetGroup"
  | "AWS::DMS::EventSubscription"
  | "AWS::MSK::Cluster"
  | "AWS::StepFunctions::Activity"
  | "AWS::WorkSpaces::Workspace"
  | "AWS::WorkSpaces::ConnectionAlias"
  | "AWS::SageMaker::Model"
  | "AWS::ElasticLoadBalancingV2::Listener"
  | "AWS::StepFunctions::StateMachine"
  | "AWS::Batch::JobQueue"
  | "AWS::Batch::ComputeEnvironment"
  | "AWS::AccessAnalyzer::Analyzer"
  | "AWS::Athena::WorkGroup"
  | "AWS::Athena::DataCatalog"
  | "AWS::Detective::Graph"
  | "AWS::GlobalAccelerator::Accelerator"
  | "AWS::GlobalAccelerator::EndpointGroup"
  | "AWS::GlobalAccelerator::Listener"
  | "AWS::EC2::TransitGatewayAttachment"
  | "AWS::EC2::TransitGatewayRouteTable"
  | "AWS::DMS::Certificate"
  | "AWS::AppConfig::Application"
  | "AWS::AppSync::GraphQLApi"
  | "AWS::DataSync::LocationSMB"
  | "AWS::DataSync::LocationFSxLustre"
  | "AWS::DataSync::LocationS3"
  | "AWS::DataSync::LocationEFS"
  | "AWS::DataSync::Task"
  | "AWS::DataSync::LocationNFS"
  | "AWS::EC2::NetworkInsightsAccessScopeAnalysis"
  | "AWS::EKS::FargateProfile"
  | "AWS::Glue::Job"
  | "AWS::GuardDuty::ThreatIntelSet"
  | "AWS::GuardDuty::IPSet"
  | "AWS::SageMaker::Workteam"
  | "AWS::SageMaker::NotebookInstanceLifecycleConfig"
  | "AWS::ServiceDiscovery::Service"
  | "AWS::ServiceDiscovery::PublicDnsNamespace"
  | "AWS::SES::ContactList"
  | "AWS::SES::ConfigurationSet"
  | "AWS::Route53::HostedZone"
  | "AWS::IoTEvents::Input"
  | "AWS::IoTEvents::DetectorModel"
  | "AWS::IoTEvents::AlarmModel"
  | "AWS::ServiceDiscovery::HttpNamespace"
  | "AWS::Events::EventBus"
  | "AWS::ImageBuilder::ContainerRecipe"
  | "AWS::ImageBuilder::DistributionConfiguration"
  | "AWS::ImageBuilder::InfrastructureConfiguration"
  | "AWS::DataSync::LocationObjectStorage"
  | "AWS::DataSync::LocationHDFS"
  | "AWS::Glue::Classifier"
  | "AWS::Route53RecoveryReadiness::Cell"
  | "AWS::Route53RecoveryReadiness::ReadinessCheck"
  | "AWS::ECR::RegistryPolicy"
  | "AWS::Backup::ReportPlan"
  | "AWS::Lightsail::Certificate"
  | "AWS::RUM::AppMonitor"
  | "AWS::Events::Endpoint"
  | "AWS::SES::ReceiptRuleSet"
  | "AWS::Events::Archive"
  | "AWS::Events::ApiDestination"
  | "AWS::Lightsail::Disk"
  | "AWS::FIS::ExperimentTemplate"
  | "AWS::DataSync::LocationFSxWindows"
  | "AWS::SES::ReceiptFilter"
  | "AWS::GuardDuty::Filter"
  | "AWS::SES::Template"
  | "AWS::AmazonMQ::Broker"
  | "AWS::AppConfig::Environment"
  | "AWS::AppConfig::ConfigurationProfile"
  | "AWS::Cloud9::EnvironmentEC2"
  | "AWS::EventSchemas::Registry"
  | "AWS::EventSchemas::RegistryPolicy"
  | "AWS::EventSchemas::Discoverer"
  | "AWS::FraudDetector::Label"
  | "AWS::FraudDetector::EntityType"
  | "AWS::FraudDetector::Variable"
  | "AWS::FraudDetector::Outcome"
  | "AWS::IoT::Authorizer"
  | "AWS::IoT::SecurityProfile"
  | "AWS::IoT::RoleAlias"
  | "AWS::IoT::Dimension"
  | "AWS::IoTAnalytics::Datastore"
  | "AWS::Lightsail::Bucket"
  | "AWS::Lightsail::StaticIp"
  | "AWS::MediaPackage::PackagingGroup"
  | "AWS::Route53RecoveryReadiness::RecoveryGroup"
  | "AWS::ResilienceHub::ResiliencyPolicy"
  | "AWS::Transfer::Workflow"
  | "AWS::EKS::IdentityProviderConfig"
  | "AWS::EKS::Addon"
  | "AWS::Glue::MLTransform"
  | "AWS::IoT::Policy"
  | "AWS::IoT::MitigationAction"
  | "AWS::IoTTwinMaker::Workspace"
  | "AWS::IoTTwinMaker::Entity"
  | "AWS::IoTAnalytics::Dataset"
  | "AWS::IoTAnalytics::Pipeline"
  | "AWS::IoTAnalytics::Channel"
  | "AWS::IoTSiteWise::Dashboard"
  | "AWS::IoTSiteWise::Project"
  | "AWS::IoTSiteWise::Portal"
  | "AWS::IoTSiteWise::AssetModel"
  | "AWS::IVS::Channel"
  | "AWS::IVS::RecordingConfiguration"
  | "AWS::IVS::PlaybackKeyPair"
  | "AWS::KinesisAnalyticsV2::Application"
  | "AWS::RDS::GlobalCluster"
  | "AWS::S3::MultiRegionAccessPoint"
  | "AWS::DeviceFarm::TestGridProject"
  | "AWS::Budgets::BudgetsAction"
  | "AWS::Lex::Bot"
  | "AWS::CodeGuruReviewer::RepositoryAssociation"
  | "AWS::IoT::CustomMetric"
  | "AWS::Route53Resolver::FirewallDomainList"
  | "AWS::RoboMaker::RobotApplicationVersion"
  | "AWS::EC2::TrafficMirrorSession"
  | "AWS::IoTSiteWise::Gateway"
  | "AWS::Lex::BotAlias"
  | "AWS::LookoutMetrics::Alert"
  | "AWS::IoT::AccountAuditConfiguration"
  | "AWS::EC2::TrafficMirrorTarget"
  | "AWS::S3::StorageLens"
  | "AWS::IoT::ScheduledAudit"
  | "AWS::Events::Connection"
  | "AWS::EventSchemas::Schema"
  | "AWS::MediaPackage::PackagingConfiguration"
  | "AWS::KinesisVideo::SignalingChannel"
  | "AWS::AppStream::DirectoryConfig"
  | "AWS::LookoutVision::Project"
  | "AWS::Route53RecoveryControl::Cluster"
  | "AWS::Route53RecoveryControl::SafetyRule"
  | "AWS::Route53RecoveryControl::ControlPanel"
  | "AWS::Route53RecoveryControl::RoutingControl"
  | "AWS::Route53RecoveryReadiness::ResourceSet"
  | "AWS::RoboMaker::SimulationApplication"
  | "AWS::RoboMaker::RobotApplication"
  | "AWS::HealthLake::FHIRDatastore"
  | "AWS::Pinpoint::Segment"
  | "AWS::Pinpoint::ApplicationSettings"
  | "AWS::Events::Rule"
  | "AWS::EC2::DHCPOptions"
  | "AWS::EC2::NetworkInsightsPath"
  | "AWS::EC2::TrafficMirrorFilter"
  | "AWS::EC2::IPAM"
  | "AWS::IoTTwinMaker::Scene"
  | "AWS::NetworkManager::TransitGatewayRegistration"
  | "AWS::CustomerProfiles::Domain"
  | "AWS::AutoScaling::WarmPool"
  | "AWS::Connect::PhoneNumber"
  | "AWS::AppConfig::DeploymentStrategy"
  | "AWS::AppFlow::Flow"
  | "AWS::AuditManager::Assessment"
  | "AWS::CloudWatch::MetricStream"
  | "AWS::DeviceFarm::InstanceProfile"
  | "AWS::DeviceFarm::Project"
  | "AWS::EC2::EC2Fleet"
  | "AWS::EC2::SubnetRouteTableAssociation"
  | "AWS::ECR::PullThroughCacheRule"
  | "AWS::GroundStation::Config"
  | "AWS::ImageBuilder::ImagePipeline"
  | "AWS::IoT::FleetMetric"
  | "AWS::IoTWireless::ServiceProfile"
  | "AWS::NetworkManager::Device"
  | "AWS::NetworkManager::GlobalNetwork"
  | "AWS::NetworkManager::Link"
  | "AWS::NetworkManager::Site"
  | "AWS::Panorama::Package"
  | "AWS::Pinpoint::App"
  | "AWS::Redshift::ScheduledAction"
  | "AWS::Route53Resolver::FirewallRuleGroupAssociation"
  | "AWS::SageMaker::AppImageConfig"
  | "AWS::SageMaker::Image"
  | "AWS::ECS::TaskSet"
  | "AWS::Cassandra::Keyspace"
  | "AWS::Signer::SigningProfile"
  | "AWS::Amplify::App"
  | "AWS::AppMesh::VirtualNode"
  | "AWS::AppMesh::VirtualService"
  | "AWS::AppRunner::VpcConnector"
  | "AWS::AppStream::Application"
  | "AWS::CodeArtifact::Repository"
  | "AWS::EC2::PrefixList"
  | "AWS::EC2::SpotFleet"
  | "AWS::Evidently::Project"
  | "AWS::Forecast::Dataset"
  | "AWS::IAM::SAMLProvider"
  | "AWS::IAM::ServerCertificate"
  | "AWS::Pinpoint::Campaign"
  | "AWS::Pinpoint::InAppTemplate"
  | "AWS::SageMaker::Domain"
  | "AWS::Transfer::Agreement"
  | "AWS::Transfer::Connector"
  | "AWS::KinesisFirehose::DeliveryStream"
  | "AWS::Amplify::Branch"
  | "AWS::AppIntegrations::EventIntegration"
  | "AWS::AppMesh::Route"
  | "AWS::Athena::PreparedStatement"
  | "AWS::EC2::IPAMScope"
  | "AWS::Evidently::Launch"
  | "AWS::Forecast::DatasetGroup"
  | "AWS::GreengrassV2::ComponentVersion"
  | "AWS::GroundStation::MissionProfile"
  | "AWS::MediaConnect::FlowEntitlement"
  | "AWS::MediaConnect::FlowVpcInterface"
  | "AWS::MediaTailor::PlaybackConfiguration"
  | "AWS::MSK::Configuration"
  | "AWS::Personalize::Dataset"
  | "AWS::Personalize::Schema"
  | "AWS::Personalize::Solution"
  | "AWS::Pinpoint::EmailTemplate"
  | "AWS::Pinpoint::EventStream"
  | "AWS::ResilienceHub::App"
  | "AWS::ACMPCA::CertificateAuthority"
  | "AWS::AppConfig::HostedConfigurationVersion"
  | "AWS::AppMesh::VirtualGateway"
  | "AWS::AppMesh::VirtualRouter"
  | "AWS::AppRunner::Service"
  | "AWS::CustomerProfiles::ObjectType"
  | "AWS::DMS::Endpoint"
  | "AWS::EC2::CapacityReservation"
  | "AWS::EC2::ClientVpnEndpoint"
  | "AWS::Kendra::Index"
  | "AWS::KinesisVideo::Stream"
  | "AWS::Logs::Destination"
  | "AWS::Pinpoint::EmailChannel"
  | "AWS::S3::AccessPoint"
  | "AWS::NetworkManager::CustomerGatewayAssociation"
  | "AWS::NetworkManager::LinkAssociation"
  | "AWS::IoTWireless::MulticastGroup"
  | "AWS::Personalize::DatasetGroup"
  | "AWS::IoTTwinMaker::ComponentType"
  | "AWS::CodeBuild::ReportGroup"
  | "AWS::SageMaker::FeatureGroup"
  | "AWS::MSK::BatchScramSecret"
  | "AWS::AppStream::Stack"
  | "AWS::IoT::JobTemplate"
  | "AWS::IoTWireless::FuotaTask"
  | "AWS::IoT::ProvisioningTemplate"
  | "AWS::InspectorV2::Filter"
  | "AWS::Route53Resolver::ResolverQueryLoggingConfigAssociation"
  | "AWS::ServiceDiscovery::Instance"
  | "AWS::Transfer::Certificate"
  | "AWS::MediaConnect::FlowSource"
  | "AWS::APS::RuleGroupsNamespace"
  | "AWS::CodeGuruProfiler::ProfilingGroup"
  | "AWS::Route53Resolver::ResolverQueryLoggingConfig"
  | "AWS::Batch::SchedulingPolicy"
  | "AWS::ACMPCA::CertificateAuthorityActivation"
  | "AWS::AppMesh::GatewayRoute"
  | "AWS::AppMesh::Mesh"
  | "AWS::Connect::Instance"
  | "AWS::Connect::QuickConnect"
  | "AWS::EC2::CarrierGateway"
  | "AWS::EC2::IPAMPool"
  | "AWS::EC2::TransitGatewayConnect"
  | "AWS::EC2::TransitGatewayMulticastDomain"
  | "AWS::ECS::CapacityProvider"
  | "AWS::IAM::InstanceProfile"
  | "AWS::IoT::CACertificate"
  | "AWS::IoTTwinMaker::SyncJob"
  | "AWS::KafkaConnect::Connector"
  | "AWS::Lambda::CodeSigningConfig"
  | "AWS::NetworkManager::ConnectPeer"
  | "AWS::ResourceExplorer2::Index"
  | "AWS::AppStream::Fleet"
  | "AWS::Cognito::UserPool"
  | "AWS::Cognito::UserPoolClient"
  | "AWS::Cognito::UserPoolGroup"
  | "AWS::EC2::NetworkInsightsAccessScope"
  | "AWS::EC2::NetworkInsightsAnalysis"
  | "AWS::Grafana::Workspace"
  | "AWS::GroundStation::DataflowEndpointGroup"
  | "AWS::ImageBuilder::ImageRecipe"
  | "AWS::KMS::Alias"
  | "AWS::M2::Environment"
  | "AWS::QuickSight::DataSource"
  | "AWS::QuickSight::Template"
  | "AWS::QuickSight::Theme"
  | "AWS::RDS::OptionGroup"
  | "AWS::Redshift::EndpointAccess"
  | "AWS::Route53Resolver::FirewallRuleGroup"
  | "AWS::SSM::Document"
  | "AWS::AppConfig::ExtensionAssociation"
  | "AWS::AppIntegrations::Application"
  | "AWS::AppSync::ApiCache"
  | "AWS::Bedrock::Guardrail"
  | "AWS::Bedrock::KnowledgeBase"
  | "AWS::Cognito::IdentityPool"
  | "AWS::Connect::Rule"
  | "AWS::Connect::User"
  | "AWS::EC2::ClientVpnTargetNetworkAssociation"
  | "AWS::EC2::EIPAssociation"
  | "AWS::EC2::IPAMResourceDiscovery"
  | "AWS::EC2::IPAMResourceDiscoveryAssociation"
  | "AWS::EC2::InstanceConnectEndpoint"
  | "AWS::EC2::SnapshotBlockPublicAccess"
  | "AWS::EC2::VPCBlockPublicAccessExclusion"
  | "AWS::EC2::VPCBlockPublicAccessOptions"
  | "AWS::EC2::VPCEndpointConnectionNotification"
  | "AWS::EC2::VPNConnectionRoute"
  | "AWS::Evidently::Segment"
  | "AWS::IAM::OIDCProvider"
  | "AWS::InspectorV2::Activation"
  | "AWS::MSK::ClusterPolicy"
  | "AWS::MSK::VpcConnection"
  | "AWS::MediaConnect::Gateway"
  | "AWS::MemoryDB::SubnetGroup"
  | "AWS::OpenSearchServerless::Collection"
  | "AWS::OpenSearchServerless::VpcEndpoint"
  | "AWS::Redshift::EndpointAuthorization"
  | "AWS::Route53Profiles::Profile"
  | "AWS::S3::StorageLensGroup"
  | "AWS::S3Express::BucketPolicy"
  | "AWS::S3Express::DirectoryBucket"
  | "AWS::SageMaker::InferenceExperiment"
  | "AWS::SecurityHub::Standard"
  | "AWS::Transfer::Profile"
  | "AWS::CloudFormation::StackSet"
  | "AWS::MediaPackageV2::Channel"
  | "AWS::S3::AccessGrantsLocation"
  | "AWS::S3::AccessGrant"
  | "AWS::S3::AccessGrantsInstance"
  | "AWS::EMRServerless::Application"
  | "AWS::Config::AggregationAuthorization"
  | "AWS::Bedrock::ApplicationInferenceProfile"
  | "AWS::ApiGatewayV2::Integration"
  | "AWS::SageMaker::MlflowTrackingServer"
  | "AWS::SageMaker::ModelBiasJobDefinition"
  | "AWS::SecretsManager::RotationSchedule"
  | "AWS::Deadline::QueueFleetAssociation"
  | "AWS::ECR::RepositoryCreationTemplate"
  | "AWS::CloudFormation::LambdaHook"
  | "AWS::EC2::SubnetNetworkAclAssociation"
  | "AWS::ApiGateway::UsagePlan"
  | "AWS::AppConfig::Extension"
  | "AWS::Deadline::Fleet"
  | "AWS::EMR::Studio"
  | "AWS::S3Tables::TableBucket"
  | "AWS::CloudFront::RealtimeLogConfig"
  | "AWS::BackupGateway::Hypervisor"
  | "AWS::BCMDataExports::Export"
  | "AWS::CloudFormation::GuardHook"
  | "AWS::CloudFront::PublicKey"
  | "AWS::CloudTrail::EventDataStore"
  | "AWS::EntityResolution::IdMappingWorkflow"
  | "AWS::EntityResolution::SchemaMapping"
  | "AWS::IoT::DomainConfiguration"
  | "AWS::PCAConnectorAD::DirectoryRegistration"
  | "AWS::RDS::Integration"
  | "AWS::Config::ConformancePack"
  | "AWS::RolesAnywhere::Profile"
  | "AWS::CodeArtifact::Domain"
  | "AWS::Backup::RestoreTestingPlan"
  | "AWS::Config::StoredQuery"
  | "AWS::SageMaker::DataQualityJobDefinition"
  | "AWS::SageMaker::ModelExplainabilityJobDefinition"
  | "AWS::SageMaker::ModelQualityJobDefinition"
  | "AWS::SageMaker::StudioLifecycleConfig"
  | "AWS::SES::DedicatedIpPool"
  | "AWS::SES::MailManagerTrafficPolicy"
  | "AWS::SSM::ResourceDataSync"
  | "AWS::BedrockAgentCore::Runtime"
  | "AWS::BedrockAgentCore::BrowserCustom"
  | "AWS::ElasticLoadBalancingV2::TargetGroup"
  | "AWS::EMRContainers::VirtualCluster"
  | "AWS::EntityResolution::MatchingWorkflow"
  | "AWS::IoTCoreDeviceAdvisor::SuiteDefinition"
  | "AWS::EC2::SecurityGroupVpcAssociation"
  | "AWS::EC2::VerifiedAccessInstance"
  | "AWS::KafkaConnect::CustomPlugin"
  | "AWS::NetworkManager::TransitGatewayPeering"
  | "AWS::OpenSearchServerless::SecurityConfig"
  | "AWS::Redshift::Integration"
  | "AWS::RolesAnywhere::TrustAnchor"
  | "AWS::Route53Profiles::ProfileAssociation"
  | "AWS::SSMIncidents::ResponsePlan"
  | "AWS::Transfer::Server"
  | "AWS::Glue::Database"
  | "AWS::Organizations::OrganizationalUnit"
  | "AWS::EC2::IPAMPoolCidr"
  | "AWS::EC2::VPCGatewayAttachment"
  | "AWS::Bedrock::Prompt"
  | "AWS::Comprehend::Flywheel"
  | "AWS::DataSync::Agent"
  | "AWS::MediaTailor::LiveSource"
  | "AWS::MSK::ServerlessCluster"
  | "AWS::IoTSiteWise::Asset"
  | "AWS::B2BI::Capability"
  | "AWS::CloudFront::KeyValueStore"
  | "AWS::Deadline::Monitor"
  | "AWS::GuardDuty::MalwareProtectionPlan"
  | "AWS::Location::APIKey"
  | "AWS::MediaPackageV2::OriginEndpoint"
  | "AWS::PCAConnectorAD::Connector"
  | "AWS::S3Tables::TableBucketPolicy"
  | "AWS::SecretsManager::ResourcePolicy"
  | "AWS::SSMContacts::Contact"
  | "AWS::IoT::ThingGroup"
  | "AWS::ImageBuilder::LifecyclePolicy"
  | "AWS::GameLift::Build"
  | "AWS::ECR::ReplicationConfiguration"
  | "AWS::EC2::SubnetCidrBlock"
  | "AWS::Connect::SecurityProfile"
  | "AWS::CleanRoomsML::TrainingDataset"
  | "AWS::AppStream::AppBlockBuilder"
  | "AWS::Route53::DNSSEC"
  | "AWS::SageMaker::UserProfile"
  | "AWS::ApiGateway::Method";

export const ResourceType = Schema.Literals([
  "AWS::EC2::CustomerGateway",
  "AWS::EC2::EIP",
  "AWS::EC2::Host",
  "AWS::EC2::Instance",
  "AWS::EC2::InternetGateway",
  "AWS::EC2::NetworkAcl",
  "AWS::EC2::NetworkInterface",
  "AWS::EC2::RouteTable",
  "AWS::EC2::SecurityGroup",
  "AWS::EC2::Subnet",
  "AWS::CloudTrail::Trail",
  "AWS::EC2::Volume",
  "AWS::EC2::VPC",
  "AWS::EC2::VPNConnection",
  "AWS::EC2::VPNGateway",
  "AWS::EC2::RegisteredHAInstance",
  "AWS::EC2::NatGateway",
  "AWS::EC2::EgressOnlyInternetGateway",
  "AWS::EC2::VPCEndpoint",
  "AWS::EC2::VPCEndpointService",
  "AWS::EC2::FlowLog",
  "AWS::EC2::VPCPeeringConnection",
  "AWS::Elasticsearch::Domain",
  "AWS::IAM::Group",
  "AWS::IAM::Policy",
  "AWS::IAM::Role",
  "AWS::IAM::User",
  "AWS::ElasticLoadBalancingV2::LoadBalancer",
  "AWS::ACM::Certificate",
  "AWS::RDS::DBInstance",
  "AWS::RDS::DBSubnetGroup",
  "AWS::RDS::DBSecurityGroup",
  "AWS::RDS::DBSnapshot",
  "AWS::RDS::DBCluster",
  "AWS::RDS::DBClusterSnapshot",
  "AWS::RDS::EventSubscription",
  "AWS::S3::Bucket",
  "AWS::S3::AccountPublicAccessBlock",
  "AWS::Redshift::Cluster",
  "AWS::Redshift::ClusterSnapshot",
  "AWS::Redshift::ClusterParameterGroup",
  "AWS::Redshift::ClusterSecurityGroup",
  "AWS::Redshift::ClusterSubnetGroup",
  "AWS::Redshift::EventSubscription",
  "AWS::SSM::ManagedInstanceInventory",
  "AWS::CloudWatch::Alarm",
  "AWS::CloudFormation::Stack",
  "AWS::ElasticLoadBalancing::LoadBalancer",
  "AWS::AutoScaling::AutoScalingGroup",
  "AWS::AutoScaling::LaunchConfiguration",
  "AWS::AutoScaling::ScalingPolicy",
  "AWS::AutoScaling::ScheduledAction",
  "AWS::DynamoDB::Table",
  "AWS::CodeBuild::Project",
  "AWS::WAF::RateBasedRule",
  "AWS::WAF::Rule",
  "AWS::WAF::RuleGroup",
  "AWS::WAF::WebACL",
  "AWS::WAFRegional::RateBasedRule",
  "AWS::WAFRegional::Rule",
  "AWS::WAFRegional::RuleGroup",
  "AWS::WAFRegional::WebACL",
  "AWS::CloudFront::Distribution",
  "AWS::CloudFront::StreamingDistribution",
  "AWS::Lambda::Function",
  "AWS::NetworkFirewall::Firewall",
  "AWS::NetworkFirewall::FirewallPolicy",
  "AWS::NetworkFirewall::RuleGroup",
  "AWS::ElasticBeanstalk::Application",
  "AWS::ElasticBeanstalk::ApplicationVersion",
  "AWS::ElasticBeanstalk::Environment",
  "AWS::WAFv2::WebACL",
  "AWS::WAFv2::RuleGroup",
  "AWS::WAFv2::IPSet",
  "AWS::WAFv2::RegexPatternSet",
  "AWS::WAFv2::ManagedRuleSet",
  "AWS::XRay::EncryptionConfig",
  "AWS::SSM::AssociationCompliance",
  "AWS::SSM::PatchCompliance",
  "AWS::Shield::Protection",
  "AWS::ShieldRegional::Protection",
  "AWS::Config::ConformancePackCompliance",
  "AWS::Config::ResourceCompliance",
  "AWS::ApiGateway::Stage",
  "AWS::ApiGateway::RestApi",
  "AWS::ApiGatewayV2::Stage",
  "AWS::ApiGatewayV2::Api",
  "AWS::CodePipeline::Pipeline",
  "AWS::ServiceCatalog::CloudFormationProvisionedProduct",
  "AWS::ServiceCatalog::CloudFormationProduct",
  "AWS::ServiceCatalog::Portfolio",
  "AWS::SQS::Queue",
  "AWS::KMS::Key",
  "AWS::QLDB::Ledger",
  "AWS::SecretsManager::Secret",
  "AWS::SNS::Topic",
  "AWS::SSM::FileData",
  "AWS::Backup::BackupPlan",
  "AWS::Backup::BackupSelection",
  "AWS::Backup::BackupVault",
  "AWS::Backup::RecoveryPoint",
  "AWS::ECR::Repository",
  "AWS::ECS::Cluster",
  "AWS::ECS::Service",
  "AWS::ECS::TaskDefinition",
  "AWS::EFS::AccessPoint",
  "AWS::EFS::FileSystem",
  "AWS::EKS::Cluster",
  "AWS::OpenSearch::Domain",
  "AWS::EC2::TransitGateway",
  "AWS::Kinesis::Stream",
  "AWS::Kinesis::StreamConsumer",
  "AWS::CodeDeploy::Application",
  "AWS::CodeDeploy::DeploymentConfig",
  "AWS::CodeDeploy::DeploymentGroup",
  "AWS::EC2::LaunchTemplate",
  "AWS::ECR::PublicRepository",
  "AWS::GuardDuty::Detector",
  "AWS::EMR::SecurityConfiguration",
  "AWS::SageMaker::CodeRepository",
  "AWS::Route53Resolver::ResolverEndpoint",
  "AWS::Route53Resolver::ResolverRule",
  "AWS::Route53Resolver::ResolverRuleAssociation",
  "AWS::DMS::ReplicationSubnetGroup",
  "AWS::DMS::EventSubscription",
  "AWS::MSK::Cluster",
  "AWS::StepFunctions::Activity",
  "AWS::WorkSpaces::Workspace",
  "AWS::WorkSpaces::ConnectionAlias",
  "AWS::SageMaker::Model",
  "AWS::ElasticLoadBalancingV2::Listener",
  "AWS::StepFunctions::StateMachine",
  "AWS::Batch::JobQueue",
  "AWS::Batch::ComputeEnvironment",
  "AWS::AccessAnalyzer::Analyzer",
  "AWS::Athena::WorkGroup",
  "AWS::Athena::DataCatalog",
  "AWS::Detective::Graph",
  "AWS::GlobalAccelerator::Accelerator",
  "AWS::GlobalAccelerator::EndpointGroup",
  "AWS::GlobalAccelerator::Listener",
  "AWS::EC2::TransitGatewayAttachment",
  "AWS::EC2::TransitGatewayRouteTable",
  "AWS::DMS::Certificate",
  "AWS::AppConfig::Application",
  "AWS::AppSync::GraphQLApi",
  "AWS::DataSync::LocationSMB",
  "AWS::DataSync::LocationFSxLustre",
  "AWS::DataSync::LocationS3",
  "AWS::DataSync::LocationEFS",
  "AWS::DataSync::Task",
  "AWS::DataSync::LocationNFS",
  "AWS::EC2::NetworkInsightsAccessScopeAnalysis",
  "AWS::EKS::FargateProfile",
  "AWS::Glue::Job",
  "AWS::GuardDuty::ThreatIntelSet",
  "AWS::GuardDuty::IPSet",
  "AWS::SageMaker::Workteam",
  "AWS::SageMaker::NotebookInstanceLifecycleConfig",
  "AWS::ServiceDiscovery::Service",
  "AWS::ServiceDiscovery::PublicDnsNamespace",
  "AWS::SES::ContactList",
  "AWS::SES::ConfigurationSet",
  "AWS::Route53::HostedZone",
  "AWS::IoTEvents::Input",
  "AWS::IoTEvents::DetectorModel",
  "AWS::IoTEvents::AlarmModel",
  "AWS::ServiceDiscovery::HttpNamespace",
  "AWS::Events::EventBus",
  "AWS::ImageBuilder::ContainerRecipe",
  "AWS::ImageBuilder::DistributionConfiguration",
  "AWS::ImageBuilder::InfrastructureConfiguration",
  "AWS::DataSync::LocationObjectStorage",
  "AWS::DataSync::LocationHDFS",
  "AWS::Glue::Classifier",
  "AWS::Route53RecoveryReadiness::Cell",
  "AWS::Route53RecoveryReadiness::ReadinessCheck",
  "AWS::ECR::RegistryPolicy",
  "AWS::Backup::ReportPlan",
  "AWS::Lightsail::Certificate",
  "AWS::RUM::AppMonitor",
  "AWS::Events::Endpoint",
  "AWS::SES::ReceiptRuleSet",
  "AWS::Events::Archive",
  "AWS::Events::ApiDestination",
  "AWS::Lightsail::Disk",
  "AWS::FIS::ExperimentTemplate",
  "AWS::DataSync::LocationFSxWindows",
  "AWS::SES::ReceiptFilter",
  "AWS::GuardDuty::Filter",
  "AWS::SES::Template",
  "AWS::AmazonMQ::Broker",
  "AWS::AppConfig::Environment",
  "AWS::AppConfig::ConfigurationProfile",
  "AWS::Cloud9::EnvironmentEC2",
  "AWS::EventSchemas::Registry",
  "AWS::EventSchemas::RegistryPolicy",
  "AWS::EventSchemas::Discoverer",
  "AWS::FraudDetector::Label",
  "AWS::FraudDetector::EntityType",
  "AWS::FraudDetector::Variable",
  "AWS::FraudDetector::Outcome",
  "AWS::IoT::Authorizer",
  "AWS::IoT::SecurityProfile",
  "AWS::IoT::RoleAlias",
  "AWS::IoT::Dimension",
  "AWS::IoTAnalytics::Datastore",
  "AWS::Lightsail::Bucket",
  "AWS::Lightsail::StaticIp",
  "AWS::MediaPackage::PackagingGroup",
  "AWS::Route53RecoveryReadiness::RecoveryGroup",
  "AWS::ResilienceHub::ResiliencyPolicy",
  "AWS::Transfer::Workflow",
  "AWS::EKS::IdentityProviderConfig",
  "AWS::EKS::Addon",
  "AWS::Glue::MLTransform",
  "AWS::IoT::Policy",
  "AWS::IoT::MitigationAction",
  "AWS::IoTTwinMaker::Workspace",
  "AWS::IoTTwinMaker::Entity",
  "AWS::IoTAnalytics::Dataset",
  "AWS::IoTAnalytics::Pipeline",
  "AWS::IoTAnalytics::Channel",
  "AWS::IoTSiteWise::Dashboard",
  "AWS::IoTSiteWise::Project",
  "AWS::IoTSiteWise::Portal",
  "AWS::IoTSiteWise::AssetModel",
  "AWS::IVS::Channel",
  "AWS::IVS::RecordingConfiguration",
  "AWS::IVS::PlaybackKeyPair",
  "AWS::KinesisAnalyticsV2::Application",
  "AWS::RDS::GlobalCluster",
  "AWS::S3::MultiRegionAccessPoint",
  "AWS::DeviceFarm::TestGridProject",
  "AWS::Budgets::BudgetsAction",
  "AWS::Lex::Bot",
  "AWS::CodeGuruReviewer::RepositoryAssociation",
  "AWS::IoT::CustomMetric",
  "AWS::Route53Resolver::FirewallDomainList",
  "AWS::RoboMaker::RobotApplicationVersion",
  "AWS::EC2::TrafficMirrorSession",
  "AWS::IoTSiteWise::Gateway",
  "AWS::Lex::BotAlias",
  "AWS::LookoutMetrics::Alert",
  "AWS::IoT::AccountAuditConfiguration",
  "AWS::EC2::TrafficMirrorTarget",
  "AWS::S3::StorageLens",
  "AWS::IoT::ScheduledAudit",
  "AWS::Events::Connection",
  "AWS::EventSchemas::Schema",
  "AWS::MediaPackage::PackagingConfiguration",
  "AWS::KinesisVideo::SignalingChannel",
  "AWS::AppStream::DirectoryConfig",
  "AWS::LookoutVision::Project",
  "AWS::Route53RecoveryControl::Cluster",
  "AWS::Route53RecoveryControl::SafetyRule",
  "AWS::Route53RecoveryControl::ControlPanel",
  "AWS::Route53RecoveryControl::RoutingControl",
  "AWS::Route53RecoveryReadiness::ResourceSet",
  "AWS::RoboMaker::SimulationApplication",
  "AWS::RoboMaker::RobotApplication",
  "AWS::HealthLake::FHIRDatastore",
  "AWS::Pinpoint::Segment",
  "AWS::Pinpoint::ApplicationSettings",
  "AWS::Events::Rule",
  "AWS::EC2::DHCPOptions",
  "AWS::EC2::NetworkInsightsPath",
  "AWS::EC2::TrafficMirrorFilter",
  "AWS::EC2::IPAM",
  "AWS::IoTTwinMaker::Scene",
  "AWS::NetworkManager::TransitGatewayRegistration",
  "AWS::CustomerProfiles::Domain",
  "AWS::AutoScaling::WarmPool",
  "AWS::Connect::PhoneNumber",
  "AWS::AppConfig::DeploymentStrategy",
  "AWS::AppFlow::Flow",
  "AWS::AuditManager::Assessment",
  "AWS::CloudWatch::MetricStream",
  "AWS::DeviceFarm::InstanceProfile",
  "AWS::DeviceFarm::Project",
  "AWS::EC2::EC2Fleet",
  "AWS::EC2::SubnetRouteTableAssociation",
  "AWS::ECR::PullThroughCacheRule",
  "AWS::GroundStation::Config",
  "AWS::ImageBuilder::ImagePipeline",
  "AWS::IoT::FleetMetric",
  "AWS::IoTWireless::ServiceProfile",
  "AWS::NetworkManager::Device",
  "AWS::NetworkManager::GlobalNetwork",
  "AWS::NetworkManager::Link",
  "AWS::NetworkManager::Site",
  "AWS::Panorama::Package",
  "AWS::Pinpoint::App",
  "AWS::Redshift::ScheduledAction",
  "AWS::Route53Resolver::FirewallRuleGroupAssociation",
  "AWS::SageMaker::AppImageConfig",
  "AWS::SageMaker::Image",
  "AWS::ECS::TaskSet",
  "AWS::Cassandra::Keyspace",
  "AWS::Signer::SigningProfile",
  "AWS::Amplify::App",
  "AWS::AppMesh::VirtualNode",
  "AWS::AppMesh::VirtualService",
  "AWS::AppRunner::VpcConnector",
  "AWS::AppStream::Application",
  "AWS::CodeArtifact::Repository",
  "AWS::EC2::PrefixList",
  "AWS::EC2::SpotFleet",
  "AWS::Evidently::Project",
  "AWS::Forecast::Dataset",
  "AWS::IAM::SAMLProvider",
  "AWS::IAM::ServerCertificate",
  "AWS::Pinpoint::Campaign",
  "AWS::Pinpoint::InAppTemplate",
  "AWS::SageMaker::Domain",
  "AWS::Transfer::Agreement",
  "AWS::Transfer::Connector",
  "AWS::KinesisFirehose::DeliveryStream",
  "AWS::Amplify::Branch",
  "AWS::AppIntegrations::EventIntegration",
  "AWS::AppMesh::Route",
  "AWS::Athena::PreparedStatement",
  "AWS::EC2::IPAMScope",
  "AWS::Evidently::Launch",
  "AWS::Forecast::DatasetGroup",
  "AWS::GreengrassV2::ComponentVersion",
  "AWS::GroundStation::MissionProfile",
  "AWS::MediaConnect::FlowEntitlement",
  "AWS::MediaConnect::FlowVpcInterface",
  "AWS::MediaTailor::PlaybackConfiguration",
  "AWS::MSK::Configuration",
  "AWS::Personalize::Dataset",
  "AWS::Personalize::Schema",
  "AWS::Personalize::Solution",
  "AWS::Pinpoint::EmailTemplate",
  "AWS::Pinpoint::EventStream",
  "AWS::ResilienceHub::App",
  "AWS::ACMPCA::CertificateAuthority",
  "AWS::AppConfig::HostedConfigurationVersion",
  "AWS::AppMesh::VirtualGateway",
  "AWS::AppMesh::VirtualRouter",
  "AWS::AppRunner::Service",
  "AWS::CustomerProfiles::ObjectType",
  "AWS::DMS::Endpoint",
  "AWS::EC2::CapacityReservation",
  "AWS::EC2::ClientVpnEndpoint",
  "AWS::Kendra::Index",
  "AWS::KinesisVideo::Stream",
  "AWS::Logs::Destination",
  "AWS::Pinpoint::EmailChannel",
  "AWS::S3::AccessPoint",
  "AWS::NetworkManager::CustomerGatewayAssociation",
  "AWS::NetworkManager::LinkAssociation",
  "AWS::IoTWireless::MulticastGroup",
  "AWS::Personalize::DatasetGroup",
  "AWS::IoTTwinMaker::ComponentType",
  "AWS::CodeBuild::ReportGroup",
  "AWS::SageMaker::FeatureGroup",
  "AWS::MSK::BatchScramSecret",
  "AWS::AppStream::Stack",
  "AWS::IoT::JobTemplate",
  "AWS::IoTWireless::FuotaTask",
  "AWS::IoT::ProvisioningTemplate",
  "AWS::InspectorV2::Filter",
  "AWS::Route53Resolver::ResolverQueryLoggingConfigAssociation",
  "AWS::ServiceDiscovery::Instance",
  "AWS::Transfer::Certificate",
  "AWS::MediaConnect::FlowSource",
  "AWS::APS::RuleGroupsNamespace",
  "AWS::CodeGuruProfiler::ProfilingGroup",
  "AWS::Route53Resolver::ResolverQueryLoggingConfig",
  "AWS::Batch::SchedulingPolicy",
  "AWS::ACMPCA::CertificateAuthorityActivation",
  "AWS::AppMesh::GatewayRoute",
  "AWS::AppMesh::Mesh",
  "AWS::Connect::Instance",
  "AWS::Connect::QuickConnect",
  "AWS::EC2::CarrierGateway",
  "AWS::EC2::IPAMPool",
  "AWS::EC2::TransitGatewayConnect",
  "AWS::EC2::TransitGatewayMulticastDomain",
  "AWS::ECS::CapacityProvider",
  "AWS::IAM::InstanceProfile",
  "AWS::IoT::CACertificate",
  "AWS::IoTTwinMaker::SyncJob",
  "AWS::KafkaConnect::Connector",
  "AWS::Lambda::CodeSigningConfig",
  "AWS::NetworkManager::ConnectPeer",
  "AWS::ResourceExplorer2::Index",
  "AWS::AppStream::Fleet",
  "AWS::Cognito::UserPool",
  "AWS::Cognito::UserPoolClient",
  "AWS::Cognito::UserPoolGroup",
  "AWS::EC2::NetworkInsightsAccessScope",
  "AWS::EC2::NetworkInsightsAnalysis",
  "AWS::Grafana::Workspace",
  "AWS::GroundStation::DataflowEndpointGroup",
  "AWS::ImageBuilder::ImageRecipe",
  "AWS::KMS::Alias",
  "AWS::M2::Environment",
  "AWS::QuickSight::DataSource",
  "AWS::QuickSight::Template",
  "AWS::QuickSight::Theme",
  "AWS::RDS::OptionGroup",
  "AWS::Redshift::EndpointAccess",
  "AWS::Route53Resolver::FirewallRuleGroup",
  "AWS::SSM::Document",
  "AWS::AppConfig::ExtensionAssociation",
  "AWS::AppIntegrations::Application",
  "AWS::AppSync::ApiCache",
  "AWS::Bedrock::Guardrail",
  "AWS::Bedrock::KnowledgeBase",
  "AWS::Cognito::IdentityPool",
  "AWS::Connect::Rule",
  "AWS::Connect::User",
  "AWS::EC2::ClientVpnTargetNetworkAssociation",
  "AWS::EC2::EIPAssociation",
  "AWS::EC2::IPAMResourceDiscovery",
  "AWS::EC2::IPAMResourceDiscoveryAssociation",
  "AWS::EC2::InstanceConnectEndpoint",
  "AWS::EC2::SnapshotBlockPublicAccess",
  "AWS::EC2::VPCBlockPublicAccessExclusion",
  "AWS::EC2::VPCBlockPublicAccessOptions",
  "AWS::EC2::VPCEndpointConnectionNotification",
  "AWS::EC2::VPNConnectionRoute",
  "AWS::Evidently::Segment",
  "AWS::IAM::OIDCProvider",
  "AWS::InspectorV2::Activation",
  "AWS::MSK::ClusterPolicy",
  "AWS::MSK::VpcConnection",
  "AWS::MediaConnect::Gateway",
  "AWS::MemoryDB::SubnetGroup",
  "AWS::OpenSearchServerless::Collection",
  "AWS::OpenSearchServerless::VpcEndpoint",
  "AWS::Redshift::EndpointAuthorization",
  "AWS::Route53Profiles::Profile",
  "AWS::S3::StorageLensGroup",
  "AWS::S3Express::BucketPolicy",
  "AWS::S3Express::DirectoryBucket",
  "AWS::SageMaker::InferenceExperiment",
  "AWS::SecurityHub::Standard",
  "AWS::Transfer::Profile",
  "AWS::CloudFormation::StackSet",
  "AWS::MediaPackageV2::Channel",
  "AWS::S3::AccessGrantsLocation",
  "AWS::S3::AccessGrant",
  "AWS::S3::AccessGrantsInstance",
  "AWS::EMRServerless::Application",
  "AWS::Config::AggregationAuthorization",
  "AWS::Bedrock::ApplicationInferenceProfile",
  "AWS::ApiGatewayV2::Integration",
  "AWS::SageMaker::MlflowTrackingServer",
  "AWS::SageMaker::ModelBiasJobDefinition",
  "AWS::SecretsManager::RotationSchedule",
  "AWS::Deadline::QueueFleetAssociation",
  "AWS::ECR::RepositoryCreationTemplate",
  "AWS::CloudFormation::LambdaHook",
  "AWS::EC2::SubnetNetworkAclAssociation",
  "AWS::ApiGateway::UsagePlan",
  "AWS::AppConfig::Extension",
  "AWS::Deadline::Fleet",
  "AWS::EMR::Studio",
  "AWS::S3Tables::TableBucket",
  "AWS::CloudFront::RealtimeLogConfig",
  "AWS::BackupGateway::Hypervisor",
  "AWS::BCMDataExports::Export",
  "AWS::CloudFormation::GuardHook",
  "AWS::CloudFront::PublicKey",
  "AWS::CloudTrail::EventDataStore",
  "AWS::EntityResolution::IdMappingWorkflow",
  "AWS::EntityResolution::SchemaMapping",
  "AWS::IoT::DomainConfiguration",
  "AWS::PCAConnectorAD::DirectoryRegistration",
  "AWS::RDS::Integration",
  "AWS::Config::ConformancePack",
  "AWS::RolesAnywhere::Profile",
  "AWS::CodeArtifact::Domain",
  "AWS::Backup::RestoreTestingPlan",
  "AWS::Config::StoredQuery",
  "AWS::SageMaker::DataQualityJobDefinition",
  "AWS::SageMaker::ModelExplainabilityJobDefinition",
  "AWS::SageMaker::ModelQualityJobDefinition",
  "AWS::SageMaker::StudioLifecycleConfig",
  "AWS::SES::DedicatedIpPool",
  "AWS::SES::MailManagerTrafficPolicy",
  "AWS::SSM::ResourceDataSync",
  "AWS::BedrockAgentCore::Runtime",
  "AWS::BedrockAgentCore::BrowserCustom",
  "AWS::ElasticLoadBalancingV2::TargetGroup",
  "AWS::EMRContainers::VirtualCluster",
  "AWS::EntityResolution::MatchingWorkflow",
  "AWS::IoTCoreDeviceAdvisor::SuiteDefinition",
  "AWS::EC2::SecurityGroupVpcAssociation",
  "AWS::EC2::VerifiedAccessInstance",
  "AWS::KafkaConnect::CustomPlugin",
  "AWS::NetworkManager::TransitGatewayPeering",
  "AWS::OpenSearchServerless::SecurityConfig",
  "AWS::Redshift::Integration",
  "AWS::RolesAnywhere::TrustAnchor",
  "AWS::Route53Profiles::ProfileAssociation",
  "AWS::SSMIncidents::ResponsePlan",
  "AWS::Transfer::Server",
  "AWS::Glue::Database",
  "AWS::Organizations::OrganizationalUnit",
  "AWS::EC2::IPAMPoolCidr",
  "AWS::EC2::VPCGatewayAttachment",
  "AWS::Bedrock::Prompt",
  "AWS::Comprehend::Flywheel",
  "AWS::DataSync::Agent",
  "AWS::MediaTailor::LiveSource",
  "AWS::MSK::ServerlessCluster",
  "AWS::IoTSiteWise::Asset",
  "AWS::B2BI::Capability",
  "AWS::CloudFront::KeyValueStore",
  "AWS::Deadline::Monitor",
  "AWS::GuardDuty::MalwareProtectionPlan",
  "AWS::Location::APIKey",
  "AWS::MediaPackageV2::OriginEndpoint",
  "AWS::PCAConnectorAD::Connector",
  "AWS::S3Tables::TableBucketPolicy",
  "AWS::SecretsManager::ResourcePolicy",
  "AWS::SSMContacts::Contact",
  "AWS::IoT::ThingGroup",
  "AWS::ImageBuilder::LifecyclePolicy",
  "AWS::GameLift::Build",
  "AWS::ECR::ReplicationConfiguration",
  "AWS::EC2::SubnetCidrBlock",
  "AWS::Connect::SecurityProfile",
  "AWS::CleanRoomsML::TrainingDataset",
  "AWS::AppStream::AppBlockBuilder",
  "AWS::Route53::DNSSEC",
  "AWS::SageMaker::UserProfile",
  "AWS::ApiGateway::Method",
]).annotate({ identifier: "ResourceType" });

export type ExclusionByResourceTypes = {
  readonly resourceTypes?: globalThis.ReadonlyArray<ResourceType>;
};

export const ExclusionByResourceTypes = Schema.Struct({
  resourceTypes: Schema.optionalKey(Schema.Array(ResourceType)),
}).annotate({ identifier: "ExclusionByResourceTypes" });

export type RecordingStrategyType =
  | "ALL_SUPPORTED_RESOURCE_TYPES"
  | "INCLUSION_BY_RESOURCE_TYPES"
  | "EXCLUSION_BY_RESOURCE_TYPES";

export const RecordingStrategyType = Schema.Literals([
  "ALL_SUPPORTED_RESOURCE_TYPES",
  "INCLUSION_BY_RESOURCE_TYPES",
  "EXCLUSION_BY_RESOURCE_TYPES",
]).annotate({ identifier: "RecordingStrategyType" });

export type RecordingStrategy = { readonly useOnly?: RecordingStrategyType };

export const RecordingStrategy = Schema.Struct({
  useOnly: Schema.optionalKey(RecordingStrategyType),
}).annotate({ identifier: "RecordingStrategy" });

export type RecordingGroup = {
  readonly allSupported?: boolean;
  readonly includeGlobalResourceTypes?: boolean;
  readonly resourceTypes?: globalThis.ReadonlyArray<ResourceType>;
  readonly exclusionByResourceTypes?: ExclusionByResourceTypes;
  readonly recordingStrategy?: RecordingStrategy;
};

export const RecordingGroup = Schema.Struct({
  allSupported: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  includeGlobalResourceTypes: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  resourceTypes: Schema.optionalKey(Schema.Array(ResourceType)),
  exclusionByResourceTypes: Schema.optionalKey(ExclusionByResourceTypes),
  recordingStrategy: Schema.optionalKey(RecordingStrategy),
}).annotate({ identifier: "RecordingGroup" });

export type RecordingFrequency = "CONTINUOUS" | "DAILY";

export const RecordingFrequency = Schema.Literals([
  "CONTINUOUS",
  "DAILY",
]).annotate({ identifier: "RecordingFrequency" });

export type RecordingModeOverride = {
  readonly description?: string;
  readonly resourceTypes: globalThis.ReadonlyArray<ResourceType>;
  readonly recordingFrequency: RecordingFrequency;
};

export const RecordingModeOverride = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  resourceTypes: Schema.Array(ResourceType),
  recordingFrequency: RecordingFrequency,
}).annotate({ identifier: "RecordingModeOverride" });

export type RecordingMode = {
  readonly recordingFrequency: RecordingFrequency;
  readonly recordingModeOverrides?: globalThis.ReadonlyArray<RecordingModeOverride>;
};

export const RecordingMode = Schema.Struct({
  recordingFrequency: RecordingFrequency,
  recordingModeOverrides: Schema.optionalKey(
    Schema.Array(RecordingModeOverride)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
}).annotate({ identifier: "RecordingMode" });

export type RecordingScope = "INTERNAL" | "PAID";

export const RecordingScope = Schema.Literals(["INTERNAL", "PAID"]).annotate({
  identifier: "RecordingScope",
});

export type ScopeConfiguration = {
  readonly scopeType: string;
  readonly scopeValues?: globalThis.ReadonlyArray<string>;
  readonly allRegions: boolean;
  readonly includedRegions?: globalThis.ReadonlyArray<string>;
};

export const ScopeConfiguration = Schema.Struct({
  scopeType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  scopeValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  allRegions: Schema.Boolean.annotate({ default: false }),
  includedRegions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
}).annotate({ identifier: "ScopeConfiguration" });

export type ConfigurationRecorder = {
  readonly arn?: string;
  readonly name?: string;
  readonly roleARN?: string;
  readonly recordingGroup?: RecordingGroup;
  readonly recordingMode?: RecordingMode;
  readonly recordingScope?: RecordingScope;
  readonly servicePrincipal?: string;
  readonly connectorArn?: string;
  readonly scopeConfiguration?: ScopeConfiguration;
};

export const ConfigurationRecorder = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  roleARN: Schema.optionalKey(Schema.String),
  recordingGroup: Schema.optionalKey(RecordingGroup),
  recordingMode: Schema.optionalKey(RecordingMode),
  recordingScope: Schema.optionalKey(RecordingScope),
  servicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  connectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
  scopeConfiguration: Schema.optionalKey(ScopeConfiguration),
}).annotate({ identifier: "ConfigurationRecorder" });

export type AggregateResourceIdentifier = {
  readonly SourceAccountId: string;
  readonly SourceRegion: string;
  readonly ResourceId: string;
  readonly ResourceType: ResourceType;
  readonly ResourceName?: string;
};

export const AggregateResourceIdentifier = Schema.Struct({
  SourceAccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  SourceRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
  ResourceType: ResourceType,
  ResourceName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AggregateResourceIdentifier" });

export type ConfigurationItemStatus =
  | "OK"
  | "ResourceDiscovered"
  | "ResourceNotRecorded"
  | "ResourceDeleted"
  | "ResourceDeletedNotRecorded";

export const ConfigurationItemStatus = Schema.Literals([
  "OK",
  "ResourceDiscovered",
  "ResourceNotRecorded",
  "ResourceDeleted",
  "ResourceDeletedNotRecorded",
]).annotate({ identifier: "ConfigurationItemStatus" });

export type SupplementaryConfiguration = { readonly [x: string]: string };

export const SupplementaryConfiguration = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "SupplementaryConfiguration",
  }),
);

export type BaseConfigurationItem = {
  readonly version?: string;
  readonly accountId?: string;
  readonly configurationItemCaptureTime?: number;
  readonly configurationItemStatus?: ConfigurationItemStatus;
  readonly configurationStateId?: string;
  readonly arn?: string;
  readonly resourceType?: ResourceType;
  readonly resourceId?: string;
  readonly resourceName?: string;
  readonly awsRegion?: string;
  readonly availabilityZone?: string;
  readonly resourceCreationTime?: number;
  readonly configuration?: string;
  readonly supplementaryConfiguration?: SupplementaryConfiguration;
  readonly recordingFrequency?: RecordingFrequency;
  readonly configurationItemDeliveryTime?: number;
};

export const BaseConfigurationItem = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  accountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  configurationItemCaptureTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  configurationItemStatus: Schema.optionalKey(ConfigurationItemStatus),
  configurationStateId: Schema.optionalKey(Schema.String),
  arn: Schema.optionalKey(Schema.String),
  resourceType: Schema.optionalKey(ResourceType),
  resourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  resourceName: Schema.optionalKey(Schema.String),
  awsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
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
}).annotate({ identifier: "BaseConfigurationItem" });

export type ResourceKey = {
  readonly resourceType: ResourceType;
  readonly resourceId: string;
};

export const ResourceKey = Schema.Struct({
  resourceType: ResourceType,
  resourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
}).annotate({ identifier: "ResourceKey" });

export type RemediationExceptionResourceKey = {
  readonly ResourceType?: string;
  readonly ResourceId?: string;
};

export const RemediationExceptionResourceKey = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "RemediationExceptionResourceKey" });

export type FailedDeleteRemediationExceptionsBatch = {
  readonly FailureMessage?: string;
  readonly FailedItems?: globalThis.ReadonlyArray<RemediationExceptionResourceKey>;
};

export const FailedDeleteRemediationExceptionsBatch = Schema.Struct({
  FailureMessage: Schema.optionalKey(Schema.String),
  FailedItems: Schema.optionalKey(
    Schema.Array(RemediationExceptionResourceKey)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "FailedDeleteRemediationExceptionsBatch" });

export type ComplianceType =
  | "COMPLIANT"
  | "NON_COMPLIANT"
  | "NOT_APPLICABLE"
  | "INSUFFICIENT_DATA";

export const ComplianceType = Schema.Literals([
  "COMPLIANT",
  "NON_COMPLIANT",
  "NOT_APPLICABLE",
  "INSUFFICIENT_DATA",
]).annotate({ identifier: "ComplianceType" });

export type ConfigRuleComplianceFilters = {
  readonly ConfigRuleName?: string;
  readonly ComplianceType?: ComplianceType;
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const ConfigRuleComplianceFilters = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ComplianceType: Schema.optionalKey(ComplianceType),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ConfigRuleComplianceFilters" });

export type ComplianceContributorCount = {
  readonly CappedCount?: number;
  readonly CapExceeded?: boolean;
};

export const ComplianceContributorCount = Schema.Struct({
  CappedCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CapExceeded: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "ComplianceContributorCount" });

export type Compliance = {
  readonly ComplianceType?: ComplianceType;
  readonly ComplianceContributorCount?: ComplianceContributorCount;
};

export const Compliance = Schema.Struct({
  ComplianceType: Schema.optionalKey(ComplianceType),
  ComplianceContributorCount: Schema.optionalKey(ComplianceContributorCount),
}).annotate({ identifier: "Compliance" });

export type AggregateComplianceByConfigRule = {
  readonly ConfigRuleName?: string;
  readonly Compliance?: Compliance;
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const AggregateComplianceByConfigRule = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  Compliance: Schema.optionalKey(Compliance),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AggregateComplianceByConfigRule" });

export type ConformancePackComplianceType =
  | "COMPLIANT"
  | "NON_COMPLIANT"
  | "INSUFFICIENT_DATA";

export const ConformancePackComplianceType = Schema.Literals([
  "COMPLIANT",
  "NON_COMPLIANT",
  "INSUFFICIENT_DATA",
]).annotate({ identifier: "ConformancePackComplianceType" });

export type AggregateConformancePackComplianceFilters = {
  readonly ConformancePackName?: string;
  readonly ComplianceType?: ConformancePackComplianceType;
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const AggregateConformancePackComplianceFilters = Schema.Struct({
  ConformancePackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AggregateConformancePackComplianceFilters" });

export type AggregateConformancePackCompliance = {
  readonly ComplianceType?: ConformancePackComplianceType;
  readonly CompliantRuleCount?: number;
  readonly NonCompliantRuleCount?: number;
  readonly TotalRuleCount?: number;
};

export const AggregateConformancePackCompliance = Schema.Struct({
  ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
  CompliantRuleCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  NonCompliantRuleCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TotalRuleCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "AggregateConformancePackCompliance" });

export type AggregateComplianceByConformancePack = {
  readonly ConformancePackName?: string;
  readonly Compliance?: AggregateConformancePackCompliance;
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const AggregateComplianceByConformancePack = Schema.Struct({
  ConformancePackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  Compliance: Schema.optionalKey(AggregateConformancePackCompliance),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AggregateComplianceByConformancePack" });

export type AggregationAuthorization = {
  readonly AggregationAuthorizationArn?: string;
  readonly AuthorizedAccountId?: string;
  readonly AuthorizedAwsRegion?: string;
  readonly CreationTime?: number;
};

export const AggregationAuthorization = Schema.Struct({
  AggregationAuthorizationArn: Schema.optionalKey(Schema.String),
  AuthorizedAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AuthorizedAwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "AggregationAuthorization" });

export type ComplianceByConfigRule = {
  readonly ConfigRuleName?: string;
  readonly Compliance?: Compliance;
};

export const ComplianceByConfigRule = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Compliance: Schema.optionalKey(Compliance),
}).annotate({ identifier: "ComplianceByConfigRule" });

export type ComplianceByResource = {
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly Compliance?: Compliance;
};

export const ComplianceByResource = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  Compliance: Schema.optionalKey(Compliance),
}).annotate({ identifier: "ComplianceByResource" });

export type ConfigRuleEvaluationStatus = {
  readonly ConfigRuleName?: string;
  readonly ConfigRuleArn?: string;
  readonly ConfigRuleId?: string;
  readonly LastSuccessfulInvocationTime?: number;
  readonly LastFailedInvocationTime?: number;
  readonly LastSuccessfulEvaluationTime?: number;
  readonly LastFailedEvaluationTime?: number;
  readonly FirstActivatedTime?: number;
  readonly LastDeactivatedTime?: number;
  readonly LastErrorCode?: string;
  readonly LastErrorMessage?: string;
  readonly FirstEvaluationStarted?: boolean;
  readonly LastDebugLogDeliveryStatus?: string;
  readonly LastDebugLogDeliveryStatusReason?: string;
  readonly LastDebugLogDeliveryTime?: number;
};

export const ConfigRuleEvaluationStatus = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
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
}).annotate({ identifier: "ConfigRuleEvaluationStatus" });

export type EvaluationMode = "DETECTIVE" | "PROACTIVE";

export const EvaluationMode = Schema.Literals([
  "DETECTIVE",
  "PROACTIVE",
]).annotate({ identifier: "EvaluationMode" });

export type RuleEvaluationVisibility = "EXTERNAL" | "INTERNAL";

export const RuleEvaluationVisibility = Schema.Literals([
  "EXTERNAL",
  "INTERNAL",
]).annotate({ identifier: "RuleEvaluationVisibility" });

export type DescribeConfigRulesFilters = {
  readonly EvaluationMode?: EvaluationMode;
  readonly RuleEvaluationVisibility?: RuleEvaluationVisibility;
};

export const DescribeConfigRulesFilters = Schema.Struct({
  EvaluationMode: Schema.optionalKey(EvaluationMode),
  RuleEvaluationVisibility: Schema.optionalKey(RuleEvaluationVisibility),
}).annotate({ identifier: "DescribeConfigRulesFilters" });

export type Scope = {
  readonly ComplianceResourceTypes?: globalThis.ReadonlyArray<string>;
  readonly TagKey?: string;
  readonly TagValue?: string;
  readonly ComplianceResourceId?: string;
  readonly ServicePrincipals?: globalThis.ReadonlyArray<string>;
};

export const Scope = Schema.Struct({
  ComplianceResourceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  TagKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  TagValue: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ComplianceResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  ServicePrincipals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "Scope" });

export type Owner = "CUSTOM_LAMBDA" | "AWS" | "CUSTOM_POLICY";

export const Owner = Schema.Literals([
  "CUSTOM_LAMBDA",
  "AWS",
  "CUSTOM_POLICY",
]).annotate({ identifier: "Owner" });

export type EventSource = "aws.config";

export const EventSource = Schema.Literal("aws.config").annotate({
  identifier: "EventSource",
});

export type MessageType =
  | "ConfigurationItemChangeNotification"
  | "ConfigurationSnapshotDeliveryCompleted"
  | "ScheduledNotification"
  | "OversizedConfigurationItemChangeNotification";

export const MessageType = Schema.Literals([
  "ConfigurationItemChangeNotification",
  "ConfigurationSnapshotDeliveryCompleted",
  "ScheduledNotification",
  "OversizedConfigurationItemChangeNotification",
]).annotate({ identifier: "MessageType" });

export type MaximumExecutionFrequency =
  | "One_Hour"
  | "Three_Hours"
  | "Six_Hours"
  | "Twelve_Hours"
  | "TwentyFour_Hours";

export const MaximumExecutionFrequency = Schema.Literals([
  "One_Hour",
  "Three_Hours",
  "Six_Hours",
  "Twelve_Hours",
  "TwentyFour_Hours",
]).annotate({ identifier: "MaximumExecutionFrequency" });

export type SourceDetail = {
  readonly EventSource?: EventSource;
  readonly MessageType?: MessageType;
  readonly MaximumExecutionFrequency?: MaximumExecutionFrequency;
};

export const SourceDetail = Schema.Struct({
  EventSource: Schema.optionalKey(EventSource),
  MessageType: Schema.optionalKey(MessageType),
  MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
}).annotate({ identifier: "SourceDetail" });

export type CustomPolicyDetails = {
  readonly PolicyRuntime: string;
  readonly PolicyText: string;
  readonly EnableDebugLogDelivery?: boolean;
};

export const CustomPolicyDetails = Schema.Struct({
  PolicyRuntime: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^guard-2\\.x\\.x$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^guard-2\\.x\\.x$",
      }),
    ),
  PolicyText: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  EnableDebugLogDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "CustomPolicyDetails" });

export type Source = {
  readonly Owner: Owner;
  readonly SourceIdentifier?: string;
  readonly SourceDetails?: globalThis.ReadonlyArray<SourceDetail>;
  readonly CustomPolicyDetails?: CustomPolicyDetails;
};

export const Source = Schema.Struct({
  Owner: Owner,
  SourceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  SourceDetails: Schema.optionalKey(
    Schema.Array(SourceDetail)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  CustomPolicyDetails: Schema.optionalKey(CustomPolicyDetails),
}).annotate({ identifier: "Source" });

export type ConfigRuleState =
  | "ACTIVE"
  | "DELETING"
  | "DELETING_RESULTS"
  | "EVALUATING";

export const ConfigRuleState = Schema.Literals([
  "ACTIVE",
  "DELETING",
  "DELETING_RESULTS",
  "EVALUATING",
]).annotate({ identifier: "ConfigRuleState" });

export type EvaluationModeConfiguration = { readonly Mode?: EvaluationMode };

export const EvaluationModeConfiguration = Schema.Struct({
  Mode: Schema.optionalKey(EvaluationMode),
}).annotate({ identifier: "EvaluationModeConfiguration" });

export type ConfigRule = {
  readonly ConfigRuleName?: string;
  readonly ConfigRuleArn?: string;
  readonly ConfigRuleId?: string;
  readonly Description?: string;
  readonly Scope?: Scope;
  readonly Source: Source;
  readonly InputParameters?: string;
  readonly MaximumExecutionFrequency?: MaximumExecutionFrequency;
  readonly ConfigRuleState?: ConfigRuleState;
  readonly CreatedBy?: string;
  readonly EvaluationModes?: globalThis.ReadonlyArray<EvaluationModeConfiguration>;
  readonly RuleEvaluationVisibility?: RuleEvaluationVisibility;
};

export const ConfigRule = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ConfigRuleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ConfigRuleId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Scope: Schema.optionalKey(Scope),
  Source: Source,
  InputParameters: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
  ConfigRuleState: Schema.optionalKey(ConfigRuleState),
  CreatedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  EvaluationModes: Schema.optionalKey(
    Schema.Array(EvaluationModeConfiguration),
  ),
  RuleEvaluationVisibility: Schema.optionalKey(RuleEvaluationVisibility),
}).annotate({ identifier: "ConfigRule" });

export type AggregatedSourceStatusType = "FAILED" | "SUCCEEDED" | "OUTDATED";

export const AggregatedSourceStatusType = Schema.Literals([
  "FAILED",
  "SUCCEEDED",
  "OUTDATED",
]).annotate({ identifier: "AggregatedSourceStatusType" });

export type AggregatedSourceType = "ACCOUNT" | "ORGANIZATION";

export const AggregatedSourceType = Schema.Literals([
  "ACCOUNT",
  "ORGANIZATION",
]).annotate({ identifier: "AggregatedSourceType" });

export type AggregatedSourceStatus = {
  readonly SourceId?: string;
  readonly SourceType?: AggregatedSourceType;
  readonly AwsRegion?: string;
  readonly LastUpdateStatus?: AggregatedSourceStatusType;
  readonly LastUpdateTime?: number;
  readonly LastErrorCode?: string;
  readonly LastErrorMessage?: string;
};

export const AggregatedSourceStatus = Schema.Struct({
  SourceId: Schema.optionalKey(Schema.String),
  SourceType: Schema.optionalKey(AggregatedSourceType),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  LastUpdateStatus: Schema.optionalKey(AggregatedSourceStatusType),
  LastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastErrorCode: Schema.optionalKey(Schema.String),
  LastErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AggregatedSourceStatus" });

export type AccountAggregationSource = {
  readonly AccountIds: globalThis.ReadonlyArray<string>;
  readonly AllAwsRegions?: boolean;
  readonly AwsRegions?: globalThis.ReadonlyArray<string>;
};

export const AccountAggregationSource = Schema.Struct({
  AccountIds: Schema.Array(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ).check(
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
}).annotate({ identifier: "AccountAggregationSource" });

export type OrganizationAggregationSource = {
  readonly RoleArn: string;
  readonly AwsRegions?: globalThis.ReadonlyArray<string>;
  readonly AllAwsRegions?: boolean;
};

export const OrganizationAggregationSource = Schema.Struct({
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
}).annotate({ identifier: "OrganizationAggregationSource" });

export type AggregatorFilterType = "INCLUDE";

export const AggregatorFilterType = Schema.Literal("INCLUDE").annotate({
  identifier: "AggregatorFilterType",
});

export type AggregatorFilterResourceType = {
  readonly Type?: AggregatorFilterType;
  readonly Value?: globalThis.ReadonlyArray<string>;
};

export const AggregatorFilterResourceType = Schema.Struct({
  Type: Schema.optionalKey(AggregatorFilterType),
  Value: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}::[a-zA-Z0-9]{2,64}$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "AggregatorFilterResourceType" });

export type AggregatorFilterServicePrincipal = {
  readonly Type?: AggregatorFilterType;
  readonly Value?: globalThis.ReadonlyArray<string>;
};

export const AggregatorFilterServicePrincipal = Schema.Struct({
  Type: Schema.optionalKey(AggregatorFilterType),
  Value: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w+=,.@-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "AggregatorFilterServicePrincipal" });

export type AggregatorFilters = {
  readonly ResourceType?: AggregatorFilterResourceType;
  readonly ServicePrincipal?: AggregatorFilterServicePrincipal;
};

export const AggregatorFilters = Schema.Struct({
  ResourceType: Schema.optionalKey(AggregatorFilterResourceType),
  ServicePrincipal: Schema.optionalKey(AggregatorFilterServicePrincipal),
}).annotate({ identifier: "AggregatorFilters" });

export type ConfigurationAggregator = {
  readonly ConfigurationAggregatorName?: string;
  readonly ConfigurationAggregatorArn?: string;
  readonly AccountAggregationSources?: globalThis.ReadonlyArray<AccountAggregationSource>;
  readonly OrganizationAggregationSource?: OrganizationAggregationSource;
  readonly CreationTime?: number;
  readonly LastUpdatedTime?: number;
  readonly CreatedBy?: string;
  readonly AggregatorFilters?: AggregatorFilters;
};

export const ConfigurationAggregator = Schema.Struct({
  ConfigurationAggregatorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
  ),
  ConfigurationAggregatorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:config-aggregator\\/config-aggregator-[a-z\\d]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:config-aggregator\\/config-aggregator-[a-z\\d]+$",
      }),
    ),
  ),
  AccountAggregationSources: Schema.optionalKey(
    Schema.Array(AccountAggregationSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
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
  CreatedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  AggregatorFilters: Schema.optionalKey(AggregatorFilters),
}).annotate({ identifier: "ConfigurationAggregator" });

export type RecorderStatus =
  | "Pending"
  | "Success"
  | "Failure"
  | "NotApplicable";

export const RecorderStatus = Schema.Literals([
  "Pending",
  "Success",
  "Failure",
  "NotApplicable",
]).annotate({ identifier: "RecorderStatus" });

export type ConfigurationRecorderStatus = {
  readonly arn?: string;
  readonly name?: string;
  readonly lastStartTime?: number;
  readonly lastStopTime?: number;
  readonly recording?: boolean;
  readonly lastStatus?: RecorderStatus;
  readonly lastErrorCode?: string;
  readonly lastErrorMessage?: string;
  readonly lastStatusChangeTime?: number;
  readonly servicePrincipal?: string;
};

export const ConfigurationRecorderStatus = Schema.Struct({
  arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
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
  recording: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  lastStatus: Schema.optionalKey(RecorderStatus),
  lastErrorCode: Schema.optionalKey(Schema.String),
  lastErrorMessage: Schema.optionalKey(Schema.String),
  lastStatusChangeTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  servicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
}).annotate({ identifier: "ConfigurationRecorderStatus" });

export type ConformancePackComplianceFilters = {
  readonly ConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly ComplianceType?: ConformancePackComplianceType;
};

export const ConformancePackComplianceFilters = Schema.Struct({
  ConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
}).annotate({ identifier: "ConformancePackComplianceFilters" });

export type ConformancePackRuleCompliance = {
  readonly ConfigRuleName?: string;
  readonly ComplianceType?: ConformancePackComplianceType;
  readonly Controls?: globalThis.ReadonlyArray<string>;
};

export const ConformancePackRuleCompliance = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
  Controls: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
}).annotate({ identifier: "ConformancePackRuleCompliance" });

export type ConformancePackState =
  | "CREATE_IN_PROGRESS"
  | "CREATE_COMPLETE"
  | "CREATE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "DELETE_FAILED";

export const ConformancePackState = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "CREATE_FAILED",
  "DELETE_IN_PROGRESS",
  "DELETE_FAILED",
]).annotate({ identifier: "ConformancePackState" });

export type ConformancePackStatusDetail = {
  readonly ConformancePackName: string;
  readonly ConformancePackId: string;
  readonly ConformancePackArn: string;
  readonly ConformancePackState: ConformancePackState;
  readonly StackArn: string;
  readonly ConformancePackStatusReason?: string;
  readonly LastUpdateRequestedTime: number;
  readonly LastUpdateCompletedTime?: number;
};

export const ConformancePackStatusDetail = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  ConformancePackId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  ConformancePackArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ConformancePackState: ConformancePackState,
  StackArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ConformancePackStatusReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
  LastUpdateRequestedTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  LastUpdateCompletedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ConformancePackStatusDetail" });

export type ConformancePackInputParameter = {
  readonly ParameterName: string;
  readonly ParameterValue: string;
};

export const ConformancePackInputParameter = Schema.Struct({
  ParameterName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  ParameterValue: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
}).annotate({ identifier: "ConformancePackInputParameter" });

export type TemplateSSMDocumentDetails = {
  readonly DocumentName: string;
  readonly DocumentVersion?: string;
};

export const TemplateSSMDocumentDetails = Schema.Struct({
  DocumentName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
    ).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,200}$",
    }),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)$",
      }),
    ),
  ),
}).annotate({ identifier: "TemplateSSMDocumentDetails" });

export type ConformancePackDetail = {
  readonly ConformancePackName: string;
  readonly ConformancePackArn: string;
  readonly ConformancePackId: string;
  readonly DeliveryS3Bucket?: string;
  readonly DeliveryS3KeyPrefix?: string;
  readonly ConformancePackInputParameters?: globalThis.ReadonlyArray<ConformancePackInputParameter>;
  readonly LastUpdateRequestedTime?: number;
  readonly CreatedBy?: string;
  readonly TemplateSSMDocumentDetails?: TemplateSSMDocumentDetails;
};

export const ConformancePackDetail = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  ConformancePackArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  ConformancePackId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  DeliveryS3Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  DeliveryS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ConformancePackInputParameters: Schema.optionalKey(
    Schema.Array(ConformancePackInputParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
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
  CreatedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  TemplateSSMDocumentDetails: Schema.optionalKey(TemplateSSMDocumentDetails),
}).annotate({ identifier: "ConformancePackDetail" });

export type DeliveryStatus = "Success" | "Failure" | "Not_Applicable";

export const DeliveryStatus = Schema.Literals([
  "Success",
  "Failure",
  "Not_Applicable",
]).annotate({ identifier: "DeliveryStatus" });

export type ConfigExportDeliveryInfo = {
  readonly lastStatus?: DeliveryStatus;
  readonly lastErrorCode?: string;
  readonly lastErrorMessage?: string;
  readonly lastAttemptTime?: number;
  readonly lastSuccessfulTime?: number;
  readonly nextDeliveryTime?: number;
};

export const ConfigExportDeliveryInfo = Schema.Struct({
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
}).annotate({ identifier: "ConfigExportDeliveryInfo" });

export type ConfigStreamDeliveryInfo = {
  readonly lastStatus?: DeliveryStatus;
  readonly lastErrorCode?: string;
  readonly lastErrorMessage?: string;
  readonly lastStatusChangeTime?: number;
};

export const ConfigStreamDeliveryInfo = Schema.Struct({
  lastStatus: Schema.optionalKey(DeliveryStatus),
  lastErrorCode: Schema.optionalKey(Schema.String),
  lastErrorMessage: Schema.optionalKey(Schema.String),
  lastStatusChangeTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ConfigStreamDeliveryInfo" });

export type DeliveryChannelStatus = {
  readonly name?: string;
  readonly configSnapshotDeliveryInfo?: ConfigExportDeliveryInfo;
  readonly configHistoryDeliveryInfo?: ConfigExportDeliveryInfo;
  readonly configStreamDeliveryInfo?: ConfigStreamDeliveryInfo;
};

export const DeliveryChannelStatus = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  configSnapshotDeliveryInfo: Schema.optionalKey(ConfigExportDeliveryInfo),
  configHistoryDeliveryInfo: Schema.optionalKey(ConfigExportDeliveryInfo),
  configStreamDeliveryInfo: Schema.optionalKey(ConfigStreamDeliveryInfo),
}).annotate({ identifier: "DeliveryChannelStatus" });

export type ConfigSnapshotDeliveryProperties = {
  readonly deliveryFrequency?: MaximumExecutionFrequency;
};

export const ConfigSnapshotDeliveryProperties = Schema.Struct({
  deliveryFrequency: Schema.optionalKey(MaximumExecutionFrequency),
}).annotate({ identifier: "ConfigSnapshotDeliveryProperties" });

export type DeliveryChannel = {
  readonly name?: string;
  readonly s3BucketName?: string;
  readonly s3KeyPrefix?: string;
  readonly s3KmsKeyArn?: string;
  readonly snsTopicARN?: string;
  readonly configSnapshotDeliveryProperties?: ConfigSnapshotDeliveryProperties;
};

export const DeliveryChannel = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  s3BucketName: Schema.optionalKey(Schema.String),
  s3KeyPrefix: Schema.optionalKey(Schema.String),
  s3KmsKeyArn: Schema.optionalKey(Schema.String),
  snsTopicARN: Schema.optionalKey(Schema.String),
  configSnapshotDeliveryProperties: Schema.optionalKey(
    ConfigSnapshotDeliveryProperties,
  ),
}).annotate({ identifier: "DeliveryChannel" });

export type OrganizationRuleStatus =
  | "CREATE_SUCCESSFUL"
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "DELETE_SUCCESSFUL"
  | "DELETE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "UPDATE_SUCCESSFUL"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED";

export const OrganizationRuleStatus = Schema.Literals([
  "CREATE_SUCCESSFUL",
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "DELETE_SUCCESSFUL",
  "DELETE_FAILED",
  "DELETE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
]).annotate({ identifier: "OrganizationRuleStatus" });

export type OrganizationConfigRuleStatus = {
  readonly OrganizationConfigRuleName: string;
  readonly OrganizationRuleStatus: OrganizationRuleStatus;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly LastUpdateTime?: number;
};

export const OrganizationConfigRuleStatus = Schema.Struct({
  OrganizationConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[A-Za-z0-9-_]+$" },
      ),
    ),
  OrganizationRuleStatus: OrganizationRuleStatus,
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  LastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OrganizationConfigRuleStatus" });

export type OrganizationManagedRuleMetadata = {
  readonly Description?: string;
  readonly RuleIdentifier: string;
  readonly InputParameters?: string;
  readonly MaximumExecutionFrequency?: MaximumExecutionFrequency;
  readonly ResourceTypesScope?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdScope?: string;
  readonly TagKeyScope?: string;
  readonly TagValueScope?: string;
};

export const OrganizationManagedRuleMetadata = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  RuleIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  InputParameters: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
  ResourceTypesScope: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ResourceIdScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  TagKeyScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  TagValueScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "OrganizationManagedRuleMetadata" });

export type OrganizationConfigRuleTriggerType =
  | "ConfigurationItemChangeNotification"
  | "OversizedConfigurationItemChangeNotification"
  | "ScheduledNotification";

export const OrganizationConfigRuleTriggerType = Schema.Literals([
  "ConfigurationItemChangeNotification",
  "OversizedConfigurationItemChangeNotification",
  "ScheduledNotification",
]).annotate({ identifier: "OrganizationConfigRuleTriggerType" });

export type OrganizationCustomRuleMetadata = {
  readonly Description?: string;
  readonly LambdaFunctionArn: string;
  readonly OrganizationConfigRuleTriggerTypes: globalThis.ReadonlyArray<OrganizationConfigRuleTriggerType>;
  readonly InputParameters?: string;
  readonly MaximumExecutionFrequency?: MaximumExecutionFrequency;
  readonly ResourceTypesScope?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdScope?: string;
  readonly TagKeyScope?: string;
  readonly TagValueScope?: string;
};

export const OrganizationCustomRuleMetadata = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  LambdaFunctionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  OrganizationConfigRuleTriggerTypes: Schema.Array(
    OrganizationConfigRuleTriggerType,
  ),
  InputParameters: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
  ResourceTypesScope: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ResourceIdScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  TagKeyScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  TagValueScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "OrganizationCustomRuleMetadata" });

export type OrganizationConfigRuleTriggerTypeNoSN =
  | "ConfigurationItemChangeNotification"
  | "OversizedConfigurationItemChangeNotification";

export const OrganizationConfigRuleTriggerTypeNoSN = Schema.Literals([
  "ConfigurationItemChangeNotification",
  "OversizedConfigurationItemChangeNotification",
]).annotate({ identifier: "OrganizationConfigRuleTriggerTypeNoSN" });

export type OrganizationCustomPolicyRuleMetadataNoPolicy = {
  readonly Description?: string;
  readonly OrganizationConfigRuleTriggerTypes?: globalThis.ReadonlyArray<OrganizationConfigRuleTriggerTypeNoSN>;
  readonly InputParameters?: string;
  readonly MaximumExecutionFrequency?: MaximumExecutionFrequency;
  readonly ResourceTypesScope?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdScope?: string;
  readonly TagKeyScope?: string;
  readonly TagValueScope?: string;
  readonly PolicyRuntime?: string;
  readonly DebugLogDeliveryAccounts?: globalThis.ReadonlyArray<string>;
};

export const OrganizationCustomPolicyRuleMetadataNoPolicy = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OrganizationConfigRuleTriggerTypes: Schema.optionalKey(
    Schema.Array(OrganizationConfigRuleTriggerTypeNoSN),
  ),
  InputParameters: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
  ResourceTypesScope: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ResourceIdScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  TagKeyScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  TagValueScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  PolicyRuntime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^guard-2\\.x\\.x$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^guard-2\\.x\\.x$",
        }),
      ),
  ),
  DebugLogDeliveryAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
}).annotate({ identifier: "OrganizationCustomPolicyRuleMetadataNoPolicy" });

export type OrganizationConfigRule = {
  readonly OrganizationConfigRuleName: string;
  readonly OrganizationConfigRuleArn: string;
  readonly OrganizationManagedRuleMetadata?: OrganizationManagedRuleMetadata;
  readonly OrganizationCustomRuleMetadata?: OrganizationCustomRuleMetadata;
  readonly ExcludedAccounts?: globalThis.ReadonlyArray<string>;
  readonly LastUpdateTime?: number;
  readonly OrganizationCustomPolicyRuleMetadata?: OrganizationCustomPolicyRuleMetadataNoPolicy;
};

export const OrganizationConfigRule = Schema.Struct({
  OrganizationConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[A-Za-z0-9-_]+$" },
      ),
    ),
  OrganizationConfigRuleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  OrganizationManagedRuleMetadata: Schema.optionalKey(
    OrganizationManagedRuleMetadata,
  ),
  OrganizationCustomRuleMetadata: Schema.optionalKey(
    OrganizationCustomRuleMetadata,
  ),
  ExcludedAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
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
}).annotate({ identifier: "OrganizationConfigRule" });

export type OrganizationResourceStatus =
  | "CREATE_SUCCESSFUL"
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "DELETE_SUCCESSFUL"
  | "DELETE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "UPDATE_SUCCESSFUL"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED";

export const OrganizationResourceStatus = Schema.Literals([
  "CREATE_SUCCESSFUL",
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "DELETE_SUCCESSFUL",
  "DELETE_FAILED",
  "DELETE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
]).annotate({ identifier: "OrganizationResourceStatus" });

export type OrganizationConformancePackStatus = {
  readonly OrganizationConformancePackName: string;
  readonly Status: OrganizationResourceStatus;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly LastUpdateTime?: number;
};

export const OrganizationConformancePackStatus = Schema.Struct({
  OrganizationConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  Status: OrganizationResourceStatus,
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  LastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OrganizationConformancePackStatus" });

export type OrganizationConformancePack = {
  readonly OrganizationConformancePackName: string;
  readonly OrganizationConformancePackArn: string;
  readonly DeliveryS3Bucket?: string;
  readonly DeliveryS3KeyPrefix?: string;
  readonly ConformancePackInputParameters?: globalThis.ReadonlyArray<ConformancePackInputParameter>;
  readonly ExcludedAccounts?: globalThis.ReadonlyArray<string>;
  readonly LastUpdateTime: number;
};

export const OrganizationConformancePack = Schema.Struct({
  OrganizationConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  OrganizationConformancePackArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  DeliveryS3Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  DeliveryS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ConformancePackInputParameters: Schema.optionalKey(
    Schema.Array(ConformancePackInputParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
  ),
  ExcludedAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  LastUpdateTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "OrganizationConformancePack" });

export type PendingAggregationRequest = {
  readonly RequesterAccountId?: string;
  readonly RequesterAwsRegion?: string;
};

export const PendingAggregationRequest = Schema.Struct({
  RequesterAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  RequesterAwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PendingAggregationRequest" });

export type RemediationTargetType = "SSM_DOCUMENT";

export const RemediationTargetType = Schema.Literal("SSM_DOCUMENT").annotate({
  identifier: "RemediationTargetType",
});

export type ResourceValueType = "RESOURCE_ID";

export const ResourceValueType = Schema.Literal("RESOURCE_ID").annotate({
  identifier: "ResourceValueType",
});

export type ResourceValue = { readonly Value: ResourceValueType };

export const ResourceValue = Schema.Struct({
  Value: ResourceValueType,
}).annotate({ identifier: "ResourceValue" });

export type StaticValue = { readonly Values: globalThis.ReadonlyArray<string> };

export const StaticValue = Schema.Struct({
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
}).annotate({ identifier: "StaticValue" });

export type RemediationParameterValue = {
  readonly ResourceValue?: ResourceValue;
  readonly StaticValue?: StaticValue;
};

export const RemediationParameterValue = Schema.Struct({
  ResourceValue: Schema.optionalKey(ResourceValue),
  StaticValue: Schema.optionalKey(StaticValue),
}).annotate({ identifier: "RemediationParameterValue" });

export type RemediationParameters = {
  readonly [x: string]: RemediationParameterValue;
};

export const RemediationParameters = Schema.Record(
  Schema.String,
  RemediationParameterValue,
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "RemediationParameters",
    }),
  );

export type SsmControls = {
  readonly ConcurrentExecutionRatePercentage?: number;
  readonly ErrorPercentage?: number;
};

export const SsmControls = Schema.Struct({
  ConcurrentExecutionRatePercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  ErrorPercentage: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
}).annotate({ identifier: "SsmControls" });

export type ExecutionControls = { readonly SsmControls?: SsmControls };

export const ExecutionControls = Schema.Struct({
  SsmControls: Schema.optionalKey(SsmControls),
}).annotate({ identifier: "ExecutionControls" });

export type RemediationConfiguration = {
  readonly ConfigRuleName: string;
  readonly TargetType: RemediationTargetType;
  readonly TargetId: string;
  readonly TargetVersion?: string;
  readonly Parameters?: RemediationParameters;
  readonly ResourceType?: string;
  readonly Automatic?: boolean;
  readonly ExecutionControls?: ExecutionControls;
  readonly MaximumAutomaticAttempts?: number;
  readonly RetryAttemptSeconds?: number;
  readonly Arn?: string;
  readonly CreatedByService?: string;
};

export const RemediationConfiguration = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  TargetType: RemediationTargetType,
  TargetId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  TargetVersion: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(RemediationParameters),
  ResourceType: Schema.optionalKey(Schema.String),
  Automatic: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  ExecutionControls: Schema.optionalKey(ExecutionControls),
  MaximumAutomaticAttempts: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(25).annotate({
          expected: "a value less than or equal to 25",
        }),
      ),
  ),
  RetryAttemptSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(2678000).annotate({
          expected: "a value less than or equal to 2678000",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  CreatedByService: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "RemediationConfiguration" });

export type RemediationException = {
  readonly ConfigRuleName: string;
  readonly ResourceType: string;
  readonly ResourceId: string;
  readonly Message?: string;
  readonly ExpirationTime?: number;
};

export const RemediationException = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ExpirationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "RemediationException" });

export type RemediationExecutionState =
  | "QUEUED"
  | "IN_PROGRESS"
  | "SUCCEEDED"
  | "FAILED"
  | "UNKNOWN";

export const RemediationExecutionState = Schema.Literals([
  "QUEUED",
  "IN_PROGRESS",
  "SUCCEEDED",
  "FAILED",
  "UNKNOWN",
]).annotate({ identifier: "RemediationExecutionState" });

export type RemediationExecutionStepState =
  | "SUCCEEDED"
  | "PENDING"
  | "FAILED"
  | "IN_PROGRESS"
  | "EXITED"
  | "UNKNOWN";

export const RemediationExecutionStepState = Schema.Literals([
  "SUCCEEDED",
  "PENDING",
  "FAILED",
  "IN_PROGRESS",
  "EXITED",
  "UNKNOWN",
]).annotate({ identifier: "RemediationExecutionStepState" });

export type RemediationExecutionStep = {
  readonly Name?: string;
  readonly State?: RemediationExecutionStepState;
  readonly ErrorMessage?: string;
  readonly StartTime?: number;
  readonly StopTime?: number;
};

export const RemediationExecutionStep = Schema.Struct({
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
}).annotate({ identifier: "RemediationExecutionStep" });

export type RemediationExecutionStatus = {
  readonly ResourceKey?: ResourceKey;
  readonly State?: RemediationExecutionState;
  readonly StepDetails?: globalThis.ReadonlyArray<RemediationExecutionStep>;
  readonly InvocationTime?: number;
  readonly LastUpdatedTime?: number;
};

export const RemediationExecutionStatus = Schema.Struct({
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
}).annotate({ identifier: "RemediationExecutionStatus" });

export type RetentionConfiguration = {
  readonly Name: string;
  readonly RetentionPeriodInDays: number;
};

export const RetentionConfiguration = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  RetentionPeriodInDays: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2557).annotate({
        expected: "a value less than or equal to 2557",
      }),
    ),
}).annotate({ identifier: "RetentionConfiguration" });

export type EvaluationResultQualifier = {
  readonly ConfigRuleName?: string;
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly EvaluationMode?: EvaluationMode;
};

export const EvaluationResultQualifier = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  EvaluationMode: Schema.optionalKey(EvaluationMode),
}).annotate({ identifier: "EvaluationResultQualifier" });

export type EvaluationResultIdentifier = {
  readonly EvaluationResultQualifier?: EvaluationResultQualifier;
  readonly OrderingTimestamp?: number;
  readonly ResourceEvaluationId?: string;
};

export const EvaluationResultIdentifier = Schema.Struct({
  EvaluationResultQualifier: Schema.optionalKey(EvaluationResultQualifier),
  OrderingTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ResourceEvaluationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EvaluationResultIdentifier" });

export type AggregateEvaluationResult = {
  readonly EvaluationResultIdentifier?: EvaluationResultIdentifier;
  readonly ComplianceType?: ComplianceType;
  readonly ResultRecordedTime?: number;
  readonly ConfigRuleInvokedTime?: number;
  readonly Annotation?: string;
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const AggregateEvaluationResult = Schema.Struct({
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
  Annotation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AggregateEvaluationResult" });

export type ConfigRuleComplianceSummaryFilters = {
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const ConfigRuleComplianceSummaryFilters = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ConfigRuleComplianceSummaryFilters" });

export type ConfigRuleComplianceSummaryGroupKey = "ACCOUNT_ID" | "AWS_REGION";

export const ConfigRuleComplianceSummaryGroupKey = Schema.Literals([
  "ACCOUNT_ID",
  "AWS_REGION",
]).annotate({ identifier: "ConfigRuleComplianceSummaryGroupKey" });

export type ComplianceSummary = {
  readonly CompliantResourceCount?: ComplianceContributorCount;
  readonly NonCompliantResourceCount?: ComplianceContributorCount;
  readonly ComplianceSummaryTimestamp?: number;
};

export const ComplianceSummary = Schema.Struct({
  CompliantResourceCount: Schema.optionalKey(ComplianceContributorCount),
  NonCompliantResourceCount: Schema.optionalKey(ComplianceContributorCount),
  ComplianceSummaryTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ComplianceSummary" });

export type AggregateComplianceCount = {
  readonly GroupName?: string;
  readonly ComplianceSummary?: ComplianceSummary;
};

export const AggregateComplianceCount = Schema.Struct({
  GroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ComplianceSummary: Schema.optionalKey(ComplianceSummary),
}).annotate({ identifier: "AggregateComplianceCount" });

export type AggregateConformancePackComplianceSummaryFilters = {
  readonly AccountId?: string;
  readonly AwsRegion?: string;
};

export const AggregateConformancePackComplianceSummaryFilters = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  AwsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AggregateConformancePackComplianceSummaryFilters" });

export type AggregateConformancePackComplianceSummaryGroupKey =
  | "ACCOUNT_ID"
  | "AWS_REGION";

export const AggregateConformancePackComplianceSummaryGroupKey =
  Schema.Literals(["ACCOUNT_ID", "AWS_REGION"]).annotate({
    identifier: "AggregateConformancePackComplianceSummaryGroupKey",
  });

export type AggregateConformancePackComplianceCount = {
  readonly CompliantConformancePackCount?: number;
  readonly NonCompliantConformancePackCount?: number;
};

export const AggregateConformancePackComplianceCount = Schema.Struct({
  CompliantConformancePackCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  NonCompliantConformancePackCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "AggregateConformancePackComplianceCount" });

export type AggregateConformancePackComplianceSummary = {
  readonly ComplianceSummary?: AggregateConformancePackComplianceCount;
  readonly GroupName?: string;
};

export const AggregateConformancePackComplianceSummary = Schema.Struct({
  ComplianceSummary: Schema.optionalKey(
    AggregateConformancePackComplianceCount,
  ),
  GroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "AggregateConformancePackComplianceSummary" });

export type ResourceCountFilters = {
  readonly ResourceType?: ResourceType;
  readonly AccountId?: string;
  readonly Region?: string;
};

export const ResourceCountFilters = Schema.Struct({
  ResourceType: Schema.optionalKey(ResourceType),
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResourceCountFilters" });

export type ResourceCountGroupKey =
  | "RESOURCE_TYPE"
  | "ACCOUNT_ID"
  | "AWS_REGION";

export const ResourceCountGroupKey = Schema.Literals([
  "RESOURCE_TYPE",
  "ACCOUNT_ID",
  "AWS_REGION",
]).annotate({ identifier: "ResourceCountGroupKey" });

export type GroupedResourceCount = {
  readonly GroupName: string;
  readonly ResourceCount: number;
};

export const GroupedResourceCount = Schema.Struct({
  GroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ResourceCount: Schema.Number.annotate({ default: 0, format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
}).annotate({ identifier: "GroupedResourceCount" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

export type Relationship = {
  readonly resourceType?: ResourceType;
  readonly resourceId?: string;
  readonly resourceName?: string;
  readonly relationshipName?: string;
};

export const Relationship = Schema.Struct({
  resourceType: Schema.optionalKey(ResourceType),
  resourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  resourceName: Schema.optionalKey(Schema.String),
  relationshipName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Relationship" });

export type ConfigurationItem = {
  readonly version?: string;
  readonly accountId?: string;
  readonly configurationItemCaptureTime?: number;
  readonly configurationItemStatus?: ConfigurationItemStatus;
  readonly configurationStateId?: string;
  readonly configurationItemMD5Hash?: string;
  readonly arn?: string;
  readonly resourceType?: ResourceType;
  readonly resourceId?: string;
  readonly resourceName?: string;
  readonly awsRegion?: string;
  readonly availabilityZone?: string;
  readonly resourceCreationTime?: number;
  readonly tags?: Tags;
  readonly relatedEvents?: globalThis.ReadonlyArray<string>;
  readonly relationships?: globalThis.ReadonlyArray<Relationship>;
  readonly configuration?: string;
  readonly supplementaryConfiguration?: SupplementaryConfiguration;
  readonly recordingFrequency?: RecordingFrequency;
  readonly configurationItemDeliveryTime?: number;
};

export const ConfigurationItem = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  accountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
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
  resourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  resourceName: Schema.optionalKey(Schema.String),
  awsRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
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
}).annotate({ identifier: "ConfigurationItem" });

export type EvaluationResult = {
  readonly EvaluationResultIdentifier?: EvaluationResultIdentifier;
  readonly ComplianceType?: ComplianceType;
  readonly ResultRecordedTime?: number;
  readonly ConfigRuleInvokedTime?: number;
  readonly Annotation?: string;
  readonly ResultToken?: string;
};

export const EvaluationResult = Schema.Struct({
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
  Annotation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResultToken: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EvaluationResult" });

export type ComplianceSummaryByResourceType = {
  readonly ResourceType?: string;
  readonly ComplianceSummary?: ComplianceSummary;
};

export const ComplianceSummaryByResourceType = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ComplianceSummary: Schema.optionalKey(ComplianceSummary),
}).annotate({ identifier: "ComplianceSummaryByResourceType" });

export type ConformancePackEvaluationFilters = {
  readonly ConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly ComplianceType?: ConformancePackComplianceType;
  readonly ResourceType?: string;
  readonly ResourceIds?: globalThis.ReadonlyArray<string>;
};

export const ConformancePackEvaluationFilters = Schema.Struct({
  ConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  ComplianceType: Schema.optionalKey(ConformancePackComplianceType),
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResourceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
}).annotate({ identifier: "ConformancePackEvaluationFilters" });

export type ConformancePackEvaluationResult = {
  readonly ComplianceType: ConformancePackComplianceType;
  readonly EvaluationResultIdentifier: EvaluationResultIdentifier;
  readonly ConfigRuleInvokedTime: number;
  readonly ResultRecordedTime: number;
  readonly Annotation?: string;
};

export const ConformancePackEvaluationResult = Schema.Struct({
  ComplianceType: ConformancePackComplianceType,
  EvaluationResultIdentifier: EvaluationResultIdentifier,
  ConfigRuleInvokedTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  ResultRecordedTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Annotation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ConformancePackEvaluationResult" });

export type ConformancePackComplianceSummary = {
  readonly ConformancePackName: string;
  readonly ConformancePackComplianceStatus: ConformancePackComplianceType;
};

export const ConformancePackComplianceSummary = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  ConformancePackComplianceStatus: ConformancePackComplianceType,
}).annotate({ identifier: "ConformancePackComplianceSummary" });

export type AzureConnectorConfiguration = {
  readonly tenantIdentifier: string;
  readonly clientIdentifier: string;
};

export const AzureConnectorConfiguration = Schema.Struct({
  tenantIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  clientIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "AzureConnectorConfiguration" });

export type ConnectorConfiguration = {
  readonly azure?: AzureConnectorConfiguration;
};

export const ConnectorConfiguration = Schema.Struct({
  azure: Schema.optionalKey(AzureConnectorConfiguration),
}).annotate({ identifier: "ConnectorConfiguration" });

export type Connector = {
  readonly name: string;
  readonly arn: string;
  readonly connectorConfiguration: ConnectorConfiguration;
  readonly createdTime: number;
};

export const Connector = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  connectorConfiguration: ConnectorConfiguration,
  createdTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "Connector" });

export type ResourceCount = {
  readonly resourceType?: ResourceType;
  readonly count?: number;
};

export const ResourceCount = Schema.Struct({
  resourceType: Schema.optionalKey(ResourceType),
  count: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "ResourceCount" });

export type MemberAccountRuleStatus =
  | "CREATE_SUCCESSFUL"
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "DELETE_SUCCESSFUL"
  | "DELETE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "UPDATE_SUCCESSFUL"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED";

export const MemberAccountRuleStatus = Schema.Literals([
  "CREATE_SUCCESSFUL",
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "DELETE_SUCCESSFUL",
  "DELETE_FAILED",
  "DELETE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
]).annotate({ identifier: "MemberAccountRuleStatus" });

export type StatusDetailFilters = {
  readonly AccountId?: string;
  readonly MemberAccountRuleStatus?: MemberAccountRuleStatus;
};

export const StatusDetailFilters = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  MemberAccountRuleStatus: Schema.optionalKey(MemberAccountRuleStatus),
}).annotate({ identifier: "StatusDetailFilters" });

export type MemberAccountStatus = {
  readonly AccountId: string;
  readonly ConfigRuleName: string;
  readonly MemberAccountRuleStatus: MemberAccountRuleStatus;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly LastUpdateTime?: number;
};

export const MemberAccountStatus = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  MemberAccountRuleStatus: MemberAccountRuleStatus,
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  LastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "MemberAccountStatus" });

export type OrganizationResourceDetailedStatus =
  | "CREATE_SUCCESSFUL"
  | "CREATE_IN_PROGRESS"
  | "CREATE_FAILED"
  | "DELETE_SUCCESSFUL"
  | "DELETE_FAILED"
  | "DELETE_IN_PROGRESS"
  | "UPDATE_SUCCESSFUL"
  | "UPDATE_IN_PROGRESS"
  | "UPDATE_FAILED";

export const OrganizationResourceDetailedStatus = Schema.Literals([
  "CREATE_SUCCESSFUL",
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "DELETE_SUCCESSFUL",
  "DELETE_FAILED",
  "DELETE_IN_PROGRESS",
  "UPDATE_SUCCESSFUL",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
]).annotate({ identifier: "OrganizationResourceDetailedStatus" });

export type OrganizationResourceDetailedStatusFilters = {
  readonly AccountId?: string;
  readonly Status?: OrganizationResourceDetailedStatus;
};

export const OrganizationResourceDetailedStatusFilters = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  Status: Schema.optionalKey(OrganizationResourceDetailedStatus),
}).annotate({ identifier: "OrganizationResourceDetailedStatusFilters" });

export type OrganizationConformancePackDetailedStatus = {
  readonly AccountId: string;
  readonly ConformancePackName: string;
  readonly Status: OrganizationResourceDetailedStatus;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
  readonly LastUpdateTime?: number;
};

export const OrganizationConformancePackDetailedStatus = Schema.Struct({
  AccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  Status: OrganizationResourceDetailedStatus,
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
  LastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "OrganizationConformancePackDetailedStatus" });

export type ChronologicalOrder = "Reverse" | "Forward";

export const ChronologicalOrder = Schema.Literals([
  "Reverse",
  "Forward",
]).annotate({ identifier: "ChronologicalOrder" });

export type ResourceEvaluationStatus = "IN_PROGRESS" | "FAILED" | "SUCCEEDED";

export const ResourceEvaluationStatus = Schema.Literals([
  "IN_PROGRESS",
  "FAILED",
  "SUCCEEDED",
]).annotate({ identifier: "ResourceEvaluationStatus" });

export type EvaluationStatus = {
  readonly Status: ResourceEvaluationStatus;
  readonly FailureReason?: string;
};

export const EvaluationStatus = Schema.Struct({
  Status: ResourceEvaluationStatus,
  FailureReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EvaluationStatus" });

export type EvaluationContext = {
  readonly EvaluationContextIdentifier?: string;
};

export const EvaluationContext = Schema.Struct({
  EvaluationContextIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EvaluationContext" });

export type ResourceConfigurationSchemaType = "CFN_RESOURCE_SCHEMA";

export const ResourceConfigurationSchemaType = Schema.Literal(
  "CFN_RESOURCE_SCHEMA",
).annotate({ identifier: "ResourceConfigurationSchemaType" });

export type ResourceDetails = {
  readonly ResourceId: string;
  readonly ResourceType: string;
  readonly ResourceConfiguration: string;
  readonly ResourceConfigurationSchemaType?: ResourceConfigurationSchemaType;
};

export const ResourceDetails = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ResourceConfiguration: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(51200).annotate({
      expected: "a string with at most 51200 code points",
    }),
  ),
  ResourceConfigurationSchemaType: Schema.optionalKey(
    ResourceConfigurationSchemaType,
  ),
}).annotate({ identifier: "ResourceDetails" });

export type StoredQuery = {
  readonly QueryId?: string;
  readonly QueryArn?: string;
  readonly QueryName: string;
  readonly Description?: string;
  readonly Expression?: string;
};

export const StoredQuery = Schema.Struct({
  QueryId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(36).annotate({
          expected: "a string with at most 36 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S+$",
        }),
      ),
  ),
  QueryArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
        }),
      ),
  ),
  QueryName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$" },
      ),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(4096).annotate({
          expected: "a string with at most 4096 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
}).annotate({ identifier: "StoredQuery" });

export type ResourceFilters = {
  readonly AccountId?: string;
  readonly ResourceId?: string;
  readonly ResourceName?: string;
  readonly Region?: string;
};

export const ResourceFilters = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  ResourceName: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResourceFilters" });

export type ConfigurationRecorderFilterName = "recordingScope";

export const ConfigurationRecorderFilterName = Schema.Literal(
  "recordingScope",
).annotate({ identifier: "ConfigurationRecorderFilterName" });

export type ConfigurationRecorderFilter = {
  readonly filterName?: ConfigurationRecorderFilterName;
  readonly filterValue?: globalThis.ReadonlyArray<string>;
};

export const ConfigurationRecorderFilter = Schema.Struct({
  filterName: Schema.optionalKey(ConfigurationRecorderFilterName),
  filterValue: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-zA-Z\\\\*\\\\.\\\\\\/\\\\?-]*$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[0-9a-zA-Z\\\\*\\\\.\\\\\\/\\\\?-]*$",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "ConfigurationRecorderFilter" });

export type Provider = "AZURE";

export const Provider = Schema.Literal("AZURE").annotate({
  identifier: "Provider",
});

export type ConfigurationRecorderSummary = {
  readonly arn: string;
  readonly name: string;
  readonly servicePrincipal?: string;
  readonly recordingScope: RecordingScope;
  readonly provider?: Provider;
};

export const ConfigurationRecorderSummary = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  servicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  recordingScope: RecordingScope,
  provider: Schema.optionalKey(Provider),
}).annotate({ identifier: "ConfigurationRecorderSummary" });

export type ConformancePackComplianceScoresFilters = {
  readonly ConformancePackNames: globalThis.ReadonlyArray<string>;
};

export const ConformancePackComplianceScoresFilters = Schema.Struct({
  ConformancePackNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
}).annotate({ identifier: "ConformancePackComplianceScoresFilters" });

export type SortOrder = "ASCENDING" | "DESCENDING";

export const SortOrder = Schema.Literals(["ASCENDING", "DESCENDING"]).annotate({
  identifier: "SortOrder",
});

export type SortBy = "SCORE";

export const SortBy = Schema.Literal("SCORE").annotate({
  identifier: "SortBy",
});

export type ConformancePackComplianceScore = {
  readonly Score?: string;
  readonly ConformancePackName?: string;
  readonly LastUpdatedTime?: number;
};

export const ConformancePackComplianceScore = Schema.Struct({
  Score: Schema.optionalKey(Schema.String),
  ConformancePackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
        }),
      ),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ConformancePackComplianceScore" });

export type ConnectorFilterName = "provider";

export const ConnectorFilterName = Schema.Literal("provider").annotate({
  identifier: "ConnectorFilterName",
});

export type ConnectorFilter = {
  readonly filterName?: ConnectorFilterName;
  readonly filterValues?: globalThis.ReadonlyArray<string>;
};

export const ConnectorFilter = Schema.Struct({
  filterName: Schema.optionalKey(ConnectorFilterName),
  filterValues: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
}).annotate({ identifier: "ConnectorFilter" });

export type ConnectorSummary = {
  readonly arn: string;
  readonly name: string;
  readonly provider: Provider;
  readonly tenantIdentifier: string;
  readonly createdTime: number;
};

export const ConnectorSummary = Schema.Struct({
  arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  provider: Provider,
  tenantIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  createdTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ConnectorSummary" });

export type ResourceIdentifier = {
  readonly resourceType?: ResourceType;
  readonly resourceId?: string;
  readonly resourceName?: string;
  readonly resourceDeletionTime?: number;
};

export const ResourceIdentifier = Schema.Struct({
  resourceType: Schema.optionalKey(ResourceType),
  resourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  resourceName: Schema.optionalKey(Schema.String),
  resourceDeletionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ResourceIdentifier" });

export type TimeWindow = {
  readonly StartTime?: number;
  readonly EndTime?: number;
};

export const TimeWindow = Schema.Struct({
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
}).annotate({ identifier: "TimeWindow" });

export type ResourceEvaluationFilters = {
  readonly EvaluationMode?: EvaluationMode;
  readonly TimeWindow?: TimeWindow;
  readonly EvaluationContextIdentifier?: string;
};

export const ResourceEvaluationFilters = Schema.Struct({
  EvaluationMode: Schema.optionalKey(EvaluationMode),
  TimeWindow: Schema.optionalKey(TimeWindow),
  EvaluationContextIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResourceEvaluationFilters" });

export type ResourceEvaluation = {
  readonly ResourceEvaluationId?: string;
  readonly EvaluationMode?: EvaluationMode;
  readonly EvaluationStartTimestamp?: number;
};

export const ResourceEvaluation = Schema.Struct({
  ResourceEvaluationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  EvaluationMode: Schema.optionalKey(EvaluationMode),
  EvaluationStartTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ResourceEvaluation" });

export type StoredQueryMetadata = {
  readonly QueryId: string;
  readonly QueryArn: string;
  readonly QueryName: string;
  readonly Description?: string;
};

export const StoredQueryMetadata = Schema.Struct({
  QueryId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\S+$", "u")).annotate({
        expected: "a string matching the RegExp ^\\S+$",
      }),
    ),
  QueryArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
      }),
    ),
  QueryName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$" },
      ),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\s\\S]*$",
        }),
      ),
  ),
}).annotate({ identifier: "StoredQueryMetadata" });

export type Tag = { readonly Key?: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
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
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Tag" });

export type Evaluation = {
  readonly ComplianceResourceType: string;
  readonly ComplianceResourceId: string;
  readonly ComplianceType: ComplianceType;
  readonly Annotation?: string;
  readonly OrderingTimestamp: number;
};

export const Evaluation = Schema.Struct({
  ComplianceResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ComplianceResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
  ComplianceType: ComplianceType,
  Annotation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OrderingTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "Evaluation" });

export type ExternalEvaluation = {
  readonly ComplianceResourceType: string;
  readonly ComplianceResourceId: string;
  readonly ComplianceType: ComplianceType;
  readonly Annotation?: string;
  readonly OrderingTimestamp: number;
};

export const ExternalEvaluation = Schema.Struct({
  ComplianceResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  ComplianceResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
  ComplianceType: ComplianceType,
  Annotation: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OrderingTimestamp: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
}).annotate({ identifier: "ExternalEvaluation" });

export type OrganizationCustomPolicyRuleMetadata = {
  readonly Description?: string;
  readonly OrganizationConfigRuleTriggerTypes?: globalThis.ReadonlyArray<OrganizationConfigRuleTriggerTypeNoSN>;
  readonly InputParameters?: string;
  readonly MaximumExecutionFrequency?: MaximumExecutionFrequency;
  readonly ResourceTypesScope?: globalThis.ReadonlyArray<string>;
  readonly ResourceIdScope?: string;
  readonly TagKeyScope?: string;
  readonly TagValueScope?: string;
  readonly PolicyRuntime: string;
  readonly PolicyText: string;
  readonly DebugLogDeliveryAccounts?: globalThis.ReadonlyArray<string>;
};

export const OrganizationCustomPolicyRuleMetadata = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  OrganizationConfigRuleTriggerTypes: Schema.optionalKey(
    Schema.Array(OrganizationConfigRuleTriggerTypeNoSN),
  ),
  InputParameters: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  MaximumExecutionFrequency: Schema.optionalKey(MaximumExecutionFrequency),
  ResourceTypesScope: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ResourceIdScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  TagKeyScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  TagValueScope: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  PolicyRuntime: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^guard-2\\.x\\.x$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^guard-2\\.x\\.x$",
      }),
    ),
  PolicyText: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  DebugLogDeliveryAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
}).annotate({ identifier: "OrganizationCustomPolicyRuleMetadata" });

export type FailedRemediationBatch = {
  readonly FailureMessage?: string;
  readonly FailedItems?: globalThis.ReadonlyArray<RemediationConfiguration>;
};

export const FailedRemediationBatch = Schema.Struct({
  FailureMessage: Schema.optionalKey(Schema.String),
  FailedItems: Schema.optionalKey(
    Schema.Array(RemediationConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
}).annotate({ identifier: "FailedRemediationBatch" });

export type FailedRemediationExceptionBatch = {
  readonly FailureMessage?: string;
  readonly FailedItems?: globalThis.ReadonlyArray<RemediationException>;
};

export const FailedRemediationExceptionBatch = Schema.Struct({
  FailureMessage: Schema.optionalKey(Schema.String),
  FailedItems: Schema.optionalKey(
    Schema.Array(RemediationException)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
}).annotate({ identifier: "FailedRemediationExceptionBatch" });

export type FieldInfo = { readonly Name?: string };

export const FieldInfo = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FieldInfo" });

export type QueryInfo = {
  readonly SelectFields?: globalThis.ReadonlyArray<FieldInfo>;
};

export const QueryInfo = Schema.Struct({
  SelectFields: Schema.optionalKey(Schema.Array(FieldInfo)),
}).annotate({ identifier: "QueryInfo" });

export type AssociateResourceTypesRequest = {
  readonly ConfigurationRecorderArn: string;
  readonly ResourceTypes: globalThis.ReadonlyArray<ResourceType>;
};

export const AssociateResourceTypesRequest = Schema.Struct({
  ConfigurationRecorderArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  ResourceTypes: Schema.Array(ResourceType),
});

export type AssociateResourceTypesResponse = {
  readonly ConfigurationRecorder: ConfigurationRecorder;
};

export const AssociateResourceTypesResponse = Schema.Struct({
  ConfigurationRecorder: ConfigurationRecorder,
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchConfigurationRecorderException = {
  readonly message?: string;
};

export const NoSuchConfigurationRecorderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ValidationException = { readonly message?: string };

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetAggregateResourceConfigRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly ResourceIdentifiers: globalThis.ReadonlyArray<AggregateResourceIdentifier>;
};

export const BatchGetAggregateResourceConfigRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  ResourceIdentifiers: Schema.Array(AggregateResourceIdentifier)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type BatchGetAggregateResourceConfigResponse = {
  readonly BaseConfigurationItems?: globalThis.ReadonlyArray<BaseConfigurationItem>;
  readonly UnprocessedResourceIdentifiers?: globalThis.ReadonlyArray<AggregateResourceIdentifier>;
};

export const BatchGetAggregateResourceConfigResponse = Schema.Struct({
  BaseConfigurationItems: Schema.optionalKey(
    Schema.Array(BaseConfigurationItem),
  ),
  UnprocessedResourceIdentifiers: Schema.optionalKey(
    Schema.Array(AggregateResourceIdentifier),
  ),
});

export type NoSuchConfigurationAggregatorException = {
  readonly message?: string;
};

export const NoSuchConfigurationAggregatorException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type BatchGetResourceConfigRequest = {
  readonly resourceKeys: globalThis.ReadonlyArray<ResourceKey>;
};

export const BatchGetResourceConfigRequest = Schema.Struct({
  resourceKeys: Schema.Array(ResourceKey)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type BatchGetResourceConfigResponse = {
  readonly baseConfigurationItems?: globalThis.ReadonlyArray<BaseConfigurationItem>;
  readonly unprocessedResourceKeys?: globalThis.ReadonlyArray<ResourceKey>;
};

export const BatchGetResourceConfigResponse = Schema.Struct({
  baseConfigurationItems: Schema.optionalKey(
    Schema.Array(BaseConfigurationItem),
  ),
  unprocessedResourceKeys: Schema.optionalKey(
    Schema.Array(ResourceKey)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type NoAvailableConfigurationRecorderException = {
  readonly message?: string;
};

export const NoAvailableConfigurationRecorderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteAggregationAuthorizationRequest = {
  readonly AuthorizedAccountId: string;
  readonly AuthorizedAwsRegion: string;
};

export const DeleteAggregationAuthorizationRequest = Schema.Struct({
  AuthorizedAccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  AuthorizedAwsRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type InvalidParameterValueException = { readonly message?: string };

export const InvalidParameterValueException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteConfigRuleRequest = { readonly ConfigRuleName: string };

export const DeleteConfigRuleRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
});

export type NoSuchConfigRuleException = { readonly message?: string };

export const NoSuchConfigRuleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceInUseException = { readonly message?: string };

export const ResourceInUseException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteConfigurationAggregatorRequest = {
  readonly ConfigurationAggregatorName: string;
};

export const DeleteConfigurationAggregatorRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
});

export type DeleteConfigurationRecorderRequest = {
  readonly ConfigurationRecorderName: string;
};

export const DeleteConfigurationRecorderRequest = Schema.Struct({
  ConfigurationRecorderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type UnmodifiableEntityException = { readonly message?: string };

export const UnmodifiableEntityException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteConformancePackRequest = {
  readonly ConformancePackName: string;
};

export const DeleteConformancePackRequest = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
});

export type NoSuchConformancePackException = { readonly message?: string };

export const NoSuchConformancePackException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteConnectorRequest = { readonly Arn: string };

export const DeleteConnectorRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteDeliveryChannelRequest = {
  readonly DeliveryChannelName: string;
};

export const DeleteDeliveryChannelRequest = Schema.Struct({
  DeliveryChannelName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type LastDeliveryChannelDeleteFailedException = {
  readonly message?: string;
};

export const LastDeliveryChannelDeleteFailedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchDeliveryChannelException = { readonly message?: string };

export const NoSuchDeliveryChannelException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteEvaluationResultsRequest = {
  readonly ConfigRuleName: string;
};

export const DeleteEvaluationResultsRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteOrganizationConfigRuleRequest = {
  readonly OrganizationConfigRuleName: string;
};

export const DeleteOrganizationConfigRuleRequest = Schema.Struct({
  OrganizationConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[A-Za-z0-9-_]+$" },
      ),
    ),
});

export type NoSuchOrganizationConfigRuleException = {
  readonly message?: string;
};

export const NoSuchOrganizationConfigRuleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OrganizationAccessDeniedException = { readonly message?: string };

export const OrganizationAccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteOrganizationConformancePackRequest = {
  readonly OrganizationConformancePackName: string;
};

export const DeleteOrganizationConformancePackRequest = Schema.Struct({
  OrganizationConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
});

export type NoSuchOrganizationConformancePackException = {
  readonly message?: string;
};

export const NoSuchOrganizationConformancePackException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeletePendingAggregationRequestRequest = {
  readonly RequesterAccountId: string;
  readonly RequesterAwsRegion: string;
};

export const DeletePendingAggregationRequestRequest = Schema.Struct({
  RequesterAccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  RequesterAwsRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteRemediationConfigurationRequest = {
  readonly ConfigRuleName: string;
  readonly ResourceType?: string;
};

export const DeleteRemediationConfigurationRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceType: Schema.optionalKey(Schema.String),
});

export type InsufficientPermissionsException = { readonly message?: string };

export const InsufficientPermissionsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchRemediationConfigurationException = {
  readonly message?: string;
};

export const NoSuchRemediationConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type RemediationInProgressException = { readonly message?: string };

export const RemediationInProgressException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteRemediationExceptionsRequest = {
  readonly ConfigRuleName: string;
  readonly ResourceKeys: globalThis.ReadonlyArray<RemediationExceptionResourceKey>;
};

export const DeleteRemediationExceptionsRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceKeys: Schema.Array(RemediationExceptionResourceKey)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type DeleteRemediationExceptionsResponse = {
  readonly FailedBatches?: globalThis.ReadonlyArray<FailedDeleteRemediationExceptionsBatch>;
};

export const DeleteRemediationExceptionsResponse = Schema.Struct({
  FailedBatches: Schema.optionalKey(
    Schema.Array(FailedDeleteRemediationExceptionsBatch),
  ),
});

export type NoSuchRemediationExceptionException = { readonly message?: string };

export const NoSuchRemediationExceptionException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteResourceConfigRequest = {
  readonly ResourceType: string;
  readonly ResourceId: string;
};

export const DeleteResourceConfigRequest = Schema.Struct({
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(196).annotate({
      expected: "a string with at most 196 code points",
    }),
  ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
});

export type NoRunningConfigurationRecorderException = {
  readonly message?: string;
};

export const NoRunningConfigurationRecorderException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteRetentionConfigurationRequest = {
  readonly RetentionConfigurationName: string;
};

export const DeleteRetentionConfigurationRequest = Schema.Struct({
  RetentionConfigurationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
});

export type NoSuchRetentionConfigurationException = {
  readonly message?: string;
};

export const NoSuchRetentionConfigurationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteServiceLinkedConfigurationRecorderRequest = {
  readonly ServicePrincipal?: string;
  readonly Arn?: string;
};

export const DeleteServiceLinkedConfigurationRecorderRequest = Schema.Struct({
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
});

export type DeleteServiceLinkedConfigurationRecorderResponse = {
  readonly Arn: string;
  readonly Name: string;
};

export const DeleteServiceLinkedConfigurationRecorderResponse = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DeleteStoredQueryRequest = { readonly QueryName: string };

export const DeleteStoredQueryRequest = Schema.Struct({
  QueryName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$" },
      ),
    ),
});

export type DeliverConfigSnapshotRequest = {
  readonly deliveryChannelName: string;
};

export const DeliverConfigSnapshotRequest = Schema.Struct({
  deliveryChannelName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DeliverConfigSnapshotResponse = {
  readonly configSnapshotId?: string;
};

export const DeliverConfigSnapshotResponse = Schema.Struct({
  configSnapshotId: Schema.optionalKey(Schema.String),
});

export type DescribeAggregateComplianceByConfigRulesRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly Filters?: ConfigRuleComplianceFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeAggregateComplianceByConfigRulesRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Filters: Schema.optionalKey(ConfigRuleComplianceFilters),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAggregateComplianceByConfigRulesResponse = {
  readonly AggregateComplianceByConfigRules?: globalThis.ReadonlyArray<AggregateComplianceByConfigRule>;
  readonly NextToken?: string;
};

export const DescribeAggregateComplianceByConfigRulesResponse = Schema.Struct({
  AggregateComplianceByConfigRules: Schema.optionalKey(
    Schema.Array(AggregateComplianceByConfigRule),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidLimitException = { readonly message?: string };

export const InvalidLimitException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidNextTokenException = { readonly message?: string };

export const InvalidNextTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeAggregateComplianceByConformancePacksRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly Filters?: AggregateConformancePackComplianceFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeAggregateComplianceByConformancePacksRequest =
  Schema.Struct({
    ConfigurationAggregatorName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
    Filters: Schema.optionalKey(AggregateConformancePackComplianceFilters),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ default: 0, format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeAggregateComplianceByConformancePacksResponse = {
  readonly AggregateComplianceByConformancePacks?: globalThis.ReadonlyArray<AggregateComplianceByConformancePack>;
  readonly NextToken?: string;
};

export const DescribeAggregateComplianceByConformancePacksResponse =
  Schema.Struct({
    AggregateComplianceByConformancePacks: Schema.optionalKey(
      Schema.Array(AggregateComplianceByConformancePack),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeAggregationAuthorizationsRequest = {
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeAggregationAuthorizationsRequest = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeAggregationAuthorizationsResponse = {
  readonly AggregationAuthorizations?: globalThis.ReadonlyArray<AggregationAuthorization>;
  readonly NextToken?: string;
};

export const DescribeAggregationAuthorizationsResponse = Schema.Struct({
  AggregationAuthorizations: Schema.optionalKey(
    Schema.Array(AggregationAuthorization),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeComplianceByConfigRuleRequest = {
  readonly ConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly ComplianceTypes?: globalThis.ReadonlyArray<ComplianceType>;
  readonly NextToken?: string;
};

export const DescribeComplianceByConfigRuleRequest = Schema.Struct({
  ConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  ComplianceTypes: Schema.optionalKey(
    Schema.Array(ComplianceType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeComplianceByConfigRuleResponse = {
  readonly ComplianceByConfigRules?: globalThis.ReadonlyArray<ComplianceByConfigRule>;
  readonly NextToken?: string;
};

export const DescribeComplianceByConfigRuleResponse = Schema.Struct({
  ComplianceByConfigRules: Schema.optionalKey(
    Schema.Array(ComplianceByConfigRule),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeComplianceByResourceRequest = {
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly ComplianceTypes?: globalThis.ReadonlyArray<ComplianceType>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeComplianceByResourceRequest = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  ComplianceTypes: Schema.optionalKey(
    Schema.Array(ComplianceType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeComplianceByResourceResponse = {
  readonly ComplianceByResources?: globalThis.ReadonlyArray<ComplianceByResource>;
  readonly NextToken?: string;
};

export const DescribeComplianceByResourceResponse = Schema.Struct({
  ComplianceByResources: Schema.optionalKey(Schema.Array(ComplianceByResource)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConfigRuleEvaluationStatusRequest = {
  readonly ConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const DescribeConfigRuleEvaluationStatusRequest = Schema.Struct({
  ConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeConfigRuleEvaluationStatusResponse = {
  readonly ConfigRulesEvaluationStatus?: globalThis.ReadonlyArray<ConfigRuleEvaluationStatus>;
  readonly NextToken?: string;
};

export const DescribeConfigRuleEvaluationStatusResponse = Schema.Struct({
  ConfigRulesEvaluationStatus: Schema.optionalKey(
    Schema.Array(ConfigRuleEvaluationStatus),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConfigRulesRequest = {
  readonly ConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly Filters?: DescribeConfigRulesFilters;
  readonly NextToken?: string;
};

export const DescribeConfigRulesRequest = Schema.Struct({
  ConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  Filters: Schema.optionalKey(DescribeConfigRulesFilters),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConfigRulesResponse = {
  readonly ConfigRules?: globalThis.ReadonlyArray<ConfigRule>;
  readonly NextToken?: string;
};

export const DescribeConfigRulesResponse = Schema.Struct({
  ConfigRules: Schema.optionalKey(Schema.Array(ConfigRule)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConfigurationAggregatorSourcesStatusRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly UpdateStatus?: globalThis.ReadonlyArray<AggregatedSourceStatusType>;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const DescribeConfigurationAggregatorSourcesStatusRequest =
  Schema.Struct({
    ConfigurationAggregatorName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
    UpdateStatus: Schema.optionalKey(
      Schema.Array(AggregatedSourceStatusType).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ default: 0, format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
  });

export type DescribeConfigurationAggregatorSourcesStatusResponse = {
  readonly AggregatedSourceStatusList?: globalThis.ReadonlyArray<AggregatedSourceStatus>;
  readonly NextToken?: string;
};

export const DescribeConfigurationAggregatorSourcesStatusResponse =
  Schema.Struct({
    AggregatedSourceStatusList: Schema.optionalKey(
      Schema.Array(AggregatedSourceStatus),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeConfigurationAggregatorsRequest = {
  readonly ConfigurationAggregatorNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const DescribeConfigurationAggregatorsRequest = Schema.Struct({
  ConfigurationAggregatorNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w\\-]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type DescribeConfigurationAggregatorsResponse = {
  readonly ConfigurationAggregators?: globalThis.ReadonlyArray<ConfigurationAggregator>;
  readonly NextToken?: string;
};

export const DescribeConfigurationAggregatorsResponse = Schema.Struct({
  ConfigurationAggregators: Schema.optionalKey(
    Schema.Array(ConfigurationAggregator),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConfigurationRecorderStatusRequest = {
  readonly ConfigurationRecorderNames?: globalThis.ReadonlyArray<string>;
  readonly ServicePrincipal?: string;
  readonly Arn?: string;
};

export const DescribeConfigurationRecorderStatusRequest = Schema.Struct({
  ConfigurationRecorderNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
});

export type DescribeConfigurationRecorderStatusResponse = {
  readonly ConfigurationRecordersStatus?: globalThis.ReadonlyArray<ConfigurationRecorderStatus>;
};

export const DescribeConfigurationRecorderStatusResponse = Schema.Struct({
  ConfigurationRecordersStatus: Schema.optionalKey(
    Schema.Array(ConfigurationRecorderStatus),
  ),
});

export type DescribeConfigurationRecordersRequest = {
  readonly ConfigurationRecorderNames?: globalThis.ReadonlyArray<string>;
  readonly ServicePrincipal?: string;
  readonly Arn?: string;
};

export const DescribeConfigurationRecordersRequest = Schema.Struct({
  ConfigurationRecorderNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
  ServicePrincipal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
});

export type DescribeConfigurationRecordersResponse = {
  readonly ConfigurationRecorders?: globalThis.ReadonlyArray<ConfigurationRecorder>;
};

export const DescribeConfigurationRecordersResponse = Schema.Struct({
  ConfigurationRecorders: Schema.optionalKey(
    Schema.Array(ConfigurationRecorder),
  ),
});

export type DescribeConformancePackComplianceRequest = {
  readonly ConformancePackName: string;
  readonly Filters?: ConformancePackComplianceFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeConformancePackComplianceRequest = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  Filters: Schema.optionalKey(ConformancePackComplianceFilters),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConformancePackComplianceResponse = {
  readonly ConformancePackName: string;
  readonly ConformancePackRuleComplianceList: globalThis.ReadonlyArray<ConformancePackRuleCompliance>;
  readonly NextToken?: string;
};

export const DescribeConformancePackComplianceResponse = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  ConformancePackRuleComplianceList: Schema.Array(ConformancePackRuleCompliance)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(1000).annotate({
        expected: "a value with a length of at most 1000",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type NoSuchConfigRuleInConformancePackException = {
  readonly message?: string;
};

export const NoSuchConfigRuleInConformancePackException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeConformancePackStatusRequest = {
  readonly ConformancePackNames?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeConformancePackStatusRequest = Schema.Struct({
  ConformancePackNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConformancePackStatusResponse = {
  readonly ConformancePackStatusDetails?: globalThis.ReadonlyArray<ConformancePackStatusDetail>;
  readonly NextToken?: string;
};

export const DescribeConformancePackStatusResponse = Schema.Struct({
  ConformancePackStatusDetails: Schema.optionalKey(
    Schema.Array(ConformancePackStatusDetail)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConformancePacksRequest = {
  readonly ConformancePackNames?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeConformancePacksRequest = Schema.Struct({
  ConformancePackNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeConformancePacksResponse = {
  readonly ConformancePackDetails?: globalThis.ReadonlyArray<ConformancePackDetail>;
  readonly NextToken?: string;
};

export const DescribeConformancePacksResponse = Schema.Struct({
  ConformancePackDetails: Schema.optionalKey(
    Schema.Array(ConformancePackDetail)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeDeliveryChannelStatusRequest = {
  readonly DeliveryChannelNames?: globalThis.ReadonlyArray<string>;
};

export const DescribeDeliveryChannelStatusRequest = Schema.Struct({
  DeliveryChannelNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
});

export type DescribeDeliveryChannelStatusResponse = {
  readonly DeliveryChannelsStatus?: globalThis.ReadonlyArray<DeliveryChannelStatus>;
};

export const DescribeDeliveryChannelStatusResponse = Schema.Struct({
  DeliveryChannelsStatus: Schema.optionalKey(
    Schema.Array(DeliveryChannelStatus),
  ),
});

export type DescribeDeliveryChannelsRequest = {
  readonly DeliveryChannelNames?: globalThis.ReadonlyArray<string>;
};

export const DescribeDeliveryChannelsRequest = Schema.Struct({
  DeliveryChannelNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
  ),
});

export type DescribeDeliveryChannelsResponse = {
  readonly DeliveryChannels?: globalThis.ReadonlyArray<DeliveryChannel>;
};

export const DescribeDeliveryChannelsResponse = Schema.Struct({
  DeliveryChannels: Schema.optionalKey(Schema.Array(DeliveryChannel)),
});

export type DescribeOrganizationConfigRuleStatusesRequest = {
  readonly OrganizationConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeOrganizationConfigRuleStatusesRequest = Schema.Struct({
  OrganizationConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOrganizationConfigRuleStatusesResponse = {
  readonly OrganizationConfigRuleStatuses?: globalThis.ReadonlyArray<OrganizationConfigRuleStatus>;
  readonly NextToken?: string;
};

export const DescribeOrganizationConfigRuleStatusesResponse = Schema.Struct({
  OrganizationConfigRuleStatuses: Schema.optionalKey(
    Schema.Array(OrganizationConfigRuleStatus),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOrganizationConfigRulesRequest = {
  readonly OrganizationConfigRuleNames?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeOrganizationConfigRulesRequest = Schema.Struct({
  OrganizationConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOrganizationConfigRulesResponse = {
  readonly OrganizationConfigRules?: globalThis.ReadonlyArray<OrganizationConfigRule>;
  readonly NextToken?: string;
};

export const DescribeOrganizationConfigRulesResponse = Schema.Struct({
  OrganizationConfigRules: Schema.optionalKey(
    Schema.Array(OrganizationConfigRule),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOrganizationConformancePackStatusesRequest = {
  readonly OrganizationConformancePackNames?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeOrganizationConformancePackStatusesRequest = Schema.Struct(
  {
    OrganizationConformancePackNames: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
          .check(
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(25).annotate({
            expected: "a value with a length of at most 25",
          }),
        ),
    ),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ default: 0, format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  },
);

export type DescribeOrganizationConformancePackStatusesResponse = {
  readonly OrganizationConformancePackStatuses?: globalThis.ReadonlyArray<OrganizationConformancePackStatus>;
  readonly NextToken?: string;
};

export const DescribeOrganizationConformancePackStatusesResponse =
  Schema.Struct({
    OrganizationConformancePackStatuses: Schema.optionalKey(
      Schema.Array(OrganizationConformancePackStatus),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type DescribeOrganizationConformancePacksRequest = {
  readonly OrganizationConformancePackNames?: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeOrganizationConformancePacksRequest = Schema.Struct({
  OrganizationConformancePackNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeOrganizationConformancePacksResponse = {
  readonly OrganizationConformancePacks?: globalThis.ReadonlyArray<OrganizationConformancePack>;
  readonly NextToken?: string;
};

export const DescribeOrganizationConformancePacksResponse = Schema.Struct({
  OrganizationConformancePacks: Schema.optionalKey(
    Schema.Array(OrganizationConformancePack),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePendingAggregationRequestsRequest = {
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribePendingAggregationRequestsRequest = Schema.Struct({
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribePendingAggregationRequestsResponse = {
  readonly PendingAggregationRequests?: globalThis.ReadonlyArray<PendingAggregationRequest>;
  readonly NextToken?: string;
};

export const DescribePendingAggregationRequestsResponse = Schema.Struct({
  PendingAggregationRequests: Schema.optionalKey(
    Schema.Array(PendingAggregationRequest),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRemediationConfigurationsRequest = {
  readonly ConfigRuleNames: globalThis.ReadonlyArray<string>;
};

export const DescribeRemediationConfigurationsRequest = Schema.Struct({
  ConfigRuleNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
});

export type DescribeRemediationConfigurationsResponse = {
  readonly RemediationConfigurations?: globalThis.ReadonlyArray<RemediationConfiguration>;
};

export const DescribeRemediationConfigurationsResponse = Schema.Struct({
  RemediationConfigurations: Schema.optionalKey(
    Schema.Array(RemediationConfiguration)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
});

export type DescribeRemediationExceptionsRequest = {
  readonly ConfigRuleName: string;
  readonly ResourceKeys?: globalThis.ReadonlyArray<RemediationExceptionResourceKey>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeRemediationExceptionsRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceKeys: Schema.optionalKey(
    Schema.Array(RemediationExceptionResourceKey)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRemediationExceptionsResponse = {
  readonly RemediationExceptions?: globalThis.ReadonlyArray<RemediationException>;
  readonly NextToken?: string;
};

export const DescribeRemediationExceptionsResponse = Schema.Struct({
  RemediationExceptions: Schema.optionalKey(
    Schema.Array(RemediationException)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRemediationExecutionStatusRequest = {
  readonly ConfigRuleName: string;
  readonly ResourceKeys?: globalThis.ReadonlyArray<ResourceKey>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const DescribeRemediationExecutionStatusRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceKeys: Schema.optionalKey(
    Schema.Array(ResourceKey)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRemediationExecutionStatusResponse = {
  readonly RemediationExecutionStatuses?: globalThis.ReadonlyArray<RemediationExecutionStatus>;
  readonly NextToken?: string;
};

export const DescribeRemediationExecutionStatusResponse = Schema.Struct({
  RemediationExecutionStatuses: Schema.optionalKey(
    Schema.Array(RemediationExecutionStatus),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRetentionConfigurationsRequest = {
  readonly RetentionConfigurationNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const DescribeRetentionConfigurationsRequest = Schema.Struct({
  RetentionConfigurationNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w\\-]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DescribeRetentionConfigurationsResponse = {
  readonly RetentionConfigurations?: globalThis.ReadonlyArray<RetentionConfiguration>;
  readonly NextToken?: string;
};

export const DescribeRetentionConfigurationsResponse = Schema.Struct({
  RetentionConfigurations: Schema.optionalKey(
    Schema.Array(RetentionConfiguration),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type DisassociateResourceTypesRequest = {
  readonly ConfigurationRecorderArn: string;
  readonly ResourceTypes: globalThis.ReadonlyArray<ResourceType>;
};

export const DisassociateResourceTypesRequest = Schema.Struct({
  ConfigurationRecorderArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  ResourceTypes: Schema.Array(ResourceType),
});

export type DisassociateResourceTypesResponse = {
  readonly ConfigurationRecorder: ConfigurationRecorder;
};

export const DisassociateResourceTypesResponse = Schema.Struct({
  ConfigurationRecorder: ConfigurationRecorder,
});

export type GetAggregateComplianceDetailsByConfigRuleRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly ConfigRuleName: string;
  readonly AccountId: string;
  readonly AwsRegion: string;
  readonly ComplianceType?: ComplianceType;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetAggregateComplianceDetailsByConfigRuleRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  AccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  AwsRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ComplianceType: Schema.optionalKey(ComplianceType),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetAggregateComplianceDetailsByConfigRuleResponse = {
  readonly AggregateEvaluationResults?: globalThis.ReadonlyArray<AggregateEvaluationResult>;
  readonly NextToken?: string;
};

export const GetAggregateComplianceDetailsByConfigRuleResponse = Schema.Struct({
  AggregateEvaluationResults: Schema.optionalKey(
    Schema.Array(AggregateEvaluationResult),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetAggregateConfigRuleComplianceSummaryRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly Filters?: ConfigRuleComplianceSummaryFilters;
  readonly GroupByKey?: ConfigRuleComplianceSummaryGroupKey;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetAggregateConfigRuleComplianceSummaryRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Filters: Schema.optionalKey(ConfigRuleComplianceSummaryFilters),
  GroupByKey: Schema.optionalKey(ConfigRuleComplianceSummaryGroupKey),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetAggregateConfigRuleComplianceSummaryResponse = {
  readonly GroupByKey?: string;
  readonly AggregateComplianceCounts?: globalThis.ReadonlyArray<AggregateComplianceCount>;
  readonly NextToken?: string;
};

export const GetAggregateConfigRuleComplianceSummaryResponse = Schema.Struct({
  GroupByKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  AggregateComplianceCounts: Schema.optionalKey(
    Schema.Array(AggregateComplianceCount),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetAggregateConformancePackComplianceSummaryRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly Filters?: AggregateConformancePackComplianceSummaryFilters;
  readonly GroupByKey?: AggregateConformancePackComplianceSummaryGroupKey;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetAggregateConformancePackComplianceSummaryRequest =
  Schema.Struct({
    ConfigurationAggregatorName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w\\-]+$",
        }),
      ),
    Filters: Schema.optionalKey(
      AggregateConformancePackComplianceSummaryFilters,
    ),
    GroupByKey: Schema.optionalKey(
      AggregateConformancePackComplianceSummaryGroupKey,
    ),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ default: 0, format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type GetAggregateConformancePackComplianceSummaryResponse = {
  readonly AggregateConformancePackComplianceSummaries?: globalThis.ReadonlyArray<AggregateConformancePackComplianceSummary>;
  readonly GroupByKey?: string;
  readonly NextToken?: string;
};

export const GetAggregateConformancePackComplianceSummaryResponse =
  Schema.Struct({
    AggregateConformancePackComplianceSummaries: Schema.optionalKey(
      Schema.Array(AggregateConformancePackComplianceSummary),
    ),
    GroupByKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type GetAggregateDiscoveredResourceCountsRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly Filters?: ResourceCountFilters;
  readonly GroupByKey?: ResourceCountGroupKey;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetAggregateDiscoveredResourceCountsRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Filters: Schema.optionalKey(ResourceCountFilters),
  GroupByKey: Schema.optionalKey(ResourceCountGroupKey),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetAggregateDiscoveredResourceCountsResponse = {
  readonly TotalDiscoveredResources: number;
  readonly GroupByKey?: string;
  readonly GroupedResourceCounts?: globalThis.ReadonlyArray<GroupedResourceCount>;
  readonly NextToken?: string;
};

export const GetAggregateDiscoveredResourceCountsResponse = Schema.Struct({
  TotalDiscoveredResources: Schema.Number.annotate({
    default: 0,
    format: "int64",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  GroupByKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  GroupedResourceCounts: Schema.optionalKey(Schema.Array(GroupedResourceCount)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetAggregateResourceConfigRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly ResourceIdentifier: AggregateResourceIdentifier;
};

export const GetAggregateResourceConfigRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  ResourceIdentifier: AggregateResourceIdentifier,
});

export type GetAggregateResourceConfigResponse = {
  readonly ConfigurationItem?: ConfigurationItem;
};

export const GetAggregateResourceConfigResponse = Schema.Struct({
  ConfigurationItem: Schema.optionalKey(ConfigurationItem),
});

export type OversizedConfigurationItemException = { readonly message?: string };

export const OversizedConfigurationItemException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotDiscoveredException = { readonly message?: string };

export const ResourceNotDiscoveredException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetComplianceDetailsByConfigRuleRequest = {
  readonly ConfigRuleName: string;
  readonly ComplianceTypes?: globalThis.ReadonlyArray<ComplianceType>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetComplianceDetailsByConfigRuleRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ComplianceTypes: Schema.optionalKey(
    Schema.Array(ComplianceType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetComplianceDetailsByConfigRuleResponse = {
  readonly EvaluationResults?: globalThis.ReadonlyArray<EvaluationResult>;
  readonly NextToken?: string;
};

export const GetComplianceDetailsByConfigRuleResponse = Schema.Struct({
  EvaluationResults: Schema.optionalKey(Schema.Array(EvaluationResult)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetComplianceDetailsByResourceRequest = {
  readonly ResourceType?: string;
  readonly ResourceId?: string;
  readonly ComplianceTypes?: globalThis.ReadonlyArray<ComplianceType>;
  readonly NextToken?: string;
  readonly ResourceEvaluationId?: string;
};

export const GetComplianceDetailsByResourceRequest = Schema.Struct({
  ResourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(768).annotate({
        expected: "a string with at most 768 code points",
      }),
    ),
  ),
  ComplianceTypes: Schema.optionalKey(
    Schema.Array(ComplianceType)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(3).annotate({
          expected: "a value with a length of at most 3",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  ResourceEvaluationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type GetComplianceDetailsByResourceResponse = {
  readonly EvaluationResults?: globalThis.ReadonlyArray<EvaluationResult>;
  readonly NextToken?: string;
};

export const GetComplianceDetailsByResourceResponse = Schema.Struct({
  EvaluationResults: Schema.optionalKey(Schema.Array(EvaluationResult)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type Unit = { readonly [x: string]: never };

export const Unit = Schema.Record(Schema.String, Schema.Never);

export type GetComplianceSummaryByConfigRuleResponse = {
  readonly ComplianceSummary?: ComplianceSummary;
};

export const GetComplianceSummaryByConfigRuleResponse = Schema.Struct({
  ComplianceSummary: Schema.optionalKey(ComplianceSummary),
});

export type GetComplianceSummaryByResourceTypeRequest = {
  readonly ResourceTypes?: globalThis.ReadonlyArray<string>;
};

export const GetComplianceSummaryByResourceTypeRequest = Schema.Struct({
  ResourceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type GetComplianceSummaryByResourceTypeResponse = {
  readonly ComplianceSummariesByResourceType?: globalThis.ReadonlyArray<ComplianceSummaryByResourceType>;
};

export const GetComplianceSummaryByResourceTypeResponse = Schema.Struct({
  ComplianceSummariesByResourceType: Schema.optionalKey(
    Schema.Array(ComplianceSummaryByResourceType),
  ),
});

export type GetConformancePackComplianceDetailsRequest = {
  readonly ConformancePackName: string;
  readonly Filters?: ConformancePackEvaluationFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetConformancePackComplianceDetailsRequest = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  Filters: Schema.optionalKey(ConformancePackEvaluationFilters),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetConformancePackComplianceDetailsResponse = {
  readonly ConformancePackName: string;
  readonly ConformancePackRuleEvaluationResults?: globalThis.ReadonlyArray<ConformancePackEvaluationResult>;
  readonly NextToken?: string;
};

export const GetConformancePackComplianceDetailsResponse = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  ConformancePackRuleEvaluationResults: Schema.optionalKey(
    Schema.Array(ConformancePackEvaluationResult)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetConformancePackComplianceSummaryRequest = {
  readonly ConformancePackNames: globalThis.ReadonlyArray<string>;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetConformancePackComplianceSummaryRequest = Schema.Struct({
  ConformancePackNames: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetConformancePackComplianceSummaryResponse = {
  readonly ConformancePackComplianceSummaryList?: globalThis.ReadonlyArray<ConformancePackComplianceSummary>;
  readonly NextToken?: string;
};

export const GetConformancePackComplianceSummaryResponse = Schema.Struct({
  ConformancePackComplianceSummaryList: Schema.optionalKey(
    Schema.Array(ConformancePackComplianceSummary)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetConnectorRequest = { readonly Arn: string };

export const GetConnectorRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type GetConnectorResponse = { readonly Connector: Connector };

export const GetConnectorResponse = Schema.Struct({ Connector: Connector });

export type GetCustomRulePolicyRequest = { readonly ConfigRuleName?: string };

export const GetCustomRulePolicyRequest = Schema.Struct({
  ConfigRuleName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
          expected: "a string matching the RegExp \\S",
        }),
      ),
  ),
});

export type GetCustomRulePolicyResponse = { readonly PolicyText?: string };

export const GetCustomRulePolicyResponse = Schema.Struct({
  PolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    ),
  ),
});

export type GetDiscoveredResourceCountsRequest = {
  readonly resourceTypes?: globalThis.ReadonlyArray<string>;
  readonly limit?: number;
  readonly nextToken?: string;
};

export const GetDiscoveredResourceCountsRequest = Schema.Struct({
  resourceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type GetDiscoveredResourceCountsResponse = {
  readonly totalDiscoveredResources?: number;
  readonly resourceCounts?: globalThis.ReadonlyArray<ResourceCount>;
  readonly nextToken?: string;
};

export const GetDiscoveredResourceCountsResponse = Schema.Struct({
  totalDiscoveredResources: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  resourceCounts: Schema.optionalKey(Schema.Array(ResourceCount)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type GetOrganizationConfigRuleDetailedStatusRequest = {
  readonly OrganizationConfigRuleName: string;
  readonly Filters?: StatusDetailFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetOrganizationConfigRuleDetailedStatusRequest = Schema.Struct({
  OrganizationConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[A-Za-z0-9-_]+$" },
      ),
    ),
  Filters: Schema.optionalKey(StatusDetailFilters),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetOrganizationConfigRuleDetailedStatusResponse = {
  readonly OrganizationConfigRuleDetailedStatus?: globalThis.ReadonlyArray<MemberAccountStatus>;
  readonly NextToken?: string;
};

export const GetOrganizationConfigRuleDetailedStatusResponse = Schema.Struct({
  OrganizationConfigRuleDetailedStatus: Schema.optionalKey(
    Schema.Array(MemberAccountStatus),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type GetOrganizationConformancePackDetailedStatusRequest = {
  readonly OrganizationConformancePackName: string;
  readonly Filters?: OrganizationResourceDetailedStatusFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const GetOrganizationConformancePackDetailedStatusRequest =
  Schema.Struct({
    OrganizationConformancePackName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
        }),
      ),
    Filters: Schema.optionalKey(OrganizationResourceDetailedStatusFilters),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ default: 0, format: "int32" })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type GetOrganizationConformancePackDetailedStatusResponse = {
  readonly OrganizationConformancePackDetailedStatuses?: globalThis.ReadonlyArray<OrganizationConformancePackDetailedStatus>;
  readonly NextToken?: string;
};

export const GetOrganizationConformancePackDetailedStatusResponse =
  Schema.Struct({
    OrganizationConformancePackDetailedStatuses: Schema.optionalKey(
      Schema.Array(OrganizationConformancePackDetailedStatus),
    ),
    NextToken: Schema.optionalKey(Schema.String),
  });

export type GetOrganizationCustomRulePolicyRequest = {
  readonly OrganizationConfigRuleName: string;
};

export const GetOrganizationCustomRulePolicyRequest = Schema.Struct({
  OrganizationConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[A-Za-z0-9-_]+$" },
      ),
    ),
});

export type GetOrganizationCustomRulePolicyResponse = {
  readonly PolicyText?: string;
};

export const GetOrganizationCustomRulePolicyResponse = Schema.Struct({
  PolicyText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    ),
  ),
});

export type GetResourceConfigHistoryRequest = {
  readonly resourceType: ResourceType;
  readonly resourceId: string;
  readonly laterTime?: number;
  readonly earlierTime?: number;
  readonly chronologicalOrder?: ChronologicalOrder;
  readonly limit?: number;
  readonly nextToken?: string;
};

export const GetResourceConfigHistoryRequest = Schema.Struct({
  resourceType: ResourceType,
  resourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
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
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type GetResourceConfigHistoryResponse = {
  readonly configurationItems?: globalThis.ReadonlyArray<ConfigurationItem>;
  readonly nextToken?: string;
};

export const GetResourceConfigHistoryResponse = Schema.Struct({
  configurationItems: Schema.optionalKey(Schema.Array(ConfigurationItem)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type InvalidTimeRangeException = { readonly message?: string };

export const InvalidTimeRangeException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type GetResourceEvaluationSummaryRequest = {
  readonly ResourceEvaluationId: string;
};

export const GetResourceEvaluationSummaryRequest = Schema.Struct({
  ResourceEvaluationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
});

export type GetResourceEvaluationSummaryResponse = {
  readonly ResourceEvaluationId?: string;
  readonly EvaluationMode?: EvaluationMode;
  readonly EvaluationStatus?: EvaluationStatus;
  readonly EvaluationStartTimestamp?: number;
  readonly Compliance?: ComplianceType;
  readonly EvaluationContext?: EvaluationContext;
  readonly ResourceDetails?: ResourceDetails;
};

export const GetResourceEvaluationSummaryResponse = Schema.Struct({
  ResourceEvaluationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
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
});

export type GetStoredQueryRequest = { readonly QueryName: string };

export const GetStoredQueryRequest = Schema.Struct({
  QueryName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$" },
      ),
    ),
});

export type GetStoredQueryResponse = { readonly StoredQuery?: StoredQuery };

export const GetStoredQueryResponse = Schema.Struct({
  StoredQuery: Schema.optionalKey(StoredQuery),
});

export type ListAggregateDiscoveredResourcesRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly ResourceType: ResourceType;
  readonly Filters?: ResourceFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const ListAggregateDiscoveredResourcesRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  ResourceType: ResourceType,
  Filters: Schema.optionalKey(ResourceFilters),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListAggregateDiscoveredResourcesResponse = {
  readonly ResourceIdentifiers?: globalThis.ReadonlyArray<AggregateResourceIdentifier>;
  readonly NextToken?: string;
};

export const ListAggregateDiscoveredResourcesResponse = Schema.Struct({
  ResourceIdentifiers: Schema.optionalKey(
    Schema.Array(AggregateResourceIdentifier),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListConfigurationRecordersRequest = {
  readonly Filters?: globalThis.ReadonlyArray<ConfigurationRecorderFilter>;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListConfigurationRecordersRequest = Schema.Struct({
  Filters: Schema.optionalKey(Schema.Array(ConfigurationRecorderFilter)),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListConfigurationRecordersResponse = {
  readonly ConfigurationRecorderSummaries: globalThis.ReadonlyArray<ConfigurationRecorderSummary>;
  readonly NextToken?: string;
};

export const ListConfigurationRecordersResponse = Schema.Struct({
  ConfigurationRecorderSummaries: Schema.Array(ConfigurationRecorderSummary),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListConformancePackComplianceScoresRequest = {
  readonly Filters?: ConformancePackComplianceScoresFilters;
  readonly SortOrder?: SortOrder;
  readonly SortBy?: SortBy;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const ListConformancePackComplianceScoresRequest = Schema.Struct({
  Filters: Schema.optionalKey(ConformancePackComplianceScoresFilters),
  SortOrder: Schema.optionalKey(SortOrder),
  SortBy: Schema.optionalKey(SortBy),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(20).annotate({
          expected: "a value less than or equal to 20",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListConformancePackComplianceScoresResponse = {
  readonly NextToken?: string;
  readonly ConformancePackComplianceScores: globalThis.ReadonlyArray<ConformancePackComplianceScore>;
};

export const ListConformancePackComplianceScoresResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  ConformancePackComplianceScores: Schema.Array(ConformancePackComplianceScore),
});

export type ListConnectorsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<ConnectorFilter>;
};

export const ListConnectorsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(
    Schema.Array(ConnectorFilter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
});

export type ListConnectorsResponse = {
  readonly ConnectorSummaries: globalThis.ReadonlyArray<ConnectorSummary>;
  readonly NextToken?: string;
};

export const ListConnectorsResponse = Schema.Struct({
  ConnectorSummaries: Schema.Array(ConnectorSummary)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListDiscoveredResourcesRequest = {
  readonly resourceType: ResourceType;
  readonly resourceIds?: globalThis.ReadonlyArray<string>;
  readonly resourceName?: string;
  readonly limit?: number;
  readonly includeDeletedResources?: boolean;
  readonly nextToken?: string;
};

export const ListDiscoveredResourcesRequest = Schema.Struct({
  resourceType: ResourceType,
  resourceIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(768).annotate({
          expected: "a string with at most 768 code points",
        }),
      ),
    ),
  ),
  resourceName: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  includeDeletedResources: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListDiscoveredResourcesResponse = {
  readonly resourceIdentifiers?: globalThis.ReadonlyArray<ResourceIdentifier>;
  readonly nextToken?: string;
};

export const ListDiscoveredResourcesResponse = Schema.Struct({
  resourceIdentifiers: Schema.optionalKey(Schema.Array(ResourceIdentifier)),
  nextToken: Schema.optionalKey(Schema.String),
});

export type ListResourceEvaluationsRequest = {
  readonly Filters?: ResourceEvaluationFilters;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const ListResourceEvaluationsRequest = Schema.Struct({
  Filters: Schema.optionalKey(ResourceEvaluationFilters),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListResourceEvaluationsResponse = {
  readonly ResourceEvaluations?: globalThis.ReadonlyArray<ResourceEvaluation>;
  readonly NextToken?: string;
};

export const ListResourceEvaluationsResponse = Schema.Struct({
  ResourceEvaluations: Schema.optionalKey(Schema.Array(ResourceEvaluation)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListStoredQueriesRequest = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListStoredQueriesRequest = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListStoredQueriesResponse = {
  readonly StoredQueryMetadata?: globalThis.ReadonlyArray<StoredQueryMetadata>;
  readonly NextToken?: string;
};

export const ListStoredQueriesResponse = Schema.Struct({
  StoredQueryMetadata: Schema.optionalKey(Schema.Array(StoredQueryMetadata)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceRequest = {
  readonly ResourceArn: string;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type PutAggregationAuthorizationRequest = {
  readonly AuthorizedAccountId: string;
  readonly AuthorizedAwsRegion: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutAggregationAuthorizationRequest = Schema.Struct({
  AuthorizedAccountId: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
  AuthorizedAwsRegion: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutAggregationAuthorizationResponse = {
  readonly AggregationAuthorization?: AggregationAuthorization;
};

export const PutAggregationAuthorizationResponse = Schema.Struct({
  AggregationAuthorization: Schema.optionalKey(AggregationAuthorization),
});

export type PutConfigRuleRequest = {
  readonly ConfigRule: ConfigRule;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutConfigRuleRequest = Schema.Struct({
  ConfigRule: ConfigRule,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type MaxNumberOfConfigRulesExceededException = {
  readonly message?: string;
};

export const MaxNumberOfConfigRulesExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutConfigurationAggregatorRequest = {
  readonly ConfigurationAggregatorName: string;
  readonly AccountAggregationSources?: globalThis.ReadonlyArray<AccountAggregationSource>;
  readonly OrganizationAggregationSource?: OrganizationAggregationSource;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly AggregatorFilters?: AggregatorFilters;
};

export const PutConfigurationAggregatorRequest = Schema.Struct({
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  AccountAggregationSources: Schema.optionalKey(
    Schema.Array(AccountAggregationSource)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  OrganizationAggregationSource: Schema.optionalKey(
    OrganizationAggregationSource,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  AggregatorFilters: Schema.optionalKey(AggregatorFilters),
});

export type PutConfigurationAggregatorResponse = {
  readonly ConfigurationAggregator?: ConfigurationAggregator;
};

export const PutConfigurationAggregatorResponse = Schema.Struct({
  ConfigurationAggregator: Schema.optionalKey(ConfigurationAggregator),
});

export type InvalidRoleException = { readonly message?: string };

export const InvalidRoleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoAvailableOrganizationException = { readonly message?: string };

export const NoAvailableOrganizationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OrganizationAllFeaturesNotEnabledException = {
  readonly message?: string;
};

export const OrganizationAllFeaturesNotEnabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutConfigurationRecorderRequest = {
  readonly ConfigurationRecorder: ConfigurationRecorder;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutConfigurationRecorderRequest = Schema.Struct({
  ConfigurationRecorder: ConfigurationRecorder,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type InvalidConfigurationRecorderNameException = {
  readonly message?: string;
};

export const InvalidConfigurationRecorderNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidRecordingGroupException = { readonly message?: string };

export const InvalidRecordingGroupException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MaxNumberOfConfigurationRecordersExceededException = {
  readonly message?: string;
};

export const MaxNumberOfConfigurationRecordersExceededException = Schema.Struct(
  { message: Schema.optionalKey(Schema.String) },
);

export type PutConformancePackRequest = {
  readonly ConformancePackName: string;
  readonly TemplateS3Uri?: string;
  readonly TemplateBody?: string;
  readonly DeliveryS3Bucket?: string;
  readonly DeliveryS3KeyPrefix?: string;
  readonly ConformancePackInputParameters?: globalThis.ReadonlyArray<ConformancePackInputParameter>;
  readonly TemplateSSMDocumentDetails?: TemplateSSMDocumentDetails;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutConformancePackRequest = Schema.Struct({
  ConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  TemplateS3Uri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")).annotate({
          expected: "a string matching the RegExp ^s3:\\/\\/",
        }),
      ),
  ),
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(51200).annotate({
        expected: "a string with at most 51200 code points",
      }),
    ),
  ),
  DeliveryS3Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  DeliveryS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ConformancePackInputParameters: Schema.optionalKey(
    Schema.Array(ConformancePackInputParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
  ),
  TemplateSSMDocumentDetails: Schema.optionalKey(TemplateSSMDocumentDetails),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutConformancePackResponse = {
  readonly ConformancePackArn?: string;
};

export const PutConformancePackResponse = Schema.Struct({
  ConformancePackArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ConformancePackTemplateValidationException = {
  readonly message?: string;
};

export const ConformancePackTemplateValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MaxNumberOfConformancePacksExceededException = {
  readonly message?: string;
};

export const MaxNumberOfConformancePacksExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutConnectorRequest = {
  readonly ConnectorConfiguration: ConnectorConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutConnectorRequest = Schema.Struct({
  ConnectorConfiguration: ConnectorConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutConnectorResponse = { readonly Arn: string };

export const PutConnectorResponse = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
});

export type MaxNumberOfConnectorsExceededException = {
  readonly message?: string;
};

export const MaxNumberOfConnectorsExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutDeliveryChannelRequest = {
  readonly DeliveryChannel: DeliveryChannel;
};

export const PutDeliveryChannelRequest = Schema.Struct({
  DeliveryChannel: DeliveryChannel,
});

export type InsufficientDeliveryPolicyException = { readonly message?: string };

export const InsufficientDeliveryPolicyException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDeliveryChannelNameException = { readonly message?: string };

export const InvalidDeliveryChannelNameException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidS3KeyPrefixException = { readonly message?: string };

export const InvalidS3KeyPrefixException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidS3KmsKeyArnException = { readonly message?: string };

export const InvalidS3KmsKeyArnException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSNSTopicARNException = { readonly message?: string };

export const InvalidSNSTopicARNException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type MaxNumberOfDeliveryChannelsExceededException = {
  readonly message?: string;
};

export const MaxNumberOfDeliveryChannelsExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type NoSuchBucketException = { readonly message?: string };

export const NoSuchBucketException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutEvaluationsRequest = {
  readonly Evaluations?: globalThis.ReadonlyArray<Evaluation>;
  readonly ResultToken: string;
  readonly TestMode?: boolean;
};

export const PutEvaluationsRequest = Schema.Struct({
  Evaluations: Schema.optionalKey(
    Schema.Array(Evaluation)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  ResultToken: Schema.String,
  TestMode: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type PutEvaluationsResponse = {
  readonly FailedEvaluations?: globalThis.ReadonlyArray<Evaluation>;
};

export const PutEvaluationsResponse = Schema.Struct({
  FailedEvaluations: Schema.optionalKey(
    Schema.Array(Evaluation)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type InvalidResultTokenException = { readonly message?: string };

export const InvalidResultTokenException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutExternalEvaluationRequest = {
  readonly ConfigRuleName: string;
  readonly ExternalEvaluation: ExternalEvaluation;
};

export const PutExternalEvaluationRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ExternalEvaluation: ExternalEvaluation,
});

export type PutOrganizationConfigRuleRequest = {
  readonly OrganizationConfigRuleName: string;
  readonly OrganizationManagedRuleMetadata?: OrganizationManagedRuleMetadata;
  readonly OrganizationCustomRuleMetadata?: OrganizationCustomRuleMetadata;
  readonly ExcludedAccounts?: globalThis.ReadonlyArray<string>;
  readonly OrganizationCustomPolicyRuleMetadata?: OrganizationCustomPolicyRuleMetadata;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutOrganizationConfigRuleRequest = Schema.Struct({
  OrganizationConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[A-Za-z0-9-_]+$" },
      ),
    ),
  OrganizationManagedRuleMetadata: Schema.optionalKey(
    OrganizationManagedRuleMetadata,
  ),
  OrganizationCustomRuleMetadata: Schema.optionalKey(
    OrganizationCustomRuleMetadata,
  ),
  ExcludedAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  OrganizationCustomPolicyRuleMetadata: Schema.optionalKey(
    OrganizationCustomPolicyRuleMetadata,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutOrganizationConfigRuleResponse = {
  readonly OrganizationConfigRuleArn?: string;
};

export const PutOrganizationConfigRuleResponse = Schema.Struct({
  OrganizationConfigRuleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type MaxNumberOfOrganizationConfigRulesExceededException = {
  readonly message?: string;
};

export const MaxNumberOfOrganizationConfigRulesExceededException =
  Schema.Struct({ message: Schema.optionalKey(Schema.String) });

export type PutOrganizationConformancePackRequest = {
  readonly OrganizationConformancePackName: string;
  readonly TemplateS3Uri?: string;
  readonly TemplateBody?: string;
  readonly DeliveryS3Bucket?: string;
  readonly DeliveryS3KeyPrefix?: string;
  readonly ConformancePackInputParameters?: globalThis.ReadonlyArray<ConformancePackInputParameter>;
  readonly ExcludedAccounts?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutOrganizationConformancePackRequest = Schema.Struct({
  OrganizationConformancePackName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z][-a-zA-Z0-9]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z][-a-zA-Z0-9]*$",
      }),
    ),
  TemplateS3Uri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^s3:\\/\\/", "u")).annotate({
          expected: "a string matching the RegExp ^s3:\\/\\/",
        }),
      ),
  ),
  TemplateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(51200).annotate({
        expected: "a string with at most 51200 code points",
      }),
    ),
  ),
  DeliveryS3Bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
  ),
  DeliveryS3KeyPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ConformancePackInputParameters: Schema.optionalKey(
    Schema.Array(ConformancePackInputParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(60).annotate({
          expected: "a value with a length of at most 60",
        }),
      ),
  ),
  ExcludedAccounts: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutOrganizationConformancePackResponse = {
  readonly OrganizationConformancePackArn?: string;
};

export const PutOrganizationConformancePackResponse = Schema.Struct({
  OrganizationConformancePackArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type MaxNumberOfOrganizationConformancePacksExceededException = {
  readonly message?: string;
};

export const MaxNumberOfOrganizationConformancePacksExceededException =
  Schema.Struct({ message: Schema.optionalKey(Schema.String) });

export type OrganizationConformancePackTemplateValidationException = {
  readonly message?: string;
};

export const OrganizationConformancePackTemplateValidationException =
  Schema.Struct({ message: Schema.optionalKey(Schema.String) });

export type PutRemediationConfigurationsRequest = {
  readonly RemediationConfigurations: globalThis.ReadonlyArray<RemediationConfiguration>;
};

export const PutRemediationConfigurationsRequest = Schema.Struct({
  RemediationConfigurations: Schema.Array(RemediationConfiguration)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(25).annotate({
        expected: "a value with a length of at most 25",
      }),
    ),
});

export type PutRemediationConfigurationsResponse = {
  readonly FailedBatches?: globalThis.ReadonlyArray<FailedRemediationBatch>;
};

export const PutRemediationConfigurationsResponse = Schema.Struct({
  FailedBatches: Schema.optionalKey(Schema.Array(FailedRemediationBatch)),
});

export type PutRemediationExceptionsRequest = {
  readonly ConfigRuleName: string;
  readonly ResourceKeys: globalThis.ReadonlyArray<RemediationExceptionResourceKey>;
  readonly Message?: string;
  readonly ExpirationTime?: number;
};

export const PutRemediationExceptionsRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceKeys: Schema.Array(RemediationExceptionResourceKey)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  Message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  ExpirationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type PutRemediationExceptionsResponse = {
  readonly FailedBatches?: globalThis.ReadonlyArray<FailedRemediationExceptionBatch>;
};

export const PutRemediationExceptionsResponse = Schema.Struct({
  FailedBatches: Schema.optionalKey(
    Schema.Array(FailedRemediationExceptionBatch),
  ),
});

export type PutResourceConfigRequest = {
  readonly ResourceType: string;
  readonly SchemaVersionId: string;
  readonly ResourceId: string;
  readonly ResourceName?: string;
  readonly Configuration: string;
  readonly Tags?: Tags;
};

export const PutResourceConfigRequest = Schema.Struct({
  ResourceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(196).annotate({
      expected: "a string with at most 196 code points",
    }),
  ),
  SchemaVersionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[A-Za-z0-9-]+$",
      }),
    ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(768).annotate({
      expected: "a string with at most 768 code points",
    }),
  ),
  ResourceName: Schema.optionalKey(Schema.String),
  Configuration: Schema.String,
  Tags: Schema.optionalKey(Tags),
});

export type MaxActiveResourcesExceededException = { readonly message?: string };

export const MaxActiveResourcesExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutRetentionConfigurationRequest = {
  readonly RetentionPeriodInDays: number;
};

export const PutRetentionConfigurationRequest = Schema.Struct({
  RetentionPeriodInDays: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(2557).annotate({
        expected: "a value less than or equal to 2557",
      }),
    ),
});

export type PutRetentionConfigurationResponse = {
  readonly RetentionConfiguration?: RetentionConfiguration;
};

export const PutRetentionConfigurationResponse = Schema.Struct({
  RetentionConfiguration: Schema.optionalKey(RetentionConfiguration),
});

export type MaxNumberOfRetentionConfigurationsExceededException = {
  readonly message?: string;
};

export const MaxNumberOfRetentionConfigurationsExceededException =
  Schema.Struct({ message: Schema.optionalKey(Schema.String) });

export type PutServiceLinkedConfigurationRecorderRequest = {
  readonly ServicePrincipal: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutServiceLinkedConfigurationRecorderRequest = Schema.Struct({
  ServicePrincipal: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w+=,.@-]+$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutServiceLinkedConfigurationRecorderResponse = {
  readonly Arn?: string;
  readonly Name?: string;
};

export const PutServiceLinkedConfigurationRecorderResponse = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type PutStoredQueryRequest = {
  readonly StoredQuery: StoredQuery;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutStoredQueryRequest = Schema.Struct({
  StoredQuery: StoredQuery,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type PutStoredQueryResponse = { readonly QueryArn?: string };

export const PutStoredQueryResponse = Schema.Struct({
  QueryArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z\\-]*:config:[a-z\\-\\d]+:\\d+:stored-query\\/[a-zA-Z0-9-_]+\\/query-[a-zA-Z\\d_/-]+$",
        }),
      ),
  ),
});

export type ResourceConcurrentModificationException = {
  readonly message?: string;
};

export const ResourceConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTagsException = { readonly message?: string };

export const TooManyTagsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutThirdPartyServiceLinkedConfigurationRecorderRequest = {
  readonly ServicePrincipal: string;
  readonly ConnectorArn: string;
  readonly ScopeConfiguration: ScopeConfiguration;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const PutThirdPartyServiceLinkedConfigurationRecorderRequest =
  Schema.Struct({
    ServicePrincipal: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\w+=,.@-]+$" },
        ),
      ),
    ConnectorArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
    ScopeConfiguration: ScopeConfiguration,
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
    ),
  });

export type PutThirdPartyServiceLinkedConfigurationRecorderResponse = {
  readonly Arn: string;
  readonly Name: string;
};

export const PutThirdPartyServiceLinkedConfigurationRecorderResponse =
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    ),
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  });

export type SelectAggregateResourceConfigRequest = {
  readonly Expression: string;
  readonly ConfigurationAggregatorName: string;
  readonly Limit?: number;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const SelectAggregateResourceConfigRequest = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
  ConfigurationAggregatorName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w\\-]+$",
      }),
    ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type SelectAggregateResourceConfigResponse = {
  readonly Results?: globalThis.ReadonlyArray<string>;
  readonly QueryInfo?: QueryInfo;
  readonly NextToken?: string;
};

export const SelectAggregateResourceConfigResponse = Schema.Struct({
  Results: Schema.optionalKey(Schema.Array(Schema.String)),
  QueryInfo: Schema.optionalKey(QueryInfo),
  NextToken: Schema.optionalKey(Schema.String),
});

export type InvalidExpressionException = { readonly message?: string };

export const InvalidExpressionException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type SelectResourceConfigRequest = {
  readonly Expression: string;
  readonly Limit?: number;
  readonly NextToken?: string;
};

export const SelectResourceConfigRequest = Schema.Struct({
  Expression: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type SelectResourceConfigResponse = {
  readonly Results?: globalThis.ReadonlyArray<string>;
  readonly QueryInfo?: QueryInfo;
  readonly NextToken?: string;
};

export const SelectResourceConfigResponse = Schema.Struct({
  Results: Schema.optionalKey(Schema.Array(Schema.String)),
  QueryInfo: Schema.optionalKey(QueryInfo),
  NextToken: Schema.optionalKey(Schema.String),
});

export type StartConfigRulesEvaluationRequest = {
  readonly ConfigRuleNames?: globalThis.ReadonlyArray<string>;
};

export const StartConfigRulesEvaluationRequest = Schema.Struct({
  ConfigRuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
            expected: "a string matching the RegExp \\S",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(25).annotate({
          expected: "a value with a length of at most 25",
        }),
      ),
  ),
});

export type StartConfigurationRecorderRequest = {
  readonly ConfigurationRecorderName: string;
};

export const StartConfigurationRecorderRequest = Schema.Struct({
  ConfigurationRecorderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type NoAvailableDeliveryChannelException = { readonly message?: string };

export const NoAvailableDeliveryChannelException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartRemediationExecutionRequest = {
  readonly ConfigRuleName: string;
  readonly ResourceKeys: globalThis.ReadonlyArray<ResourceKey>;
};

export const StartRemediationExecutionRequest = Schema.Struct({
  ConfigRuleName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("\\S", "u")).annotate({
        expected: "a string matching the RegExp \\S",
      }),
    ),
  ResourceKeys: Schema.Array(ResourceKey)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type StartRemediationExecutionResponse = {
  readonly FailureMessage?: string;
  readonly FailedItems?: globalThis.ReadonlyArray<ResourceKey>;
};

export const StartRemediationExecutionResponse = Schema.Struct({
  FailureMessage: Schema.optionalKey(Schema.String),
  FailedItems: Schema.optionalKey(
    Schema.Array(ResourceKey)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
});

export type StartResourceEvaluationRequest = {
  readonly ResourceDetails: ResourceDetails;
  readonly EvaluationContext?: EvaluationContext;
  readonly EvaluationMode: EvaluationMode;
  readonly EvaluationTimeout?: number;
  readonly ClientToken?: string;
};

export const StartResourceEvaluationRequest = Schema.Struct({
  ResourceDetails: ResourceDetails,
  EvaluationContext: Schema.optionalKey(EvaluationContext),
  EvaluationMode: EvaluationMode,
  EvaluationTimeout: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(3600).annotate({
          expected: "a value less than or equal to 3600",
        }),
      ),
  ),
  ClientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(64).annotate({
        expected: "a string with at least 64 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type StartResourceEvaluationResponse = {
  readonly ResourceEvaluationId?: string;
};

export const StartResourceEvaluationResponse = Schema.Struct({
  ResourceEvaluationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type IdempotentParameterMismatch = { readonly message?: string };

export const IdempotentParameterMismatch = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StopConfigurationRecorderRequest = {
  readonly ConfigurationRecorderName: string;
};

export const StopConfigurationRecorderRequest = Schema.Struct({
  ConfigurationRecorderName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
  ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});
