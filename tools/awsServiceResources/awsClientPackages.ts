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
];
