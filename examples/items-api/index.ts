import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { AWSApi } from "@nomoss/aws-provider/resources/apigatewayv2/api";
import { AWSApiMapping } from "@nomoss/aws-provider/resources/apigatewayv2/apimapping";
import { AWSAuthorizer } from "@nomoss/aws-provider/resources/apigatewayv2/authorizer";
import { AWSDomainName } from "@nomoss/aws-provider/resources/apigatewayv2/domainname";
import { AWSIntegration } from "@nomoss/aws-provider/resources/apigatewayv2/integration";
import { AWSRoute } from "@nomoss/aws-provider/resources/apigatewayv2/route";
import { AWSStage } from "@nomoss/aws-provider/resources/apigatewayv2/stage";
import { AWSCertificate } from "@nomoss/aws-provider/resources/certificatemanager/certificate";
import { AWSUserPool } from "@nomoss/aws-provider/resources/cognito/userpool";
import { AWSUserPoolClient } from "@nomoss/aws-provider/resources/cognito/userpoolclient";
import { AWSTable } from "@nomoss/aws-provider/resources/dynamodb/table";
import { AWSRouteTable } from "@nomoss/aws-provider/resources/ec2/routetable";
import { AWSSubnet } from "@nomoss/aws-provider/resources/ec2/subnet";
import { AWSSubnetRouteTableAssociation } from "@nomoss/aws-provider/resources/ec2/subnetroutetableassociation";
import { AWSVPC } from "@nomoss/aws-provider/resources/ec2/vpc";
import { AWSVPCEndpoint } from "@nomoss/aws-provider/resources/ec2/vpcendpoint";
import { AWSRole } from "@nomoss/aws-provider/resources/iam/role";
import { AWSFunction } from "@nomoss/aws-provider/resources/lambda/function";
import { AWSLogGroup } from "@nomoss/aws-provider/resources/logs/loggroup";
import { AWSRecordSet } from "@nomoss/aws-provider/resources/route53/recordset";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Config, Console, Data, Effect, Layer, Match } from "effect";
import {
  localState,
  NomossTracingLive,
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "nomoss/core";
import {
  AwsEnvironment,
  type AwsResolvedEnvironment,
  awsNativeStackLayerLive,
} from "../../providers/aws/runtime.js";
import { bundleHandler, routes as itemRoutes, workload } from "./workload.js";

class UnexpectedItemsAccount extends Data.TaggedError(
  "UnexpectedItemsAccount",
)<{
  readonly message: string;
}> {}

const application = Effect.fn("Items.application")(function* (
  name: string,
  domain: string,
  hostedZoneId: string,
  path: string,
  aws: AwsResolvedEnvironment,
  ZipFile: string,
) {
  const operations = yield* ResourceStackOperations;

  const network = yield* AWSVPC({
    logicalId: "Network",
    props: {
      CidrBlock: workload.vpcCidr,
      EnableDnsSupport: true,
      EnableDnsHostnames: true,
    },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "FunctionSubnet",
    props: {
      VpcId: network,
      CidrBlock: workload.subnetCidr,
      MapPublicIpOnLaunch: false,
    },
  });

  const routes = yield* AWSRouteTable({
    logicalId: "IsolatedRoutes",
    props: { VpcId: network },
  });

  const association = yield* AWSSubnetRouteTableAssociation({
    logicalId: "FunctionRoutes",
    props: { RouteTableId: routes, SubnetId: subnet },
  });

  const gateway = yield* AWSVPCEndpoint({
    logicalId: "DynamoDBGateway",
    props: {
      VpcId: network,
      VpcEndpointType: "Gateway",
      ServiceName: `com.amazonaws.${aws.region}.dynamodb`,
      RouteTableIds: [routes],
    },
  });

  const table = yield* AWSTable({
    logicalId: "Items",
    props: {
      TableName: `${name}-items`,
      BillingMode: "PAY_PER_REQUEST",
      AttributeDefinitions: [{ AttributeName: "itemId", AttributeType: "S" }],
      KeySchema: [{ AttributeName: "itemId", KeyType: "HASH" }],
    },
  });

  const certificate = yield* AWSCertificate({
    logicalId: "Certificate",
    props: {
      DomainName: domain,
      ValidationMethod: "DNS",
      DomainValidationOptions: [
        { DomainName: domain, HostedZoneId: hostedZoneId },
      ],
    },
  });

  const address = yield* AWSDomainName({
    logicalId: "Domain",
    props: {
      DomainName: domain,
      DomainNameConfigurations: [
        {
          CertificateArn: certificate,
          EndpointType: "REGIONAL",
          SecurityPolicy: "TLS_1_2",
        },
      ],
    },
  });

  yield* AWSRecordSet({
    logicalId: "Alias",
    props: {
      HostedZoneId: hostedZoneId,
      Name: domain,
      Type: "A",
      AliasTarget: {
        DNSName: address,
        HostedZoneId: address,
        EvaluateTargetHealth: false,
      },
    },
  });

  const pool = yield* AWSUserPool({
    logicalId: "Users",
    props: {
      UserPoolName: `${name}-users`,
      AdminCreateUserConfig: { AllowAdminCreateUserOnly: true },
    },
  });

  const client = yield* AWSUserPoolClient({
    logicalId: "Client",
    props: {
      UserPoolId: pool,
      ClientName: "ItemsClient",
      GenerateSecret: false,
      ExplicitAuthFlows: [
        "ALLOW_ADMIN_USER_PASSWORD_AUTH",
        "ALLOW_USER_SRP_AUTH",
        "ALLOW_REFRESH_TOKEN_AUTH",
      ],
      PreventUserExistenceErrors: "ENABLED",
    },
  });

  const api = yield* AWSApi({
    logicalId: "ItemsApi",
    props: {
      Name: name,
      ProtocolType: "HTTP",
      DisableExecuteApiEndpoint: true,
      CorsConfiguration: {
        AllowOrigins: ["*"],
        AllowHeaders: ["Authorization", "Content-Type"],
        AllowMethods: ["GET", "POST", "PATCH", "DELETE"],
      },
    },
  });

  const authorizer = yield* AWSAuthorizer({
    logicalId: "Jwt",
    props: {
      ApiId: api,
      Name: "Cognito",
      AuthorizerType: "JWT",
      IdentitySource: ["$request.header.Authorization"],
      JwtConfiguration: { Issuer: pool, Audience: [client] },
    },
  });

  const stage = yield* AWSStage({
    logicalId: "DefaultStage",
    props: { ApiId: api, StageName: workload.stage, AutoDeploy: true },
  });

  const handlers = yield* Effect.forEach(
    itemRoutes,
    Effect.fnUntraced(function* (route) {
      const { id, action } = route;
      const logs = yield* AWSLogGroup({
        logicalId: `${id}Logs`,
        props: {
          LogGroupName: `/examples/items-api/${name}/${id}`,
          RetentionInDays: workload.retention,
        },
      });

      const role = yield* AWSRole({
        logicalId: `${id}Role`,
        props: {
          AssumeRolePolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Principal: { Service: "lambda.amazonaws.com" },
                Action: "sts:AssumeRole",
              },
            ],
          },
          ManagedPolicyArns: [
            `arn:${aws.partition}:iam::aws:policy/${workload.rolePolicy}`,
          ],
          Policies: [
            {
              PolicyName: "Items",
              PolicyDocument: {
                Version: "2012-10-17",
                Statement: [
                  {
                    Effect: "Allow",
                    Action: action,
                    Resource: table.output("Arn"),
                  },
                ],
              },
            },
          ],
        },
      });

      const handler = yield* AWSFunction({
        logicalId: id,
        props: {
          FunctionName: `${name}-${id}`,
          Role: role,
          Runtime: workload.runtime,
          Handler: workload.handler,
          MemorySize: workload.memoryMiB,
          Timeout: workload.timeoutSeconds,
          Code: { ZipFile },
          Environment: {
            Variables: { ITEMS_TABLE: table.output("TableName") },
          },
          LoggingConfig: { LogGroup: logs, LogFormat: "Text" },
          VpcConfig: { SubnetIds: [subnet], SecurityGroupIds: [network] },
        },
      });

      return { handler, route };
    }),
  );

  const integrationRole = yield* AWSRole({
    logicalId: "GatewayInvokeRole",
    props: {
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "apigateway.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
      Policies: [
        {
          PolicyName: "InvokeItems",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: "lambda:InvokeFunction",
                Resource: handlers.map(({ handler }) => handler.output("Arn")),
              },
            ],
          },
        },
      ],
    },
  });

  yield* Effect.forEach(
    handlers,
    Effect.fnUntraced(function* ({
      handler,
      route: { id, method, path: template },
    }) {
      const integration = yield* AWSIntegration({
        logicalId: `${id}Integration`,
        props: {
          ApiId: api,
          IntegrationType: "AWS_PROXY",
          IntegrationMethod: "POST",
          IntegrationUri: handler,
          CredentialsArn: integrationRole,
          PayloadFormatVersion: "2.0",
        },
      });

      const routePath = template.replace("/items", path);
      const route = yield* AWSRoute({
        logicalId: `${id}Route`,
        props: {
          ApiId: api,
          RouteKey: `${method} ${routePath}`,
          AuthorizationType: "JWT",
          AuthorizerId: authorizer,
          Target: integration,
        },
      });

      yield* operations.requireBefore(
        route.key,
        stage.key,
        "The stage publishes the item routes.",
      );
    }),
    { discard: true },
  );

  yield* AWSApiMapping({
    logicalId: "Mapping",
    props: { ApiId: api, DomainName: address, Stage: stage },
  });

  yield* operations.requireBefore(
    association.key,
    stage.key,
    "The subnet must use the private route table before it serves requests.",
  );
  yield* operations.requireBefore(
    gateway.key,
    stage.key,
    "The item functions reach DynamoDB through the gateway.",
  );

  return (): { url: string; userPoolId: string; clientId: string } => ({
    url: `https://${domain}${path}`,
    userPoolId: pool.UserPoolId,
    clientId: client.ClientId,
  });
});

const run = Effect.fn("Items.run")(function* (
  name: string,
  domain: string,
  zone: string,
  path: string,
  command: string | undefined,
) {
  const stacks = yield* ResourceStackOperations;
  const environment = yield* AwsEnvironment;
  const aws = yield* environment.resolve();
  const ZipFile = yield* Effect.tryPromise(bundleHandler);

  const prepared = yield* stacks.Stack(
    name,
    application(name, domain, zone, path, aws, ZipFile),
  );

  yield* Match.value(command).pipe(
    Match.when("--diff", () => stacks.renderDiff(prepared)),
    Match.orElse(() =>
      stacks
        .apply(prepared)
        .pipe(Effect.flatMap(({ outputs }) => Console.log(outputs))),
    ),
  );
});

const destroy = Effect.fn("Items.destroy")(function* (name: string) {
  const stacks = yield* ResourceStackOperations;

  return yield* stacks
    .Stack(
      name,
      Effect.succeed(() => undefined),
    )
    .pipe(Effect.flatMap(stacks.destroy), Effect.scoped);
});

const runtime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayerLive),
  Layer.provide(localState()),
  Layer.provide(NodeServices.layer),
  Layer.merge(NomossTracingLive),
);

Effect.gen(function* () {
  const name = yield* Config.NonEmptyString("ITEMS_STACK");
  const domain = yield* Config.NonEmptyString("ITEMS_DOMAIN");
  const zone = yield* Config.NonEmptyString("ITEMS_ZONE_ID");
  const path = yield* Config.NonEmptyString("ITEMS_PATH").pipe(
    Config.withDefault("/items"),
  );
  const account = yield* Config.schema(AwsAccountId, "ITEMS_ACCOUNT");
  const region = yield* Config.NonEmptyString("AWS_REGION").pipe(
    Config.withDefault(workload.region),
  );
  const environment = yield* AwsEnvironment;
  const aws = yield* environment.resolve();

  yield* new UnexpectedItemsAccount({
    message: "Select the configured AWS account and region.",
  }).pipe(
    Effect.when(
      Effect.succeed(account !== aws.account || aws.region !== region),
    ),
  );

  yield* Match.value(process.argv[2]).pipe(
    Match.when("--destroy", () => destroy(name)),
    Match.orElse((command) =>
      run(name, domain, zone, path, command).pipe(Effect.scoped),
    ),
  );
}).pipe(Effect.provide(runtime), NodeRuntime.runMain);
