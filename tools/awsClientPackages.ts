export const awsSdkPackage = "@nomoss/aws";
export const awsSdkDirectory = "providers/aws/sdk";
export const awsClientCoreDirectory = `${awsSdkDirectory}/client-core`;
export const awsClientDirectory = `${awsSdkDirectory}/generated/clients`;

export const awsCredentialClients = [
  { service: "sso", serviceId: "com.amazonaws.sso#SWBPortalService" },
  { service: "sso-oidc", serviceId: "com.amazonaws.ssooidc#AWSSSOOIDCService" },
  {
    service: "sts",
    serviceId: "com.amazonaws.sts#AWSSecurityTokenServiceV20110615",
  },
];

export const awsServiceClients = [
  ...awsCredentialClients,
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
    service: "dynamodb",
    serviceId: "com.amazonaws.dynamodb#DynamoDB_20120810",
  },
  { service: "rds", serviceId: "com.amazonaws.rds#AmazonRDSv19" },
  { service: "s3", serviceId: "com.amazonaws.s3#AmazonS3" },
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
    service: "apigatewayv2",
    serviceId: "com.amazonaws.apigatewayv2#ApiGatewayV2",
  },
  {
    service: "cloudcontrol",
    serviceId: "com.amazonaws.cloudcontrol#CloudApiService",
  },
  { service: "sfn", serviceId: "com.amazonaws.sfn#AWSStepFunctions" },
];
