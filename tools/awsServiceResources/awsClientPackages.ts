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
];
