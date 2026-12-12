export const awsSdkPackage = "@nomoss/aws";
export const awsSdkDirectory = "providers/aws/sdk";
export const awsClientCoreDirectory = `${awsSdkDirectory}/client-core`;
export const awsClientDirectory = `${awsSdkDirectory}/generated/clients`;
export const awsClientEntryModule = "client";

export const awsCredentialClients = [
  { service: "signin", serviceId: "com.amazonaws.signin#Signin" },
  { service: "sso", serviceId: "com.amazonaws.sso#SWBPortalService" },
  { service: "sso-oidc", serviceId: "com.amazonaws.ssooidc#AWSSSOOIDCService" },
  {
    service: "sts",
    serviceId: "com.amazonaws.sts#AWSSecurityTokenServiceV20110615",
  },
];

interface AwsServiceClient {
  readonly service: string;
  readonly serviceId: string;
  readonly separateServiceDefinition?: true;
}

export const awsServiceClients: ReadonlyArray<AwsServiceClient> = [
  ...awsCredentialClients,
  { service: "acm", serviceId: "com.amazonaws.acm#CertificateManager" },
  {
    service: "cloudfront",
    serviceId: "com.amazonaws.cloudfront#Cloudfront2020_05_31",
    separateServiceDefinition: true,
  },
  { service: "ec2", serviceId: "com.amazonaws.ec2#AmazonEC2" },
  {
    service: "auto-scaling",
    serviceId: "com.amazonaws.autoscaling#AutoScaling_2011_01_01",
  },
  {
    service: "cognito-identity",
    serviceId: "com.amazonaws.cognitoidentity#AWSCognitoIdentityService",
  },
  {
    service: "ecs",
    serviceId: "com.amazonaws.ecs#AmazonEC2ContainerServiceV20141113",
  },
  {
    service: "kms",
    serviceId: "com.amazonaws.kms#TrentService",
  },
  {
    service: "scheduler",
    serviceId: "com.amazonaws.scheduler#AWSChronosService",
  },
  {
    service: "cloudwatch",
    serviceId: "com.amazonaws.cloudwatch#GraniteServiceVersion20100801",
  },
  {
    service: "kinesis",
    serviceId: "com.amazonaws.kinesis#Kinesis_20131202",
  },
  {
    service: "dynamodb",
    serviceId: "com.amazonaws.dynamodb#DynamoDB_20120810",
  },
  { service: "rds", serviceId: "com.amazonaws.rds#AmazonRDSv19" },
  {
    service: "s3",
    serviceId: "com.amazonaws.s3#AmazonS3",
    separateServiceDefinition: true,
  },
  {
    service: "s3-control",
    serviceId: "com.amazonaws.s3control#AWSS3ControlServiceV20180820",
    separateServiceDefinition: true,
  },
  { service: "s3tables", serviceId: "com.amazonaws.s3tables#S3TableBuckets" },
  {
    service: "iam",
    serviceId: "com.amazonaws.iam#AWSIdentityManagementV20100508",
  },
  { service: "sqs", serviceId: "com.amazonaws.sqs#AmazonSQS" },
  {
    service: "sns",
    serviceId: "com.amazonaws.sns#AmazonSimpleNotificationService",
  },
  { service: "lambda", serviceId: "com.amazonaws.lambda#AWSGirApiService" },
  {
    service: "apigateway",
    serviceId: "com.amazonaws.apigateway#BackplaneControlService",
  },
  {
    service: "apigatewayv2",
    serviceId: "com.amazonaws.apigatewayv2#ApiGatewayV2",
  },
  {
    service: "appsync",
    serviceId: "com.amazonaws.appsync#AWSDeepdishControlPlaneService",
  },
  {
    service: "schemas",
    serviceId: "com.amazonaws.schemas#schemas",
  },
  {
    service: "cloudcontrol",
    serviceId: "com.amazonaws.cloudcontrol#CloudApiService",
  },
  { service: "sfn", serviceId: "com.amazonaws.sfn#AWSStepFunctions" },
  { service: "ssm", serviceId: "com.amazonaws.ssm#AmazonSSM" },
  {
    service: "elastic-load-balancing-v2",
    serviceId: "com.amazonaws.elasticloadbalancingv2#ElasticLoadBalancing_v10",
  },
  { service: "pipes", serviceId: "com.amazonaws.pipes#Pipes" },
  {
    service: "direct-connect",
    serviceId: "com.amazonaws.directconnect#OvertureService",
  },
  { service: "shield", serviceId: "com.amazonaws.shield#AWSShield_20160616" },
  {
    service: "efs",
    serviceId: "com.amazonaws.efs#MagnolioAPIService_v20150201",
  },
  {
    service: "fsx",
    serviceId: "com.amazonaws.fsx#AWSSimbaAPIService_v20180301",
  },
  {
    service: "datasync",
    serviceId: "com.amazonaws.datasync#FmrsService",
  },
  {
    service: "storage-gateway",
    serviceId: "com.amazonaws.storagegateway#StorageGateway_20130630",
  },
  {
    service: "account",
    serviceId: "com.amazonaws.account#Account",
  },
  {
    service: "identitystore",
    serviceId: "com.amazonaws.identitystore#AWSIdentityStore",
  },
  {
    service: "route53resolver",
    serviceId: "com.amazonaws.route53resolver#Route53Resolver",
  },
  {
    service: "wafv2",
    serviceId: "com.amazonaws.wafv2#AWSWAF_20190729",
  },
  {
    service: "eks",
    serviceId: "com.amazonaws.eks#AWSWesleyFrontend",
  },
  {
    service: "cloudformation",
    serviceId: "com.amazonaws.cloudformation#CloudFormation",
  },
  {
    service: "codebuild",
    serviceId: "com.amazonaws.codebuild#CodeBuild_20161006",
  },
  {
    service: "codedeploy",
    serviceId: "com.amazonaws.codedeploy#CodeDeploy_20141006",
  },
  {
    service: "codepipeline",
    serviceId: "com.amazonaws.codepipeline#CodePipeline_20150709",
  },
  {
    service: "route-53",
    serviceId: "com.amazonaws.route53#AWSDnsV20130401",
    separateServiceDefinition: true,
  },
  {
    service: "route-53-domains",
    serviceId: "com.amazonaws.route53domains#Route53Domains_v20140515",
  },
  { service: "ram", serviceId: "com.amazonaws.ram#AmazonResourceSharing" },
  {
    service: "cloudtrail",
    serviceId: "com.amazonaws.cloudtrail#CloudTrail_20131101",
  },
  {
    service: "organizations",
    serviceId: "com.amazonaws.organizations#AWSOrganizationsV20161128",
  },
  {
    service: "config-service",
    serviceId: "com.amazonaws.configservice#StarlingDoveService",
  },
  {
    service: "backup",
    serviceId: "com.amazonaws.backup#CryoControllerUserManager",
  },
  {
    service: "sso-admin",
    serviceId: "com.amazonaws.ssoadmin#SWBExternalService",
  },
  {
    service: "application-auto-scaling",
    serviceId: "com.amazonaws.applicationautoscaling#AnyScaleFrontendService",
  },
  {
    service: "cloudwatch-logs",
    serviceId: "com.amazonaws.cloudwatchlogs#Logs_20140328",
  },
  {
    service: "cognito-identity-provider",
    serviceId:
      "com.amazonaws.cognitoidentityprovider#AWSCognitoIdentityProviderService",
  },
  {
    service: "ecr",
    serviceId: "com.amazonaws.ecr#AmazonEC2ContainerRegistry_V20150921",
  },
  {
    service: "eventbridge",
    serviceId: "com.amazonaws.eventbridge#AWSEvents",
  },
  {
    service: "secrets-manager",
    serviceId: "com.amazonaws.secretsmanager#secretsmanager",
  },
  {
    service: "accessanalyzer",
    serviceId: "com.amazonaws.accessanalyzer#AccessAnalyzer",
  },
  {
    service: "acm-pca",
    serviceId: "com.amazonaws.acmpca#ACMPrivateCA",
  },
  {
    service: "appconfig",
    serviceId: "com.amazonaws.appconfig#AmazonAppConfig",
  },
  {
    service: "appconfigdata",
    serviceId: "com.amazonaws.appconfigdata#AppConfigData",
  },
  {
    service: "athena",
    serviceId: "com.amazonaws.athena#AmazonAthena",
  },
  {
    service: "batch",
    serviceId: "com.amazonaws.batch#AWSBatchV20160810",
  },
  {
    service: "budgets",
    serviceId: "com.amazonaws.budgets#AWSBudgetServiceGateway",
  },
  {
    service: "codeartifact",
    serviceId: "com.amazonaws.codeartifact#CodeArtifactControlPlaneService",
  },
  {
    service: "codeconnections",
    serviceId: "com.amazonaws.codeconnections#CodeConnections_20231201",
  },
  {
    service: "compute-optimizer",
    serviceId: "com.amazonaws.computeoptimizer#ComputeOptimizerService",
  },
  {
    service: "cost-and-usage-report-service",
    serviceId:
      "com.amazonaws.costandusagereportservice#AWSOrigamiServiceGatewayService",
  },
  {
    service: "cost-explorer",
    serviceId: "com.amazonaws.costexplorer#AWSInsightsIndexService",
  },
  {
    service: "cost-optimization-hub",
    serviceId: "com.amazonaws.costoptimizationhub#CostOptimizationHubService",
  },
  {
    service: "docdb",
    serviceId: "com.amazonaws.docdb#AmazonRDSv19",
  },
  {
    service: "dynamodb-streams",
    serviceId: "com.amazonaws.dynamodbstreams#DynamoDBStreams_20120810",
  },
  {
    service: "ecr-public",
    serviceId: "com.amazonaws.ecrpublic#SpencerFrontendService",
  },
  {
    service: "elasticache",
    serviceId: "com.amazonaws.elasticache#AmazonElastiCacheV9",
  },
  {
    service: "firehose",
    serviceId: "com.amazonaws.firehose#Firehose_20150804",
  },
  {
    service: "global-accelerator",
    serviceId: "com.amazonaws.globalaccelerator#GlobalAccelerator_V20180706",
  },
  {
    service: "glue",
    serviceId: "com.amazonaws.glue#AWSGlue",
  },
  {
    service: "guardduty",
    serviceId: "com.amazonaws.guardduty#GuardDutyAPIService",
  },
  {
    service: "inspector2",
    serviceId: "com.amazonaws.inspector2#Inspector2",
  },
  {
    service: "kafka",
    serviceId: "com.amazonaws.kafka#Kafka",
  },
  {
    service: "kafkaconnect",
    serviceId: "com.amazonaws.kafkaconnect#KafkaConnect",
  },
  {
    service: "macie2",
    serviceId: "com.amazonaws.macie2#Macie2",
  },
  {
    service: "network-firewall",
    serviceId: "com.amazonaws.networkfirewall#NetworkFirewall_20201112",
  },
  {
    service: "opensearch",
    serviceId: "com.amazonaws.opensearch#AmazonOpenSearchService",
  },
  {
    service: "opensearchserverless",
    serviceId: "com.amazonaws.opensearchserverless#OpenSearchServerless",
  },
  {
    service: "rds-data",
    serviceId: "com.amazonaws.rdsdata#RdsDataService",
  },
  {
    service: "redshift",
    serviceId: "com.amazonaws.redshift#RedshiftServiceVersion20121201",
  },
  {
    service: "redshift-data",
    serviceId: "com.amazonaws.redshiftdata#RedshiftData",
  },
  {
    service: "redshift-serverless",
    serviceId: "com.amazonaws.redshiftserverless#RedshiftServerless",
  },
  {
    service: "resource-explorer-2",
    serviceId: "com.amazonaws.resourceexplorer2#ResourceExplorer",
  },
  {
    service: "resource-groups",
    serviceId: "com.amazonaws.resourcegroups#Ardi",
  },
  {
    service: "resource-groups-tagging-api",
    serviceId:
      "com.amazonaws.resourcegroupstaggingapi#ResourceGroupsTaggingAPI_20170126",
  },
  {
    service: "savingsplans",
    serviceId: "com.amazonaws.savingsplans#AWSSavingsPlan",
  },
  {
    service: "securityhub",
    serviceId: "com.amazonaws.securityhub#SecurityHubAPIService",
  },
  {
    service: "service-quotas",
    serviceId: "com.amazonaws.servicequotas#ServiceQuotasV20190624",
  },
  {
    service: "transfer",
    serviceId: "com.amazonaws.transfer#TransferService",
  },
  {
    service: "xray",
    serviceId: "com.amazonaws.xray#AWSXRay",
  },
  {
    service: "sesv2",
    serviceId: "com.amazonaws.sesv2#SimpleEmailService_v2",
  },
  {
    service: "bedrock-runtime",
    serviceId: "com.amazonaws.bedrockruntime#AmazonBedrockFrontendService",
  },
  {
    service: "amp",
    serviceId: "com.amazonaws.amp#AmazonPrometheusService",
  },
  {
    service: "appflow",
    serviceId: "com.amazonaws.appflow#SandstoneConfigurationServiceLambda",
  },
  {
    service: "apprunner",
    serviceId: "com.amazonaws.apprunner#AppRunner",
  },
  {
    service: "arc-zonal-shift",
    serviceId: "com.amazonaws.arczonalshift#PercDataPlane",
  },
  {
    service: "artifact",
    serviceId: "com.amazonaws.artifact#Artifact",
  },
  {
    service: "aws-signer",
    serviceId: "com.amazonaws.signer#WallabyService",
  },
  {
    service: "backup-gateway",
    serviceId: "com.amazonaws.backupgateway#BackupOnPremises_v20210101",
  },
  {
    service: "bedrock",
    serviceId: "com.amazonaws.bedrock#AmazonBedrockControlPlaneService",
  },
  {
    service: "bedrock-agent",
    serviceId: "com.amazonaws.bedrockagent#AmazonBedrockAgentBuildTimeLambda",
  },
  {
    service: "billing",
    serviceId: "com.amazonaws.billing#AWSBilling",
  },
  {
    service: "billingconductor",
    serviceId: "com.amazonaws.billingconductor#AWSBillingConductor",
  },
  {
    service: "cloud9",
    serviceId: "com.amazonaws.cloud9#AWSCloud9WorkspaceManagementService",
  },
  {
    service: "cloudfront-keyvaluestore",
    serviceId: "com.amazonaws.cloudfrontkeyvaluestore#CloudFrontKeyValueStore",
  },
  {
    service: "cloudhsm-v2",
    serviceId: "com.amazonaws.cloudhsmv2#BaldrApiService",
  },
  {
    service: "cloudsearch",
    serviceId: "com.amazonaws.cloudsearch#A9SearchCloudConfigService2013",
  },
  {
    service: "cloudtrail-data",
    serviceId: "com.amazonaws.cloudtraildata#CloudTrailDataService",
  },
  {
    service: "codecommit",
    serviceId: "com.amazonaws.codecommit#CodeCommit_20150413",
  },
  {
    service: "codestar-notifications",
    serviceId:
      "com.amazonaws.codestarnotifications#CodeStarNotifications_20191015",
  },
  {
    service: "comprehend",
    serviceId: "com.amazonaws.comprehend#Comprehend_20171127",
  },
  {
    service: "controlcatalog",
    serviceId: "com.amazonaws.controlcatalog#ControlCatalog",
  },
  {
    service: "controltower",
    serviceId: "com.amazonaws.controltower#AWSControlTowerApis",
  },
  {
    service: "database-migration-service",
    serviceId: "com.amazonaws.databasemigrationservice#AmazonDMSv20160101",
  },
  {
    service: "databrew",
    serviceId: "com.amazonaws.databrew#AWSGlueDataBrew",
  },
  {
    service: "datazone",
    serviceId: "com.amazonaws.datazone#DataZone",
  },
  {
    service: "dax",
    serviceId: "com.amazonaws.dax#AmazonDAXV3",
  },
  {
    service: "detective",
    serviceId: "com.amazonaws.detective#AmazonDetective",
  },
  {
    service: "device-farm",
    serviceId: "com.amazonaws.devicefarm#DeviceFarm_20150623",
  },
  {
    service: "devops-guru",
    serviceId: "com.amazonaws.devopsguru#CapstoneControlPlaneService",
  },
  {
    service: "directory-service-data",
    serviceId: "com.amazonaws.directoryservicedata#DirectoryServiceData",
  },
  {
    service: "docdb-elastic",
    serviceId: "com.amazonaws.docdbelastic#ChimeraDbLionfishServiceLambda",
  },
  {
    service: "drs",
    serviceId: "com.amazonaws.drs#ElasticDisasterRecoveryService",
  },
  {
    service: "dsql",
    serviceId: "com.amazonaws.dsql#DSQL",
  },
  {
    service: "ebs",
    serviceId: "com.amazonaws.ebs#Ebs",
  },
  {
    service: "ec2-instance-connect",
    serviceId: "com.amazonaws.ec2instanceconnect#AWSEC2InstanceConnectService",
  },
  {
    service: "eks-auth",
    serviceId: "com.amazonaws.eksauth#EKSAuthFrontend",
  },
  {
    service: "elastic-beanstalk",
    serviceId: "com.amazonaws.elasticbeanstalk#AWSElasticBeanstalkService",
  },
  {
    service: "elastic-load-balancing",
    serviceId: "com.amazonaws.elasticloadbalancing#ElasticLoadBalancing_v7",
  },
  {
    service: "emr",
    serviceId: "com.amazonaws.emr#ElasticMapReduce",
  },
  {
    service: "emr-containers",
    serviceId: "com.amazonaws.emrcontainers#AwsChicagoWebService",
  },
  {
    service: "emr-serverless",
    serviceId: "com.amazonaws.emrserverless#AwsToledoWebService",
  },
  {
    service: "evs",
    serviceId: "com.amazonaws.evs#AmazonElasticVMwareService",
  },
  {
    service: "fis",
    serviceId: "com.amazonaws.fis#FaultInjectionSimulator",
  },
  {
    service: "freetier",
    serviceId: "com.amazonaws.freetier#AWSFreeTierService",
  },
  {
    service: "grafana",
    serviceId: "com.amazonaws.grafana#AWSGrafanaControlPlane",
  },
  {
    service: "iam-toolbox",
    serviceId: "com.amazonaws.iamtoolbox#AuthRequestService",
  },
  {
    service: "imagebuilder",
    serviceId: "com.amazonaws.imagebuilder#imagebuilder",
  },
  {
    service: "inspector-scan",
    serviceId: "com.amazonaws.inspectorscan#InspectorScan",
  },
  {
    service: "internetmonitor",
    serviceId: "com.amazonaws.internetmonitor#InternetMonitor20210603",
  },
  {
    service: "kendra",
    serviceId: "com.amazonaws.kendra#AWSKendraFrontendService",
  },
  {
    service: "kendra-ranking",
    serviceId: "com.amazonaws.kendraranking#AWSKendraRerankingFrontendService",
  },
  {
    service: "keyspaces",
    serviceId: "com.amazonaws.keyspaces#KeyspacesService",
  },
  {
    service: "kinesis-analytics-v2",
    serviceId: "com.amazonaws.kinesisanalyticsv2#KinesisAnalytics_20180523",
  },
  {
    service: "launch-wizard",
    serviceId: "com.amazonaws.launchwizard#LaunchWizard",
  },
  {
    service: "lightsail",
    serviceId: "com.amazonaws.lightsail#Lightsail_20161128",
  },
  {
    service: "memorydb",
    serviceId: "com.amazonaws.memorydb#AmazonMemoryDB",
  },
  {
    service: "mgn",
    serviceId: "com.amazonaws.mgn#ApplicationMigrationService",
  },
  {
    service: "mq",
    serviceId: "com.amazonaws.mq#mq",
  },
  {
    service: "mwaa",
    serviceId: "com.amazonaws.mwaa#AmazonMWAA",
  },
  {
    service: "neptune",
    serviceId: "com.amazonaws.neptune#AmazonRDSv19",
  },
  {
    service: "neptunedata",
    serviceId: "com.amazonaws.neptunedata#AmazonNeptuneDataplane",
  },
  {
    service: "networkflowmonitor",
    serviceId: "com.amazonaws.networkflowmonitor#NetworkFlowMonitor",
  },
  {
    service: "networkmanager",
    serviceId: "com.amazonaws.networkmanager#NetworkManager",
  },
  {
    service: "networkmonitor",
    serviceId: "com.amazonaws.networkmonitor#NetworkMonitor",
  },
  {
    service: "notifications",
    serviceId: "com.amazonaws.notifications#Notifications",
  },
  {
    service: "oam",
    serviceId: "com.amazonaws.oam#oamservice",
  },
  {
    service: "observabilityadmin",
    serviceId: "com.amazonaws.observabilityadmin#ObservabilityAdmin",
  },
  {
    service: "osis",
    serviceId: "com.amazonaws.osis#AmazonOpenSearchIngestionService",
  },
  {
    service: "outposts",
    serviceId: "com.amazonaws.outposts#OutpostsOlafService",
  },
  {
    service: "pcs",
    serviceId: "com.amazonaws.pcs#AWSParallelComputingService",
  },
  {
    service: "pricing",
    serviceId: "com.amazonaws.pricing#AWSPriceListService",
  },
  {
    service: "proton",
    serviceId: "com.amazonaws.proton#AwsProton20200720",
  },
  {
    service: "rekognition",
    serviceId: "com.amazonaws.rekognition#RekognitionService",
  },
  {
    service: "rolesanywhere",
    serviceId: "com.amazonaws.rolesanywhere#RolesAnywhere",
  },
  {
    service: "route53-recovery-cluster",
    serviceId: "com.amazonaws.route53recoverycluster#ToggleCustomerAPI",
  },
  {
    service: "route53-recovery-control-config",
    serviceId:
      "com.amazonaws.route53recoverycontrolconfig#Route53RecoveryControlConfig",
  },
  {
    service: "route53profiles",
    serviceId: "com.amazonaws.route53profiles#Route53Profiles",
  },
  {
    service: "s3outposts",
    serviceId: "com.amazonaws.s3outposts#S3Outposts",
  },
  {
    service: "s3vectors",
    serviceId: "com.amazonaws.s3vectors#S3Vectors",
  },
  {
    service: "securitylake",
    serviceId: "com.amazonaws.securitylake#SecurityLake",
  },
  {
    service: "serverlessapplicationrepository",
    serviceId:
      "com.amazonaws.serverlessapplicationrepository#ServerlessApplicationRepository",
  },
  {
    service: "service-catalog",
    serviceId: "com.amazonaws.servicecatalog#AWS242ServiceCatalogService",
  },
  {
    service: "service-catalog-appregistry",
    serviceId: "com.amazonaws.servicecatalogappregistry#AWS242AppRegistry",
  },
  {
    service: "servicediscovery",
    serviceId: "com.amazonaws.servicediscovery#Route53AutoNaming_v20170314",
  },
  {
    service: "ses",
    serviceId: "com.amazonaws.ses#SimpleEmailService",
  },
  {
    service: "ssm-contacts",
    serviceId: "com.amazonaws.ssmcontacts#SSMContacts",
  },
  {
    service: "ssm-incidents",
    serviceId: "com.amazonaws.ssmincidents#SSMIncidents",
  },
  {
    service: "ssm-quicksetup",
    serviceId: "com.amazonaws.ssmquicksetup#QuickSetup",
  },
  {
    service: "support",
    serviceId: "com.amazonaws.support#AWSSupport_20130415",
  },
  {
    service: "support-app",
    serviceId: "com.amazonaws.supportapp#SupportApp",
  },
  {
    service: "swf",
    serviceId: "com.amazonaws.swf#SimpleWorkflowService",
  },
  {
    service: "synthetics",
    serviceId: "com.amazonaws.synthetics#Synthetics",
  },
  {
    service: "textract",
    serviceId: "com.amazonaws.textract#Textract",
  },
  {
    service: "timestream-query",
    serviceId: "com.amazonaws.timestreamquery#Timestream_20181101",
  },
  {
    service: "timestream-write",
    serviceId: "com.amazonaws.timestreamwrite#Timestream_20181101",
  },
  {
    service: "transcribe",
    serviceId: "com.amazonaws.transcribe#Transcribe",
  },
  {
    service: "trustedadvisor",
    serviceId: "com.amazonaws.trustedadvisor#TrustedAdvisor",
  },
  {
    service: "verifiedpermissions",
    serviceId: "com.amazonaws.verifiedpermissions#VerifiedPermissions",
  },
  {
    service: "vpc-lattice",
    serviceId: "com.amazonaws.vpclattice#MercuryControlPlane",
  },
  {
    service: "wellarchitected",
    serviceId: "com.amazonaws.wellarchitected#WellArchitectedApiServiceLambda",
  },
  {
    service: "auditmanager",
    serviceId: "com.amazonaws.auditmanager#BedrockAssessmentManagerLambda",
  },
  {
    service: "directory-service",
    serviceId: "com.amazonaws.directoryservice#DirectoryService_20150416",
  },
  {
    service: "dlm",
    serviceId: "com.amazonaws.dlm#dlm_20180112",
  },
  {
    service: "quicksight",
    serviceId: "com.amazonaws.quicksight#QuickSight_20180401",
  },
  {
    service: "rbin",
    serviceId: "com.amazonaws.rbin#AmazonRecycleBin",
  },
  {
    service: "route53-recovery-readiness",
    serviceId:
      "com.amazonaws.route53recoveryreadiness#Route53RecoveryReadiness",
  },
  {
    service: "timestream-influxdb",
    serviceId: "com.amazonaws.timestreaminfluxdb#AmazonTimestreamInfluxDB",
  },
  {
    service: "codecatalyst",
    serviceId: "com.amazonaws.codecatalyst#CodeCatalyst",
  },
  {
    service: "dataexchange",
    serviceId: "com.amazonaws.dataexchange#DataExchange",
  },
  {
    service: "agent-registry-control",
    serviceId: "com.amazonaws.agentregistrycontrol#AgentRegistryControl",
  },
  {
    service: "agent-registry",
    serviceId: "com.amazonaws.agentregistry#AgentRegistry",
  },
  {
    service: "aiops",
    serviceId: "com.amazonaws.aiops#AIOps",
  },
  {
    service: "apigatewaymanagementapi",
    serviceId: "com.amazonaws.apigatewaymanagementapi#ApiGatewayManagementApi",
  },
  {
    service: "application-signals",
    serviceId: "com.amazonaws.applicationsignals#ApplicationSignals",
  },
  {
    service: "arc-region-switch",
    serviceId: "com.amazonaws.arcregionswitch#ArcRegionSwitch",
  },
  {
    service: "backupsearch",
    serviceId: "com.amazonaws.backupsearch#CryoBackupSearchService",
  },
  {
    service: "bcm-dashboards",
    serviceId: "com.amazonaws.bcmdashboards#AWSBCMDashboardsService",
  },
  {
    service: "bcm-data-exports",
    serviceId:
      "com.amazonaws.bcmdataexports#AWSBillingAndCostManagementDataExports",
  },
  {
    service: "bcm-pricing-calculator",
    serviceId: "com.amazonaws.bcmpricingcalculator#AWSBCMPricingCalculator",
  },
  {
    service: "bcm-recommended-actions",
    serviceId:
      "com.amazonaws.bcmrecommendedactions#AWSBillingAndCostManagementRecommendedActions",
  },
  {
    service: "bedrock-agentcore-control",
    serviceId:
      "com.amazonaws.bedrockagentcorecontrol#AmazonBedrockAgentCoreControl",
  },
  {
    service: "bedrock-data-automation-runtime",
    serviceId:
      "com.amazonaws.bedrockdataautomationruntime#AmazonBedrockKeystoneRuntimeService",
  },
  {
    service: "chatbot",
    serviceId: "com.amazonaws.chatbot#WheatleyOrchestration_20171011",
  },
  {
    service: "cleanrooms",
    serviceId: "com.amazonaws.cleanrooms#AWSBastionControlPlaneServiceLambda",
  },
  {
    service: "connect-contact-lens",
    serviceId: "com.amazonaws.connectcontactlens#AmazonConnectContactLens",
  },
  {
    service: "connectcases",
    serviceId: "com.amazonaws.connectcases#AmazonConnectCases",
  },
  {
    service: "customer-profiles",
    serviceId: "com.amazonaws.customerprofiles#CustomerProfiles_20200815",
  },
  {
    service: "endusermessaging",
    serviceId: "com.amazonaws.endusermessaging#EndUserMessaging",
  },
  {
    service: "entityresolution",
    serviceId: "com.amazonaws.entityresolution#AWSVeniceService",
  },
  {
    service: "gameliftstreams",
    serviceId: "com.amazonaws.gameliftstreams#GameLiftStreams",
  },
  {
    service: "geo-maps",
    serviceId: "com.amazonaws.geomaps#MapsService",
  },
  {
    service: "geo-places",
    serviceId: "com.amazonaws.geoplaces#PlacesService",
  },
  {
    service: "geo-routes",
    serviceId: "com.amazonaws.georoutes#RoutesService",
  },
  {
    service: "greengrassv2",
    serviceId: "com.amazonaws.greengrassv2#GreengrassV2",
  },
  {
    service: "iot-data-plane",
    serviceId: "com.amazonaws.iotdataplane#IotMoonrakerService",
  },
  {
    service: "iot-jobs-data-plane",
    serviceId:
      "com.amazonaws.iotjobsdataplane#IotLaserThingJobManagerExternalService",
  },
  {
    service: "iotdeviceadvisor",
    serviceId: "com.amazonaws.iotdeviceadvisor#IotSenateService",
  },
  {
    service: "iotsecuretunneling",
    serviceId: "com.amazonaws.iotsecuretunneling#IoTSecuredTunneling",
  },
  {
    service: "ivs-realtime",
    serviceId:
      "com.amazonaws.ivsrealtime#AmazonInteractiveVideoServiceRealTime",
  },
  {
    service: "ivs",
    serviceId: "com.amazonaws.ivs#AmazonInteractiveVideoService",
  },
  {
    service: "ivschat",
    serviceId: "com.amazonaws.ivschat#AmazonInteractiveVideoServiceChat",
  },
  {
    service: "keyspacesstreams",
    serviceId: "com.amazonaws.keyspacesstreams#KeyspacesStreams",
  },
  {
    service: "kinesis-video-archived-media",
    serviceId: "com.amazonaws.kinesisvideoarchivedmedia#AWSAcuityReader",
  },
  {
    service: "kinesis-video-media",
    serviceId: "com.amazonaws.kinesisvideomedia#AWSAcuityInletService",
  },
  {
    service: "kinesis-video-signaling",
    serviceId: "com.amazonaws.kinesisvideosignaling#AWSAcuitySignalingService",
  },
  {
    service: "kinesis-video-webrtc-storage",
    serviceId:
      "com.amazonaws.kinesisvideowebrtcstorage#AWSAcuityRoutingServiceLambda",
  },
  {
    service: "kinesis-video",
    serviceId: "com.amazonaws.kinesisvideo#KinesisVideo_20170930",
  },
  {
    service: "lakeformation",
    serviceId: "com.amazonaws.lakeformation#AWSLakeFormation",
  },
  {
    service: "lambda-core",
    serviceId: "com.amazonaws.lambdacore#LambdaCoreApiService",
  },
  {
    service: "lambda-microvms",
    serviceId: "com.amazonaws.lambdamicrovms#LambdaMicrovms",
  },
  {
    service: "lambda-web",
    serviceId: "com.amazonaws.lambdaweb#LambdaWeb",
  },
  {
    service: "lex-runtime-v2",
    serviceId: "com.amazonaws.lexruntimev2#AWSDeepSenseRunTimeServiceApi2_0",
  },
  {
    service: "license-manager",
    serviceId: "com.amazonaws.licensemanager#AWSLicenseManager",
  },
  {
    service: "mediaconnect",
    serviceId: "com.amazonaws.mediaconnect#MediaConnect",
  },
  {
    service: "mediaconvert",
    serviceId: "com.amazonaws.mediaconvert#MediaConvert",
  },
  {
    service: "medialive",
    serviceId: "com.amazonaws.medialive#MediaLive",
  },
  {
    service: "mediapackagev2",
    serviceId: "com.amazonaws.mediapackagev2#mediapackagev2",
  },
  {
    service: "mediatailor",
    serviceId: "com.amazonaws.mediatailor#MediaTailor",
  },
  {
    service: "mwaa-serverless",
    serviceId: "com.amazonaws.mwaaserverless#AmazonMWAAServerless",
  },
  {
    service: "nova-act",
    serviceId: "com.amazonaws.novaact#AmazonNovaAgentsDataPlane",
  },
  {
    service: "payment-cryptography-data",
    serviceId:
      "com.amazonaws.paymentcryptographydata#PaymentCryptographyDataPlane",
  },
  {
    service: "personalize-events",
    serviceId: "com.amazonaws.personalizeevents#AmazonPersonalizeEvents",
  },
  {
    service: "personalize-runtime",
    serviceId: "com.amazonaws.personalizeruntime#AmazonPersonalizeRuntime",
  },
  {
    service: "personalize",
    serviceId: "com.amazonaws.personalize#AmazonPersonalize",
  },
  {
    service: "pinpoint-sms-voice-v2",
    serviceId: "com.amazonaws.pinpointsmsvoicev2#PinpointSMSVoiceV2",
  },
  {
    service: "qapps",
    serviceId: "com.amazonaws.qapps#QAppsService",
  },
  {
    service: "qconnect",
    serviceId: "com.amazonaws.qconnect#WisdomService",
  },
  {
    service: "resiliencehub",
    serviceId: "com.amazonaws.resiliencehub#AwsResilienceHub",
  },
  {
    service: "resiliencehubv2",
    serviceId: "com.amazonaws.resiliencehubv2#NGRHServiceCore",
  },
  {
    service: "route53globalresolver",
    serviceId:
      "com.amazonaws.route53globalresolver#EC2DNSGlobalResolverCustomerAPI",
  },
  {
    service: "rum",
    serviceId: "com.amazonaws.rum#RUM",
  },
  {
    service: "sagemaker-featurestore-runtime",
    serviceId:
      "com.amazonaws.sagemakerfeaturestoreruntime#AmazonSageMakerFeatureStoreRuntime",
  },
  {
    service: "sagemaker-metrics",
    serviceId: "com.amazonaws.sagemakermetrics#SageMakerMetricsService",
  },
  {
    service: "sagemaker-runtime-http2",
    serviceId:
      "com.amazonaws.sagemakerruntimehttp2#AmazonSageMakerRuntimeHttp2",
  },
  {
    service: "sagemakerjobruntime",
    serviceId: "com.amazonaws.sagemakerjobruntime#AgenticRFTRuntimeService",
  },
  {
    service: "sagemakertrainingsessionruntime",
    serviceId:
      "com.amazonaws.sagemakertrainingsessionruntime#LegoRouterService",
  },
  {
    service: "security-ir",
    serviceId: "com.amazonaws.securityir#SecurityIncidentResponse",
  },
  {
    service: "securityagent",
    serviceId: "com.amazonaws.securityagent#SecurityAgent",
  },
  {
    service: "signer-data",
    serviceId: "com.amazonaws.signerdata#SignerDataPlane",
  },
  {
    service: "socialmessaging",
    serviceId: "com.amazonaws.socialmessaging#SocialMessaging",
  },
  {
    service: "transcribe-streaming",
    serviceId: "com.amazonaws.transcribestreaming#Transcribe",
  },
  {
    service: "workspaces-instances",
    serviceId: "com.amazonaws.workspacesinstances#EUCMIFrontendAPIService",
  },
  {
    service: "workspaces-web",
    serviceId: "com.amazonaws.workspacesweb#AWSErmineControlPlaneService",
  },
  {
    service: "amplify",
    serviceId: "com.amazonaws.amplify#Amplify",
  },
  {
    service: "appintegrations",
    serviceId: "com.amazonaws.appintegrations#AmazonAppIntegrationService",
  },
  {
    service: "bedrock-agent-runtime",
    serviceId:
      "com.amazonaws.bedrockagentruntime#AmazonBedrockAgentRunTimeService",
  },
  {
    service: "bedrock-data-automation",
    serviceId:
      "com.amazonaws.bedrockdataautomation#AmazonBedrockKeystoneBuildTimeService",
  },
  {
    service: "chime-sdk-identity",
    serviceId: "com.amazonaws.chimesdkidentity#ChimeIdentityService",
  },
  {
    service: "chime-sdk-media-pipelines",
    serviceId:
      "com.amazonaws.chimesdkmediapipelines#ChimeSDKMediaPipelinesService",
  },
  {
    service: "chime-sdk-meetings",
    serviceId: "com.amazonaws.chimesdkmeetings#ChimeMeetingsSDKService",
  },
  {
    service: "chime-sdk-messaging",
    serviceId: "com.amazonaws.chimesdkmessaging#ChimeMessagingService",
  },
  {
    service: "chime-sdk-voice",
    serviceId: "com.amazonaws.chimesdkvoice#ChimeSDKTelephonyService",
  },
  {
    service: "cleanroomsml",
    serviceId: "com.amazonaws.cleanroomsml#AWSStarkControlService",
  },
  {
    service: "compute-optimizer-automation",
    serviceId:
      "com.amazonaws.computeoptimizerautomation#ComputeOptimizerAutomationService",
  },
  {
    service: "connectcampaignsv2",
    serviceId:
      "com.amazonaws.connectcampaignsv2#AmazonConnectCampaignServiceV2",
  },
  {
    service: "connectparticipant",
    serviceId:
      "com.amazonaws.connectparticipant#AmazonConnectParticipantServiceLambda",
  },
  {
    service: "devops-agent",
    serviceId: "com.amazonaws.devopsagent#DevOpsAgent",
  },
  {
    service: "iot-managed-integrations",
    serviceId: "com.amazonaws.iotmanagedintegrations#IotManagedIntegrations",
  },
  {
    service: "iotsitewise",
    serviceId: "com.amazonaws.iotsitewise#AWSIoTSiteWise",
  },
  {
    service: "lex-models-v2",
    serviceId: "com.amazonaws.lexmodelsv2#LexModelBuildingServiceV2",
  },
  {
    service: "location",
    serviceId: "com.amazonaws.location#LocationService",
  },
  {
    service: "mailmanager",
    serviceId: "com.amazonaws.mailmanager#MailManagerSvc",
  },
  {
    service: "notificationscontacts",
    serviceId: "com.amazonaws.notificationscontacts#NotificationsContacts",
  },
  {
    service: "payment-cryptography",
    serviceId:
      "com.amazonaws.paymentcryptography#PaymentCryptographyControlPlane",
  },
  {
    service: "s3files",
    serviceId: "com.amazonaws.s3files#S3Files",
  },
  {
    service: "sagemaker-runtime",
    serviceId: "com.amazonaws.sagemakerruntime#AmazonSageMakerRuntime",
  },
  {
    service: "workspaces",
    serviceId: "com.amazonaws.workspaces#WorkspacesService",
  },
  {
    service: "account-access",
    serviceId: "com.amazonaws.accountaccess#AWSAccountAccess",
  },
  {
    service: "invoicing",
    serviceId: "com.amazonaws.invoicing#Invoicing",
  },
  {
    service: "mpa",
    serviceId: "com.amazonaws.mpa#AWSFluffyCoreService",
  },
  {
    service: "pca-connector-ad",
    serviceId: "com.amazonaws.pcaconnectorad#PcaConnectorAd",
  },
  {
    service: "pca-connector-scep",
    serviceId: "com.amazonaws.pcaconnectorscep#PcaConnectorScep",
  },
  {
    service: "sagemaker-a2i-runtime",
    serviceId: "com.amazonaws.sagemakera2iruntime#AmazonSageMakerA2IRuntime",
  },
  {
    service: "ssm-guiconnect",
    serviceId: "com.amazonaws.ssmguiconnect#SSMGuiConnect",
  },
  {
    service: "amplifybackend",
    serviceId: "com.amazonaws.amplifybackend#AmplifyBackend",
  },
  {
    service: "amplifyuibuilder",
    serviceId: "com.amazonaws.amplifyuibuilder#AmplifyUIBuilder",
  },
  {
    service: "app-mesh",
    serviceId: "com.amazonaws.appmesh#AppMesh",
  },
  {
    service: "appfabric",
    serviceId: "com.amazonaws.appfabric#FabricFrontEndService",
  },
  {
    service: "application-discovery-service",
    serviceId:
      "com.amazonaws.applicationdiscoveryservice#AWSPoseidonService_V2015_11_01",
  },
  {
    service: "application-insights",
    serviceId: "com.amazonaws.applicationinsights#EC2WindowsBarleyService",
  },
  {
    service: "applicationcostprofiler",
    serviceId:
      "com.amazonaws.applicationcostprofiler#AWSApplicationCostProfiler",
  },
  {
    service: "appstream",
    serviceId: "com.amazonaws.appstream#PhotonAdminProxyService",
  },
  {
    service: "auto-scaling-plans",
    serviceId:
      "com.amazonaws.autoscalingplans#AnyScaleScalingPlannerFrontendService",
  },
  {
    service: "b2bi",
    serviceId: "com.amazonaws.b2bi#B2BI",
  },
  {
    service: "bedrock-agentcore",
    serviceId: "com.amazonaws.bedrockagentcore#AmazonBedrockAgentCore",
  },
  {
    service: "braket",
    serviceId: "com.amazonaws.braket#Braket",
  },
  {
    service: "chime",
    serviceId: "com.amazonaws.chime#UCBuzzConsoleService",
  },
  {
    service: "clouddirectory",
    serviceId: "com.amazonaws.clouddirectory#AmazonCloudDirectory_20170111",
  },
  {
    service: "cloudhsm",
    serviceId: "com.amazonaws.cloudhsm#CloudHsmFrontendService",
  },
  {
    service: "cloudsearch-domain",
    serviceId: "com.amazonaws.cloudsearchdomain#AmazonCloudSearch2013",
  },
  {
    service: "cloudwatch-events",
    serviceId: "com.amazonaws.cloudwatchevents#AWSEvents",
  },
  {
    service: "codeguru-reviewer",
    serviceId: "com.amazonaws.codegurureviewer#AWSGuruFrontendService",
  },
  {
    service: "codeguru-security",
    serviceId: "com.amazonaws.codegurusecurity#AwsCodeGuruSecurity",
  },
  {
    service: "codeguruprofiler",
    serviceId: "com.amazonaws.codeguruprofiler#CodeGuruProfiler",
  },
  {
    service: "codestar-connections",
    serviceId:
      "com.amazonaws.codestarconnections#CodeStar_connections_20191201",
  },
  {
    service: "cognito-sync",
    serviceId: "com.amazonaws.cognitosync#AWSCognitoSyncService",
  },
  {
    service: "comprehendmedical",
    serviceId: "com.amazonaws.comprehendmedical#ComprehendMedical_20181030",
  },
  {
    service: "connect",
    serviceId: "com.amazonaws.connect#AmazonConnectService",
  },
  {
    service: "connectcampaigns",
    serviceId: "com.amazonaws.connectcampaigns#AmazonConnectCampaignService",
  },
  {
    service: "connecthealth",
    serviceId: "com.amazonaws.connecthealth#ConnectHealth",
  },
  {
    service: "continuum",
    serviceId: "com.amazonaws.continuum#ContinuumControlPlane",
  },
  {
    service: "data-pipeline",
    serviceId: "com.amazonaws.datapipeline#DataPipeline",
  },
  {
    service: "deadline",
    serviceId: "com.amazonaws.deadline#Deadline",
  },
  {
    service: "elasticsearch-service",
    serviceId:
      "com.amazonaws.elasticsearchservice#AmazonElasticsearchService2015",
  },
  {
    service: "elementalinference",
    serviceId: "com.amazonaws.elementalinference#ElementalInference",
  },
  {
    service: "fms",
    serviceId: "com.amazonaws.fms#AWSFMS_20180101",
  },
  {
    service: "forecast",
    serviceId: "com.amazonaws.forecast#AmazonForecast",
  },
  {
    service: "forecastquery",
    serviceId: "com.amazonaws.forecastquery#AmazonForecastRuntime",
  },
  {
    service: "frauddetector",
    serviceId: "com.amazonaws.frauddetector#AWSHawksNestServiceFacade",
  },
  {
    service: "gamelift",
    serviceId: "com.amazonaws.gamelift#GameLift",
  },
  {
    service: "glacier",
    serviceId: "com.amazonaws.glacier#Glacier",
  },
  {
    service: "greengrass",
    serviceId: "com.amazonaws.greengrass#Greengrass",
  },
  {
    service: "groundstation",
    serviceId: "com.amazonaws.groundstation#GroundStation",
  },
  {
    service: "health",
    serviceId: "com.amazonaws.health#AWSHealth_20160804",
  },
  {
    service: "healthlake",
    serviceId: "com.amazonaws.healthlake#HealthLake",
  },
  {
    service: "inspector",
    serviceId: "com.amazonaws.inspector#InspectorService",
  },
  {
    service: "interconnect",
    serviceId: "com.amazonaws.interconnect#Interconnect",
  },
  {
    service: "iot",
    serviceId: "com.amazonaws.iot#AWSIotService",
  },
  {
    service: "iotfleetwise",
    serviceId: "com.amazonaws.iotfleetwise#IoTAutobahnControlPlane",
  },
  {
    service: "iotthingsgraph",
    serviceId: "com.amazonaws.iotthingsgraph#IotThingsGraphFrontEndService",
  },
  {
    service: "iottwinmaker",
    serviceId: "com.amazonaws.iottwinmaker#AWSIoTTwinMaker",
  },
  {
    service: "kinesis-analytics",
    serviceId: "com.amazonaws.kinesisanalytics#KinesisAnalytics_20150814",
  },
  {
    service: "lex-model-building-service",
    serviceId:
      "com.amazonaws.lexmodelbuildingservice#AWSDeepSenseModelBuildingService",
  },
  {
    service: "lex-runtime-service",
    serviceId: "com.amazonaws.lexruntimeservice#AWSDeepSenseRunTimeService",
  },
  {
    service: "license-manager-linux-subscriptions",
    serviceId:
      "com.amazonaws.licensemanagerlinuxsubscriptions#LicenseManagerLinuxSubscriptions",
  },
  {
    service: "license-manager-user-subscriptions",
    serviceId:
      "com.amazonaws.licensemanagerusersubscriptions#LicenseManagerUserSubscriptions",
  },
  {
    service: "lookoutequipment",
    serviceId:
      "com.amazonaws.lookoutequipment#AWSLookoutEquipmentFrontendService",
  },
  {
    service: "m2",
    serviceId: "com.amazonaws.m2#AwsSupernovaControlPlaneService",
  },
  {
    service: "machine-learning",
    serviceId: "com.amazonaws.machinelearning#AmazonML_20141212",
  },
  {
    service: "managedblockchain-query",
    serviceId: "com.amazonaws.managedblockchainquery#TietonChainQueryService",
  },
  {
    service: "managedblockchain",
    serviceId: "com.amazonaws.managedblockchain#TaigaWebService",
  },
  {
    service: "marketplace-agreement",
    serviceId:
      "com.amazonaws.marketplaceagreement#AWSMPCommerceService_v20200301",
  },
  {
    service: "marketplace-catalog",
    serviceId: "com.amazonaws.marketplacecatalog#AWSMPSeymour",
  },
  {
    service: "marketplace-commerce-analytics",
    serviceId:
      "com.amazonaws.marketplacecommerceanalytics#MarketplaceCommerceAnalytics20150701",
  },
  {
    service: "marketplace-deployment",
    serviceId:
      "com.amazonaws.marketplacedeployment#AWSMPDeploymentParametersService",
  },
  {
    service: "marketplace-discovery",
    serviceId: "com.amazonaws.marketplacediscovery#AWSMarketplaceDiscovery",
  },
  {
    service: "marketplace-entitlement-service",
    serviceId:
      "com.amazonaws.marketplaceentitlementservice#AWSMPEntitlementService",
  },
  {
    service: "marketplace-metering",
    serviceId: "com.amazonaws.marketplacemetering#AWSMPMeteringService",
  },
  {
    service: "marketplace-reporting",
    serviceId: "com.amazonaws.marketplacereporting#AWSMarketplaceReporting",
  },
  {
    service: "mediapackage-vod",
    serviceId: "com.amazonaws.mediapackagevod#MediaPackageVod",
  },
  {
    service: "mediapackage",
    serviceId: "com.amazonaws.mediapackage#MediaPackage",
  },
  {
    service: "mediastore-data",
    serviceId: "com.amazonaws.mediastoredata#MediaStoreObject_20170901",
  },
  {
    service: "mediastore",
    serviceId: "com.amazonaws.mediastore#MediaStore_20170901",
  },
  {
    service: "medical-imaging",
    serviceId: "com.amazonaws.medicalimaging#AHIGatewayService",
  },
  {
    service: "migration-hub-refactor-spaces",
    serviceId: "com.amazonaws.migrationhubrefactorspaces#RefactorSpaces",
  },
  {
    service: "migration-hub",
    serviceId: "com.amazonaws.migrationhub#AWSMigrationHub",
  },
  {
    service: "migrationhub-config",
    serviceId:
      "com.amazonaws.migrationhubconfig#AWSMigrationHubMultiAccountService",
  },
  {
    service: "migrationhuborchestrator",
    serviceId:
      "com.amazonaws.migrationhuborchestrator#AWSMigrationHubOrchestrator",
  },
  {
    service: "migrationhubstrategy",
    serviceId:
      "com.amazonaws.migrationhubstrategy#AWSMigrationHubStrategyRecommendation",
  },
  {
    service: "mturk",
    serviceId: "com.amazonaws.mturk#MTurkRequesterServiceV20170117",
  },
  {
    service: "neptune-graph",
    serviceId: "com.amazonaws.neptunegraph#AmazonNeptuneGraph",
  },
  {
    service: "network-security-manager",
    serviceId: "com.amazonaws.networksecuritymanager#PiccoloCustomerAPIService",
  },
  {
    service: "odb",
    serviceId: "com.amazonaws.odb#Odb",
  },
  {
    service: "omics",
    serviceId: "com.amazonaws.omics#Omics",
  },
  {
    service: "partnercentral-account",
    serviceId: "com.amazonaws.partnercentralaccount#PartnerCentralAccount",
  },
  {
    service: "partnercentral-benefits",
    serviceId:
      "com.amazonaws.partnercentralbenefits#PartnerCentralBenefitsService",
  },
  {
    service: "partnercentral-channel",
    serviceId: "com.amazonaws.partnercentralchannel#PartnerCentralChannel",
  },
  {
    service: "partnercentral-selling",
    serviceId: "com.amazonaws.partnercentralselling#AWSPartnerCentralSelling",
  },
  {
    service: "pi",
    serviceId: "com.amazonaws.pi#PerformanceInsightsv20180227",
  },
  {
    service: "pinpoint-email",
    serviceId: "com.amazonaws.pinpointemail#AmazonPinpointEmailService",
  },
  {
    service: "pinpoint-sms-voice",
    serviceId: "com.amazonaws.pinpointsmsvoice#PinpointSMSVoice",
  },
  {
    service: "pinpoint",
    serviceId: "com.amazonaws.pinpoint#Pinpoint",
  },
  {
    service: "polly",
    serviceId: "com.amazonaws.polly#Parrot_v1",
  },
  {
    service: "pricing-plan-manager",
    serviceId: "com.amazonaws.pricingplanmanager#AWSPricingPlanManager",
  },
  {
    service: "qbusiness",
    serviceId: "com.amazonaws.qbusiness#ExpertQ",
  },
  {
    service: "repostspace",
    serviceId: "com.amazonaws.repostspace#RepostSpace",
  },
  {
    service: "rtbfabric",
    serviceId: "com.amazonaws.rtbfabric#RTBFabric",
  },
  {
    service: "sagemaker-edge",
    serviceId: "com.amazonaws.sagemakeredge#AmazonSageMakerEdge",
  },
  {
    service: "sagemaker-geospatial",
    serviceId: "com.amazonaws.sagemakergeospatial#SageMakerGeospatial",
  },
  {
    service: "sagemaker",
    serviceId: "com.amazonaws.sagemaker#SageMaker",
  },
  {
    service: "simpledbv2",
    serviceId: "com.amazonaws.simpledbv2#SimpleDBv2",
  },
  {
    service: "snow-device-management",
    serviceId: "com.amazonaws.snowdevicemanagement#SnowDeviceManagement",
  },
  {
    service: "snowball",
    serviceId: "com.amazonaws.snowball#AWSIESnowballJobManagementService",
  },
  {
    service: "ssm-sap",
    serviceId: "com.amazonaws.ssmsap#SsmSap",
  },
  {
    service: "supplychain",
    serviceId: "com.amazonaws.supplychain#GalaxyPublicAPIGateway",
  },
  {
    service: "supportauthz",
    serviceId: "com.amazonaws.supportauthz#SupportAuthZ",
  },
  {
    service: "sustainability",
    serviceId: "com.amazonaws.sustainability#AwsSustainabilityApiService",
  },
  {
    service: "taxsettings",
    serviceId: "com.amazonaws.taxsettings#TaxSettings",
  },
  {
    service: "translate",
    serviceId: "com.amazonaws.translate#AWSShineFrontendService_20170701",
  },
  {
    service: "uxc",
    serviceId: "com.amazonaws.uxc#AWSAccountUXSetting",
  },
  {
    service: "voice-id",
    serviceId: "com.amazonaws.voiceid#VoiceID",
  },
  {
    service: "waf-regional",
    serviceId: "com.amazonaws.wafregional#AWSWAF_Regional_20161128",
  },
  {
    service: "waf",
    serviceId: "com.amazonaws.waf#AWSWAF_20150824",
  },
  {
    service: "wickr",
    serviceId: "com.amazonaws.wickr#WickrAdminApi",
  },
  {
    service: "wisdom",
    serviceId: "com.amazonaws.wisdom#WisdomService",
  },
  {
    service: "workdocs",
    serviceId: "com.amazonaws.workdocs#AWSGorillaBoyService",
  },
  {
    service: "workmail",
    serviceId: "com.amazonaws.workmail#WorkMailService",
  },
  {
    service: "workmailmessageflow",
    serviceId:
      "com.amazonaws.workmailmessageflow#GiraffeMessageInTransitService",
  },
  {
    service: "cloudwatchomni",
    serviceId: "com.amazonaws.cloudwatchomni#CloudWatchOmniFrontend",
  },
  {
    service: "eventbridgev2",
    serviceId: "com.amazonaws.eventbridgev2#AWSEventsV2",
  },
  {
    service: "iot-wireless",
    serviceId: "com.amazonaws.iotwireless#iotwireless",
  },
  {
    service: "partnercentral-revenue-measurement",
    serviceId:
      "com.amazonaws.partnercentralrevenuemeasurement#PartnerCentralRevenueMeasurement",
  },
  {
    service: "workspaces-thin-client",
    serviceId: "com.amazonaws.workspacesthinclient#ThinClient",
  },
];
