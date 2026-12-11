import {
  App,
  type AppProps,
  CfnOutput,
  Duration,
  LegacyStackSynthesizer,
  RemovalPolicy,
  Stack,
} from "aws-cdk-lib";
import * as gateway from "aws-cdk-lib/aws-apigatewayv2";
import { HttpUserPoolAuthorizer } from "aws-cdk-lib/aws-apigatewayv2-authorizers";
import { HttpLambdaIntegration } from "aws-cdk-lib/aws-apigatewayv2-integrations";
import {
  Certificate,
  CertificateValidation,
} from "aws-cdk-lib/aws-certificatemanager";
import { UserPool } from "aws-cdk-lib/aws-cognito";
import { AttributeType, BillingMode, Table } from "aws-cdk-lib/aws-dynamodb";
import {
  GatewayVpcEndpointAwsService,
  IpAddresses,
  SecurityGroup,
  SubnetType,
  Vpc,
} from "aws-cdk-lib/aws-ec2";
import { ManagedPolicy, Role, ServicePrincipal } from "aws-cdk-lib/aws-iam";
import {
  Code,
  Function as LambdaFunction,
  LoggingFormat,
  Runtime,
} from "aws-cdk-lib/aws-lambda";
import { LogGroup, RetentionDays } from "aws-cdk-lib/aws-logs";
import { ARecord, HostedZone, RecordTarget } from "aws-cdk-lib/aws-route53";
import { ApiGatewayv2DomainProperties } from "aws-cdk-lib/aws-route53-targets";
import { routes, workload } from "../workload.js";

export interface ItemsStackSettings {
  readonly account: string;
  readonly zoneId: string;
  readonly zoneName: string;
  readonly domain: string;
  readonly name: string;
  readonly region: string;
  readonly path: string;
}

export function buildCdkApp(
  { account, zoneId, zoneName, domain, name, region, path }: ItemsStackSettings,
  synthesis: Pick<AppProps, "context" | "outdir">,
  asset: string,
) {
  const app = new App(synthesis);
  const stack = new Stack(app, name, {
    env: { account, region },
    synthesizer: new LegacyStackSynthesizer(),
  });

  const vpc = new Vpc(stack, "Network", {
    ipAddresses: IpAddresses.cidr(workload.vpcCidr),
    maxAzs: 1,
    natGateways: 0,
    createInternetGateway: false,
    restrictDefaultSecurityGroup: false,
    subnetConfiguration: [
      {
        name: "Function",
        subnetType: SubnetType.PRIVATE_ISOLATED,
        cidrMask: 24,
      },
    ],
  });

  const securityGroup = SecurityGroup.fromSecurityGroupId(
    stack,
    "DefaultSecurityGroup",
    vpc.vpcDefaultSecurityGroup,
    { mutable: false },
  );

  vpc.addGatewayEndpoint("DynamoDB", {
    service: GatewayVpcEndpointAwsService.DYNAMODB,
    subnets: [{ subnetType: SubnetType.PRIVATE_ISOLATED }],
  });

  const items = new Table(stack, "Items", {
    tableName: `${name}-items`,
    partitionKey: { name: "itemId", type: AttributeType.STRING },
    billingMode: BillingMode.PAY_PER_REQUEST,
    removalPolicy: RemovalPolicy.DESTROY,
  });

  const pool = new UserPool(stack, "Users", {
    userPoolName: `${name}-users`,
    selfSignUpEnabled: false,
    removalPolicy: RemovalPolicy.DESTROY,
  });

  const client = pool.addClient("Client", {
    userPoolClientName: "ItemsClient",
    authFlows: { adminUserPassword: true, userSrp: true },
    preventUserExistenceErrors: true,
  });

  const authorizer = new HttpUserPoolAuthorizer("Jwt", pool, {
    userPoolClients: [client],
  });

  const zone = HostedZone.fromHostedZoneAttributes(stack, "IntegrationZone", {
    hostedZoneId: zoneId,
    zoneName,
  });

  const certificate = new Certificate(stack, "Certificate", {
    domainName: domain,
    validation: CertificateValidation.fromDns(zone),
  });

  const address = new gateway.DomainName(stack, "Domain", {
    domainName: domain,
    certificate,
    securityPolicy: gateway.SecurityPolicy.TLS_1_2,
  });

  const api = new gateway.HttpApi(stack, "ItemsApi", {
    apiName: name,
    disableExecuteApiEndpoint: true,
    defaultDomainMapping: { domainName: address },
    corsPreflight: {
      allowOrigins: ["*"],
      allowHeaders: ["Authorization", "Content-Type"],
      allowMethods: [
        gateway.CorsHttpMethod.GET,
        gateway.CorsHttpMethod.POST,
        gateway.CorsHttpMethod.PATCH,
        gateway.CorsHttpMethod.DELETE,
      ],
    },
  });

  routes.forEach(({ id, method, path: template, action }) => {
    const logs = new LogGroup(stack, `${id}Logs`, {
      logGroupName: `/examples/items-api/${name}/${id}`,
      retention: RetentionDays.ONE_WEEK,
      removalPolicy: RemovalPolicy.DESTROY,
    });

    const role = new Role(stack, `${id}Role`, {
      assumedBy: new ServicePrincipal("lambda.amazonaws.com"),
      managedPolicies: [
        ManagedPolicy.fromAwsManagedPolicyName(workload.rolePolicy),
      ],
    });

    const handler = new LambdaFunction(stack, id, {
      functionName: `${name}-${id}`,
      role,
      runtime: Runtime.NODEJS_24_X,
      handler: workload.handler,
      code: Code.fromAsset(asset),
      memorySize: workload.memoryMiB,
      timeout: Duration.seconds(workload.timeoutSeconds),
      environment: { ITEMS_TABLE: items.tableName },
      logGroup: logs,
      loggingFormat: LoggingFormat.TEXT,
      vpc,
      vpcSubnets: { subnetType: SubnetType.PRIVATE_ISOLATED },
      securityGroups: [securityGroup],
    });

    items.grant(handler, action);

    api.addRoutes({
      path: template.replace("/items", path),
      methods: [gateway.HttpMethod[method]],
      integration: new HttpLambdaIntegration(`${id}Integration`, handler),
      authorizer,
    });
  });

  new ARecord(stack, "Alias", {
    zone,
    recordName: domain,
    target: RecordTarget.fromAlias(
      new ApiGatewayv2DomainProperties(
        address.regionalDomainName,
        address.regionalHostedZoneId,
      ),
    ),
  });

  new CfnOutput(stack, "Url", { value: `https://${domain}${path}` });
  new CfnOutput(stack, "UserPoolId", { value: pool.userPoolId });
  new CfnOutput(stack, "ClientId", { value: client.userPoolClientId });

  return app.synth();
}
