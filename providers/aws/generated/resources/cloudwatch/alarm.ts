// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Dimension {
  readonly Value:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "synthetics";
        readonly resource: "canary";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "service";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "rule";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "route53";
        readonly resource: "hostedzone";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "table";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "targetgroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "autoscaling";
        readonly resource: "autoscalinggroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "natgateway";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "opensearchservice";
        readonly resource: "domain";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancing";
        readonly resource: "loadbalancer";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "route53";
        readonly resource: "healthcheck";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "distribution";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesisfirehose";
        readonly resource: "deliverystream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "stepfunctions";
        readonly resource: "activity";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rds";
        readonly resource: "dbcluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "instance";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "redshift";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "glue";
        readonly resource: "database";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "globalaccelerator";
        readonly resource: "accelerator";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "glue";
        readonly resource: "job";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rds";
        readonly resource: "dbinstance";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "neptune";
        readonly resource: "dbcluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpcendpointservice";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rum";
        readonly resource: "appmonitor";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesisanalyticsv2";
        readonly resource: "application";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "key";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kendra";
        readonly resource: "index";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kendra";
        readonly resource: "datasource";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "eks";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "athena";
        readonly resource: "capacityreservation";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "athena";
        readonly resource: "workgroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "backup";
        readonly resource: "backupvault";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudwatch";
        readonly resource: "metricstream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "connect";
        readonly resource: "instance";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "datasync";
        readonly resource: "agent";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "datasync";
        readonly resource: "task";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "docdbelastic";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "globaltable";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "volume";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "host";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "capacityreservation";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "efs";
        readonly resource: "filesystem";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "pipes";
        readonly resource: "pipe";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ivschat";
        readonly resource: "loggingconfiguration";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "cacertificate";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "scheduledaudit";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "securityprofile";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "topicrule";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "m2";
        readonly resource: "application";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "mediatailor";
        readonly resource: "channel";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "networkfirewall";
        readonly resource: "firewall";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "redshiftserverless";
        readonly resource: "namespace";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "redshiftserverless";
        readonly resource: "workgroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sagemaker";
        readonly resource: "inferencecomponent";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "transfer";
        readonly resource: "connector";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "transitgateway";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpnconnection";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "vpclattice";
        readonly resource: "service";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "amplify";
        readonly resource: "app";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appflow";
        readonly resource: "flow";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "datasource";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "resolver";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "autoscaling";
        readonly resource: "scalingpolicy";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "bedrock";
        readonly resource: "guardrail";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecr";
        readonly resource: "repository";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "eventsourcemapping";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "transitgatewayattachment";
      }>
    | string;
  readonly Name: string;
}

const Dimension = Schema.Struct({
  Value: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("synthetics"),
          resource: Schema.Literal("canary"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("version"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ExecutedVersion"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("service"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("rule"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RuleName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("route53"),
          resource: Schema.Literal("hostedzone"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("table"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LoadBalancer"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("targetgroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TargetGroup"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("autoscaling"),
          resource: Schema.Literal("autoscalinggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AutoScalingGroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("natgateway"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["NatGatewayId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigatewayv2"),
          resource: Schema.Literal("api"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApiId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("opensearchservice"),
          resource: Schema.Literal("domain"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DomainName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancing"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("logs"),
          resource: Schema.Literal("loggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LogGroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesis"),
          resource: Schema.Literal("stream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("route53"),
          resource: Schema.Literal("healthcheck"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["HealthCheckId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("distribution"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesisfirehose"),
          resource: Schema.Literal("deliverystream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DeliveryStreamName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("stepfunctions"),
          resource: Schema.Literal("activity"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rds"),
          resource: Schema.Literal("dbcluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DBClusterIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("instance"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InstanceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigateway"),
          resource: Schema.Literal("restapi"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RestApiName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("redshift"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("glue"),
          resource: Schema.Literal("database"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cognito"),
          resource: Schema.Literal("userpool"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["UserPoolId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appsync"),
          resource: Schema.Literal("graphqlapi"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApiId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("globalaccelerator"),
          resource: Schema.Literal("accelerator"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Accelerator"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("glue"),
          resource: Schema.Literal("job"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rds"),
          resource: Schema.Literal("dbinstance"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DBInstanceIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("eventbus"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("neptune"),
          resource: Schema.Literal("dbcluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DBClusterIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("vpcendpointservice"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ServiceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rum"),
          resource: Schema.Literal("appmonitor"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesisanalyticsv2"),
          resource: Schema.Literal("application"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApplicationName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["KeyId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kendra"),
          resource: Schema.Literal("index"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kendra"),
          resource: Schema.Literal("datasource"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("eks"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("athena"),
          resource: Schema.Literal("capacityreservation"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CapacityReservationName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("athena"),
          resource: Schema.Literal("workgroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("backup"),
          resource: Schema.Literal("backupvault"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BackupVaultName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudwatch"),
          resource: Schema.Literal("metricstream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("connect"),
          resource: Schema.Literal("instance"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InstanceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("datasync"),
          resource: Schema.Literal("agent"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AgentId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("datasync"),
          resource: Schema.Literal("task"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TaskId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("docdbelastic"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ResourceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("globaltable"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("volume"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VolumeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("host"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["HostId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("vpc"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VpcId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("capacityreservation"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("efs"),
          resource: Schema.Literal("filesystem"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileSystemId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("pipes"),
          resource: Schema.Literal("pipe"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ivschat"),
          resource: Schema.Literal("loggingconfiguration"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ResourceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("cacertificate"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("scheduledaudit"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ScheduledAuditName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("securityprofile"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["SecurityProfileName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("topicrule"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RuleName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("m2"),
          resource: Schema.Literal("application"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApplicationId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("mediatailor"),
          resource: Schema.Literal("channel"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ChannelName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("networkfirewall"),
          resource: Schema.Literal("firewall"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("redshiftserverless"),
          resource: Schema.Literal("namespace"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["NamespaceName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("redshiftserverless"),
          resource: Schema.Literal("workgroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["WorkgroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sagemaker"),
          resource: Schema.Literal("inferencecomponent"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InferenceComponentName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("transfer"),
          resource: Schema.Literal("connector"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ConnectorId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("transitgateway"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TransitGateway"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("vpnconnection"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VpnConnectionId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("vpclattice"),
          resource: Schema.Literal("service"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ServiceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("amplify"),
          resource: Schema.Literal("app"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appflow"),
          resource: Schema.Literal("flow"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FlowName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appsync"),
          resource: Schema.Literal("datasource"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DataSourceArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appsync"),
          resource: Schema.Literal("resolver"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ResolverArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("autoscaling"),
          resource: Schema.Literal("scalingpolicy"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("bedrock"),
          resource: Schema.Literal("guardrail"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["GuardrailArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("function"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FunctionARN"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecr"),
          resource: Schema.Literal("repository"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RepositoryName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("eventsourcemapping"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("transitgatewayattachment"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The value for the dimension, from 1–255 characters in length.",
    }),
  ]),
  Name: Schema.String.annotate({
    description:
      "The name of the dimension, from 1–255 characters in length. This dimension name must have been included when the metric was published.",
  }),
}).annotate({
  description:
    "Dimension is an embedded property of the ``AWS::CloudWatch::Alarm`` type. Dimensions are name/value pairs that can be associated with a CW metric. You can specify a maximum of 30 dimensions for a given metric.",
  identifier: "Dimension",
});

interface Dimension_1 {
  readonly Value:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "synthetics";
        readonly resource: "canary";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecs";
        readonly resource: "service";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "rule";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "route53";
        readonly resource: "hostedzone";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "table";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "targetgroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "autoscaling";
        readonly resource: "autoscalinggroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "natgateway";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "s3";
        readonly resource: "bucket";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "opensearchservice";
        readonly resource: "domain";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancing";
        readonly resource: "loadbalancer";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "route53";
        readonly resource: "healthcheck";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "distribution";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesisfirehose";
        readonly resource: "deliverystream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "stepfunctions";
        readonly resource: "activity";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rds";
        readonly resource: "dbcluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "instance";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "redshift";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "glue";
        readonly resource: "database";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "globalaccelerator";
        readonly resource: "accelerator";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "glue";
        readonly resource: "job";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rds";
        readonly resource: "dbinstance";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "neptune";
        readonly resource: "dbcluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpcendpointservice";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "rum";
        readonly resource: "appmonitor";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesisanalyticsv2";
        readonly resource: "application";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "key";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kendra";
        readonly resource: "index";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kendra";
        readonly resource: "datasource";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "eks";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "athena";
        readonly resource: "capacityreservation";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "athena";
        readonly resource: "workgroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "backup";
        readonly resource: "backupvault";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudwatch";
        readonly resource: "metricstream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "connect";
        readonly resource: "instance";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "datasync";
        readonly resource: "agent";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "datasync";
        readonly resource: "task";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "docdbelastic";
        readonly resource: "cluster";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "globaltable";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "volume";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "host";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "capacityreservation";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "efs";
        readonly resource: "filesystem";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "pipes";
        readonly resource: "pipe";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ivschat";
        readonly resource: "loggingconfiguration";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "cacertificate";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "scheduledaudit";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "securityprofile";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iot";
        readonly resource: "topicrule";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "m2";
        readonly resource: "application";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "mediatailor";
        readonly resource: "channel";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "networkfirewall";
        readonly resource: "firewall";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "redshiftserverless";
        readonly resource: "namespace";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "redshiftserverless";
        readonly resource: "workgroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sagemaker";
        readonly resource: "inferencecomponent";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "transfer";
        readonly resource: "connector";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "transitgateway";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpnconnection";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "vpclattice";
        readonly resource: "service";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "amplify";
        readonly resource: "app";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appflow";
        readonly resource: "flow";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "datasource";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "resolver";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "autoscaling";
        readonly resource: "scalingpolicy";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "bedrock";
        readonly resource: "guardrail";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ecr";
        readonly resource: "repository";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "eventsourcemapping";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "transitgatewayattachment";
      }>
    | string;
  readonly Name: string;
}

const Dimension_1 = Schema.Struct({
  Value: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("synthetics"),
          resource: Schema.Literal("canary"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sns"),
          resource: Schema.Literal("topic"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TopicName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("version"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ExecutedVersion"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecs"),
          resource: Schema.Literal("service"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("rule"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RuleName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("route53"),
          resource: Schema.Literal("hostedzone"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("table"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LoadBalancer"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("targetgroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TargetGroup"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("autoscaling"),
          resource: Schema.Literal("autoscalinggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AutoScalingGroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("natgateway"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["NatGatewayId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigatewayv2"),
          resource: Schema.Literal("api"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApiId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("opensearchservice"),
          resource: Schema.Literal("domain"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DomainName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancing"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("logs"),
          resource: Schema.Literal("loggroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LogGroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesis"),
          resource: Schema.Literal("stream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("route53"),
          resource: Schema.Literal("healthcheck"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["HealthCheckId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("distribution"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesisfirehose"),
          resource: Schema.Literal("deliverystream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DeliveryStreamName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("stepfunctions"),
          resource: Schema.Literal("activity"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rds"),
          resource: Schema.Literal("dbcluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DBClusterIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("instance"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InstanceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigateway"),
          resource: Schema.Literal("restapi"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RestApiName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("redshift"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClusterIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("glue"),
          resource: Schema.Literal("database"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cognito"),
          resource: Schema.Literal("userpool"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["UserPoolId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appsync"),
          resource: Schema.Literal("graphqlapi"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApiId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("globalaccelerator"),
          resource: Schema.Literal("accelerator"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Accelerator"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("glue"),
          resource: Schema.Literal("job"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rds"),
          resource: Schema.Literal("dbinstance"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DBInstanceIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("events"),
          resource: Schema.Literal("eventbus"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("neptune"),
          resource: Schema.Literal("dbcluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DBClusterIdentifier"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("vpcendpointservice"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ServiceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("rum"),
          resource: Schema.Literal("appmonitor"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesisanalyticsv2"),
          resource: Schema.Literal("application"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApplicationName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kms"),
          resource: Schema.Literal("key"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["KeyId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kendra"),
          resource: Schema.Literal("index"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kendra"),
          resource: Schema.Literal("datasource"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("eks"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("athena"),
          resource: Schema.Literal("capacityreservation"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["CapacityReservationName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("athena"),
          resource: Schema.Literal("workgroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("backup"),
          resource: Schema.Literal("backupvault"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BackupVaultName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudwatch"),
          resource: Schema.Literal("metricstream"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("connect"),
          resource: Schema.Literal("instance"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InstanceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("datasync"),
          resource: Schema.Literal("agent"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["AgentId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("datasync"),
          resource: Schema.Literal("task"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TaskId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("docdbelastic"),
          resource: Schema.Literal("cluster"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ResourceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("dynamodb"),
          resource: Schema.Literal("globaltable"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TableName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("volume"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VolumeId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("host"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["HostId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("vpc"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VpcId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("capacityreservation"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("efs"),
          resource: Schema.Literal("filesystem"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FileSystemId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("pipes"),
          resource: Schema.Literal("pipe"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ivschat"),
          resource: Schema.Literal("loggingconfiguration"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ResourceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("cacertificate"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("scheduledaudit"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ScheduledAuditName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("securityprofile"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["SecurityProfileName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("iot"),
          resource: Schema.Literal("topicrule"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RuleName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("m2"),
          resource: Schema.Literal("application"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ApplicationId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("mediatailor"),
          resource: Schema.Literal("channel"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ChannelName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("networkfirewall"),
          resource: Schema.Literal("firewall"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Name"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("redshiftserverless"),
          resource: Schema.Literal("namespace"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["NamespaceName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("redshiftserverless"),
          resource: Schema.Literal("workgroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["WorkgroupName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("sagemaker"),
          resource: Schema.Literal("inferencecomponent"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["InferenceComponentName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("transfer"),
          resource: Schema.Literal("connector"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ConnectorId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("transitgateway"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["TransitGateway"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("vpnconnection"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["VpnConnectionId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("vpclattice"),
          resource: Schema.Literal("service"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ServiceId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("amplify"),
          resource: Schema.Literal("app"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appflow"),
          resource: Schema.Literal("flow"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FlowName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appsync"),
          resource: Schema.Literal("datasource"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DataSourceArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("appsync"),
          resource: Schema.Literal("resolver"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ResolverArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("autoscaling"),
          resource: Schema.Literal("scalingpolicy"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("bedrock"),
          resource: Schema.Literal("guardrail"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["GuardrailArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("function"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["FunctionARN"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecr"),
          resource: Schema.Literal("repository"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RepositoryName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("lambda"),
          resource: Schema.Literal("eventsourcemapping"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("transitgatewayattachment"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The value for the dimension, from 1–255 characters in length.",
    }),
  ]),
  Name: Schema.String.annotate({
    description:
      "The name of the dimension, from 1–255 characters in length. This dimension name must have been included when the metric was published.",
  }),
}).annotate({
  description:
    "Dimension is an embedded property of the ``AWS::CloudWatch::Alarm`` type. Dimensions are name/value pairs that can be associated with a CW metric. You can specify a maximum of 30 dimensions for a given metric.",
  identifier: "Dimension_1",
});

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({
  description:
    "One of the key-value pairs associated with the alarm. Tags can help you organize and categorize your resources.",
  identifier: "Tag",
});

interface AlarmPromQLCriteria {
  readonly Query?: string;
  readonly PendingPeriod?: number;
  readonly RecoveryPeriod?: number;
}

const AlarmPromQLCriteria = Schema.Struct({
  Query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The PromQL query that the alarm evaluates. The query must return a result of vector type. Each entry in the vector result represents an alarm contributor.",
    }),
  ),
  PendingPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The duration, in seconds, that a contributor must be continuously breaching before it transitions to the ``ALARM`` state.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  RecoveryPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The duration, in seconds, that a contributor must continuously not be breaching before it transitions back to the ``OK`` state.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "Contains the configuration that determines how a PromQL alarm evaluates its contributors, including the query to run and the durations that define when contributors transition between states.",
  identifier: "AlarmPromQLCriteria",
});

interface Dimension_2 {
  readonly Value: string;
  readonly Name: string;
}

const Dimension_2 = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the dimension, from 1–255 characters in length.",
  }),
  Name: Schema.String.annotate({
    description:
      "The name of the dimension, from 1–255 characters in length. This dimension name must have been included when the metric was published.",
  }),
}).annotate({
  description:
    "Dimension is an embedded property of the ``AWS::CloudWatch::Alarm`` type. Dimensions are name/value pairs that can be associated with a CW metric. You can specify a maximum of 30 dimensions for a given metric.",
  identifier: "Dimension_2",
});

interface Metric {
  readonly MetricName?: string;
  readonly Dimensions?: ReadonlyArray<Dimension_1>;
  readonly Namespace?: string;
}

const Metric = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the metric that you want the alarm to watch. This is a required field.",
    }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension_1).annotate({
      description:
        "The metric dimensions that you want to be used for the metric that the alarm will watch.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: "The namespace of the metric that the alarm will watch.",
    }),
  ),
}).annotate({
  description:
    "The ``Metric`` property type represents a specific metric. ``Metric`` is a property of the [MetricStat](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudwatch-alarm-metricstat.html) property type.",
  identifier: "Metric",
});

interface EvaluationCriteria {
  readonly PromQLCriteria?: AlarmPromQLCriteria;
}

const EvaluationCriteria = Schema.Struct({
  PromQLCriteria: Schema.optionalKey(AlarmPromQLCriteria),
}).annotate({
  description:
    "The evaluation criteria for an alarm. This is a union type that currently supports ``PromQLCriteria``.",
  identifier: "EvaluationCriteria",
});

interface Metric_1 {
  readonly MetricName?: string;
  readonly Dimensions?: ReadonlyArray<Dimension_2>;
  readonly Namespace?: string;
}

const Metric_1 = Schema.Struct({
  MetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the metric that you want the alarm to watch. This is a required field.",
    }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension_2).annotate({
      description:
        "The metric dimensions that you want to be used for the metric that the alarm will watch.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: "The namespace of the metric that the alarm will watch.",
    }),
  ),
}).annotate({
  description:
    "The ``Metric`` property type represents a specific metric. ``Metric`` is a property of the [MetricStat](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudwatch-alarm-metricstat.html) property type.",
  identifier: "Metric_1",
});

interface MetricStat {
  readonly Period: number;
  readonly Metric: Metric;
  readonly Stat: string;
  readonly Unit?: string;
}

const MetricStat = Schema.Struct({
  Period: Schema.Number.annotate({
    description:
      "The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 20, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a ``PutMetricData`` call that includes a ``StorageResolution`` of 1 second.\n If the ``StartTime`` parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:\n  +  Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).\n  +  Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).\n  +  Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  Metric: Metric,
  Stat: Schema.String.annotate({
    description:
      "The statistic to return. It can include any CW statistic or extended statistic. For a list of valid values, see the table in [Statistics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic) in the *User Guide*.",
  }),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit to use for the returned data points. \n Valid values are: Seconds, Microseconds, Milliseconds, Bytes, Kilobytes, Megabytes, Gigabytes, Terabytes, Bits, Kilobits, Megabits, Gigabits, Terabits, Percent, Count, Bytes/Second, Kilobytes/Second, Megabytes/Second, Gigabytes/Second, Terabytes/Second, Bits/Second, Kilobits/Second, Megabits/Second, Gigabits/Second, Terabits/Second, Count/Second, or None.",
    }),
  ),
}).annotate({
  description:
    "This structure defines the metric to be returned, along with the statistics, period, and units.\n ``MetricStat`` is a property of the [MetricDataQuery](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudwatch-alarm-metricdataquery.html) property type.",
  identifier: "MetricStat",
});

interface MetricStat_1 {
  readonly Period: number;
  readonly Metric: Metric_1;
  readonly Stat: string;
  readonly Unit?: string;
}

const MetricStat_1 = Schema.Struct({
  Period: Schema.Number.annotate({
    description:
      "The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 20, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a ``PutMetricData`` call that includes a ``StorageResolution`` of 1 second.\n If the ``StartTime`` parameter specifies a time stamp that is greater than 3 hours ago, you must specify the period as follows or no data points in that time range is returned:\n  +  Start time between 3 hours and 15 days ago - Use a multiple of 60 seconds (1 minute).\n  +  Start time between 15 and 63 days ago - Use a multiple of 300 seconds (5 minutes).\n  +  Start time greater than 63 days ago - Use a multiple of 3600 seconds (1 hour).",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  Metric: Metric_1,
  Stat: Schema.String.annotate({
    description:
      "The statistic to return. It can include any CW statistic or extended statistic. For a list of valid values, see the table in [Statistics](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html#Statistic) in the *User Guide*.",
  }),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit to use for the returned data points. \n Valid values are: Seconds, Microseconds, Milliseconds, Bytes, Kilobytes, Megabytes, Gigabytes, Terabytes, Bits, Kilobits, Megabits, Gigabits, Terabits, Percent, Count, Bytes/Second, Kilobytes/Second, Megabytes/Second, Gigabytes/Second, Terabytes/Second, Bits/Second, Kilobits/Second, Megabits/Second, Gigabits/Second, Terabits/Second, Count/Second, or None.",
    }),
  ),
}).annotate({
  description:
    "This structure defines the metric to be returned, along with the statistics, period, and units.\n ``MetricStat`` is a property of the [MetricDataQuery](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudwatch-alarm-metricdataquery.html) property type.",
  identifier: "MetricStat_1",
});

interface MetricDataQuery {
  readonly Label?: string;
  readonly MetricStat?: MetricStat;
  readonly Id: string;
  readonly ReturnData?: boolean;
  readonly Expression?: string;
  readonly Period?: number;
  readonly AccountId?: string;
}

const MetricDataQuery = Schema.Struct({
  Label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CW dashboard widget, the label is shown. If ``Label`` is omitted, CW generates a default.",
    }),
  ),
  MetricStat: Schema.optionalKey(MetricStat),
  Id: Schema.String.annotate({
    description:
      "A short name used to tie this object to the results in the response. This name must be unique within a single call to ``GetMetricData``. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.",
  }),
  ReturnData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This option indicates whether to return the timestamps and raw data values of this metric.\n When you create an alarm based on a metric math expression, specify ``True`` for this value for only the one math expression that the alarm is based on. You must specify ``False`` for ``ReturnData`` for all the other metrics and expressions used in the alarm.\n This field is required.",
    }),
  ),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The math expression to be performed on the returned data, if this object is performing a math expression. This expression can use the ``Id`` of the other metrics to refer to those metrics, and can also use the ``Id`` of other expressions to use the result of those expressions. For more information about metric math expressions, see [Metric Math Syntax and Functions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax) in the *User Guide*.\n Within each MetricDataQuery object, you must specify either ``Expression`` or ``MetricStat`` but not both.",
    }),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 20, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a ``PutMetricData`` operation that includes a ``StorageResolution of 1 second``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the account where the metrics are located, if this is a cross-account alarm.",
    }),
  ),
}).annotate({
  description:
    "The ``MetricDataQuery`` property type specifies the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a math expression on metric data. \n Any expression used must return a single time series. For more information, see [Metric Math Syntax and Functions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax) in the *User Guide*.",
  identifier: "MetricDataQuery",
});

interface MetricDataQuery_1 {
  readonly Label?: string;
  readonly MetricStat?: MetricStat_1;
  readonly Id: string;
  readonly ReturnData?: boolean;
  readonly Expression?: string;
  readonly Period?: number;
  readonly AccountId?: string;
}

const MetricDataQuery_1 = Schema.Struct({
  Label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A human-readable label for this metric or expression. This is especially useful if this is an expression, so that you know what the value represents. If the metric or expression is shown in a CW dashboard widget, the label is shown. If ``Label`` is omitted, CW generates a default.",
    }),
  ),
  MetricStat: Schema.optionalKey(MetricStat_1),
  Id: Schema.String.annotate({
    description:
      "A short name used to tie this object to the results in the response. This name must be unique within a single call to ``GetMetricData``. If you are performing math expressions on this set of data, this name represents that data and can serve as a variable in the mathematical expression. The valid characters are letters, numbers, and underscore. The first character must be a lowercase letter.",
  }),
  ReturnData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This option indicates whether to return the timestamps and raw data values of this metric.\n When you create an alarm based on a metric math expression, specify ``True`` for this value for only the one math expression that the alarm is based on. You must specify ``False`` for ``ReturnData`` for all the other metrics and expressions used in the alarm.\n This field is required.",
    }),
  ),
  Expression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The math expression to be performed on the returned data, if this object is performing a math expression. This expression can use the ``Id`` of the other metrics to refer to those metrics, and can also use the ``Id`` of other expressions to use the result of those expressions. For more information about metric math expressions, see [Metric Math Syntax and Functions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax) in the *User Guide*.\n Within each MetricDataQuery object, you must specify either ``Expression`` or ``MetricStat`` but not both.",
    }),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The granularity, in seconds, of the returned data points. For metrics with regular resolution, a period can be as short as one minute (60 seconds) and must be a multiple of 60. For high-resolution metrics that are collected at intervals of less than one minute, the period can be 1, 5, 10, 20, 30, 60, or any multiple of 60. High-resolution metrics are those metrics stored by a ``PutMetricData`` operation that includes a ``StorageResolution of 1 second``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the account where the metrics are located, if this is a cross-account alarm.",
    }),
  ),
}).annotate({
  description:
    "The ``MetricDataQuery`` property type specifies the metric data to return, and whether this call is just retrieving a batch set of data for one metric, or is performing a math expression on metric data. \n Any expression used must return a single time series. For more information, see [Metric Math Syntax and Functions](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/using-metric-math.html#metric-math-syntax) in the *User Guide*.",
  identifier: "MetricDataQuery_1",
});

export interface AWSAlarmProps {
  readonly ThresholdMetricId?: string;
  readonly EvaluateLowSampleCountPercentile?: string;
  readonly ExtendedStatistic?: string;
  readonly ComparisonOperator?: string;
  readonly TreatMissingData?: string;
  readonly Dimensions?: ReadonlyArray<Dimension>;
  readonly Period?: number;
  readonly EvaluationPeriods?: number;
  readonly Unit?: string;
  readonly Namespace?: string;
  readonly OKActions?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string
  >;
  readonly AlarmActions?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "applicationautoscaling";
        readonly resource: "scalingpolicy";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "autoscaling";
        readonly resource: "scalingpolicy";
      }>
    | string
  >;
  readonly MetricName?: string;
  readonly ActionsEnabled?: boolean;
  readonly Metrics?: ReadonlyArray<MetricDataQuery>;
  readonly AlarmDescription?: string;
  readonly AlarmName?: string;
  readonly Statistic?: string;
  readonly InsufficientDataActions?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string
  >;
  readonly DatapointsToAlarm?: number;
  readonly Threshold?: number;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly EvaluationCriteria?: EvaluationCriteria;
  readonly EvaluationInterval?: number;
}

export const AWSAlarmResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudwatch",
  resource: "alarm",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AlarmName"]],
  },
  primaryIdentifier: ["/properties/AlarmName"],
});

export const AWSAlarmPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ThresholdMetricId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "In an alarm based on an anomaly detection model, this is the ID of the ``ANOMALY_DETECTION_BAND`` function used as the threshold for the alarm.",
      }),
    ),
    EvaluateLowSampleCountPercentile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Used only for alarms based on percentiles. If ``ignore``, the alarm state does not change during periods with too few data points to be statistically significant. If ``evaluate`` or this parameter is not used, the alarm is always evaluated and possibly changes state no matter how many data points are available.",
      }),
    ),
    ExtendedStatistic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The percentile statistic for the metric associated with the alarm. Specify a value between p0.0 and p100.\n For an alarm based on a metric, you must specify either ``Statistic`` or ``ExtendedStatistic`` but not both.\n For an alarm based on a math expression, you can't specify ``ExtendedStatistic``. Instead, you use ``Metrics``.",
      }),
    ),
    ComparisonOperator: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.",
      }),
    ),
    TreatMissingData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Sets how this alarm is to handle missing data points. Valid values are ``breaching``, ``notBreaching``, ``ignore``, and ``missing``. For more information, see [Configuring How Alarms Treat Missing Data](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data) in the *Amazon User Guide*.\n If you omit this parameter, the default behavior of ``missing`` is used.",
      }),
    ),
    Dimensions: Schema.optionalKey(
      Schema.Array(Dimension).annotate({
        description:
          "The dimensions for the metric associated with the alarm. For an alarm based on a math expression, you can't specify ``Dimensions``. Instead, you use ``Metrics``.",
      }),
    ),
    Period: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The period, in seconds, over which the statistic is applied. This is required for an alarm based on a metric. Valid values are 10, 20, 30, 60, and any multiple of 60.\n For an alarm based on a math expression, you can't specify ``Period``, and instead you use the ``Metrics`` parameter.\n *Minimum:* 10",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    EvaluationPeriods: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The number of periods over which data is compared to the specified threshold. If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies that number. If you are setting an "M out of N" alarm, this value is the N, and ``DatapointsToAlarm`` is the M.\n For more information, see [Evaluating an Alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation) in the *User Guide*.',
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Unit: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The unit of the metric associated with the alarm. Specify this only if you are creating an alarm based on a single metric. Do not specify this if you are specifying a ``Metrics`` array.\n  You can specify the following values: Seconds, Microseconds, Milliseconds, Bytes, Kilobytes, Megabytes, Gigabytes, Terabytes, Bits, Kilobits, Megabits, Gigabits, Terabits, Percent, Count, Bytes/Second, Kilobytes/Second, Megabytes/Second, Gigabytes/Second, Terabytes/Second, Bits/Second, Kilobits/Second, Megabits/Second, Gigabits/Second, Terabits/Second, Count/Second, or None.",
      }),
    ),
    Namespace: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The namespace of the metric associated with the alarm. This is required for an alarm based on a metric. For an alarm based on a math expression, you can't specify ``Namespace`` and you use ``Metrics`` instead.\n For a list of namespaces for metrics from AWS services, see [Services That Publish Metrics.](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html)",
      }),
    ),
    OKActions: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("sns"),
                resource: Schema.Literal("topic"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["TopicArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description:
          "The actions to execute when this alarm transitions to the ``OK`` state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
      }),
    ),
    AlarmActions: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("sns"),
                resource: Schema.Literal("topic"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["TopicArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("applicationautoscaling"),
                resource: Schema.Literal("scalingpolicy"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("autoscaling"),
                resource: Schema.Literal("scalingpolicy"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Arn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description:
          "The list of actions to execute when this alarm transitions into an ALARM state from any other state. Specify each action as an Amazon Resource Name (ARN). For more information about creating alarms and the actions that you can specify, see [PutMetricAlarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutMetricAlarm.html) in the *API Reference*.",
      }),
    ),
    MetricName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the metric associated with the alarm. This is required for an alarm based on a metric. For an alarm based on a math expression, you use ``Metrics`` instead and you can't specify ``MetricName``.",
      }),
    ),
    ActionsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether actions should be executed during any changes to the alarm state. The default is TRUE.",
      }),
    ),
    Metrics: Schema.optionalKey(
      Schema.Array(MetricDataQuery)
        .annotate({
          description:
            "An array that enables you to create an alarm based on the result of a metric math expression. Each item in the array either retrieves a metric or performs a math expression.\n If you specify the ``Metrics`` parameter, you cannot specify ``MetricName``, ``Dimensions``, ``Period``, ``Namespace``, ``Statistic``, ``ExtendedStatistic``, or ``Unit``.",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    AlarmDescription: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the alarm." }),
    ),
    AlarmName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the alarm. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the alarm name. \n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
      }),
    ),
    Statistic: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The statistic for the metric associated with the alarm, other than percentile. For percentile statistics, use ``ExtendedStatistic``.\n For an alarm based on a metric, you must specify either ``Statistic`` or ``ExtendedStatistic`` but not both.\n For an alarm based on a math expression, you can't specify ``Statistic``. Instead, you use ``Metrics``.",
      }),
    ),
    InsufficientDataActions: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("sns"),
                resource: Schema.Literal("topic"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["TopicArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String,
        ]),
      ).annotate({
        description:
          "The actions to execute when this alarm transitions to the ``INSUFFICIENT_DATA`` state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
      }),
    ),
    DatapointsToAlarm: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The number of datapoints that must be breaching to trigger the alarm. This is used only if you are setting an "M out of N" alarm. In that case, this value is the M, and the value that you set for ``EvaluationPeriods`` is the N value. For more information, see [Evaluating an Alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation) in the *User Guide*.\n If you omit this parameter, CW uses the same value here that you set for ``EvaluationPeriods``, and the alarm goes to alarm state if that many consecutive periods are breaching.',
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Threshold: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The value to compare with the specified statistic.",
      }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description:
            "A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags with an alarm. To be able to associate tags with the alarm when you create the alarm, you must have the ``cloudwatch:TagResource`` permission.\n Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.",
        })
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        )
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    EvaluationCriteria: Schema.optionalKey(EvaluationCriteria),
    EvaluationInterval: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The frequency, in seconds, at which the alarm is evaluated.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
  }),
  AWSAlarmResourceSchema,
);

export interface AWSAlarmOutputs {
  readonly Arn?: string;
  readonly AlarmName?: string;
}

export const AWSAlarmOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the alarm. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the alarm name. \n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
});

export interface AWSAlarmRequest {
  readonly ThresholdMetricId?: string;
  readonly EvaluateLowSampleCountPercentile?: string;
  readonly ExtendedStatistic?: string;
  readonly ComparisonOperator?: string;
  readonly TreatMissingData?: string;
  readonly Dimensions?: ReadonlyArray<Dimension_2>;
  readonly Period?: number;
  readonly EvaluationPeriods?: number;
  readonly Unit?: string;
  readonly Namespace?: string;
  readonly OKActions?: ReadonlyArray<string>;
  readonly AlarmActions?: ReadonlyArray<string>;
  readonly MetricName?: string;
  readonly ActionsEnabled?: boolean;
  readonly Metrics?: ReadonlyArray<MetricDataQuery_1>;
  readonly AlarmDescription?: string;
  readonly AlarmName?: string;
  readonly Statistic?: string;
  readonly InsufficientDataActions?: ReadonlyArray<string>;
  readonly DatapointsToAlarm?: number;
  readonly Threshold?: number;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly EvaluationCriteria?: EvaluationCriteria;
  readonly EvaluationInterval?: number;
}

export const AWSAlarmRequestSchema = Schema.Struct({
  ThresholdMetricId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "In an alarm based on an anomaly detection model, this is the ID of the ``ANOMALY_DETECTION_BAND`` function used as the threshold for the alarm.",
    }),
  ),
  EvaluateLowSampleCountPercentile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Used only for alarms based on percentiles. If ``ignore``, the alarm state does not change during periods with too few data points to be statistically significant. If ``evaluate`` or this parameter is not used, the alarm is always evaluated and possibly changes state no matter how many data points are available.",
    }),
  ),
  ExtendedStatistic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The percentile statistic for the metric associated with the alarm. Specify a value between p0.0 and p100.\n For an alarm based on a metric, you must specify either ``Statistic`` or ``ExtendedStatistic`` but not both.\n For an alarm based on a math expression, you can't specify ``ExtendedStatistic``. Instead, you use ``Metrics``.",
    }),
  ),
  ComparisonOperator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The arithmetic operation to use when comparing the specified statistic and threshold. The specified statistic value is used as the first operand.",
    }),
  ),
  TreatMissingData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Sets how this alarm is to handle missing data points. Valid values are ``breaching``, ``notBreaching``, ``ignore``, and ``missing``. For more information, see [Configuring How Alarms Treat Missing Data](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarms-and-missing-data) in the *Amazon User Guide*.\n If you omit this parameter, the default behavior of ``missing`` is used.",
    }),
  ),
  Dimensions: Schema.optionalKey(
    Schema.Array(Dimension_2).annotate({
      description:
        "The dimensions for the metric associated with the alarm. For an alarm based on a math expression, you can't specify ``Dimensions``. Instead, you use ``Metrics``.",
    }),
  ),
  Period: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The period, in seconds, over which the statistic is applied. This is required for an alarm based on a metric. Valid values are 10, 20, 30, 60, and any multiple of 60.\n For an alarm based on a math expression, you can't specify ``Period``, and instead you use the ``Metrics`` parameter.\n *Minimum:* 10",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  EvaluationPeriods: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of periods over which data is compared to the specified threshold. If you are setting an alarm that requires that a number of consecutive data points be breaching to trigger the alarm, this value specifies that number. If you are setting an "M out of N" alarm, this value is the N, and ``DatapointsToAlarm`` is the M.\n For more information, see [Evaluating an Alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation) in the *User Guide*.',
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of the metric associated with the alarm. Specify this only if you are creating an alarm based on a single metric. Do not specify this if you are specifying a ``Metrics`` array.\n  You can specify the following values: Seconds, Microseconds, Milliseconds, Bytes, Kilobytes, Megabytes, Gigabytes, Terabytes, Bits, Kilobits, Megabits, Gigabits, Terabits, Percent, Count, Bytes/Second, Kilobytes/Second, Megabytes/Second, Gigabytes/Second, Terabytes/Second, Bits/Second, Kilobits/Second, Megabits/Second, Gigabits/Second, Terabits/Second, Count/Second, or None.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace of the metric associated with the alarm. This is required for an alarm based on a metric. For an alarm based on a math expression, you can't specify ``Namespace`` and you use ``Metrics`` instead.\n For a list of namespaces for metrics from AWS services, see [Services That Publish Metrics.](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/aws-services-cloudwatch-metrics.html)",
    }),
  ),
  OKActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The actions to execute when this alarm transitions to the ``OK`` state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
    }),
  ),
  AlarmActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The list of actions to execute when this alarm transitions into an ALARM state from any other state. Specify each action as an Amazon Resource Name (ARN). For more information about creating alarms and the actions that you can specify, see [PutMetricAlarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_PutMetricAlarm.html) in the *API Reference*.",
    }),
  ),
  MetricName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the metric associated with the alarm. This is required for an alarm based on a metric. For an alarm based on a math expression, you use ``Metrics`` instead and you can't specify ``MetricName``.",
    }),
  ),
  ActionsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether actions should be executed during any changes to the alarm state. The default is TRUE.",
    }),
  ),
  Metrics: Schema.optionalKey(
    Schema.Array(MetricDataQuery_1)
      .annotate({
        description:
          "An array that enables you to create an alarm based on the result of a metric math expression. Each item in the array either retrieves a metric or performs a math expression.\n If you specify the ``Metrics`` parameter, you cannot specify ``MetricName``, ``Dimensions``, ``Period``, ``Namespace``, ``Statistic``, ``ExtendedStatistic``, or ``Unit``.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  AlarmDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the alarm." }),
  ),
  AlarmName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the alarm. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the alarm name. \n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
  Statistic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The statistic for the metric associated with the alarm, other than percentile. For percentile statistics, use ``ExtendedStatistic``.\n For an alarm based on a metric, you must specify either ``Statistic`` or ``ExtendedStatistic`` but not both.\n For an alarm based on a math expression, you can't specify ``Statistic``. Instead, you use ``Metrics``.",
    }),
  ),
  InsufficientDataActions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The actions to execute when this alarm transitions to the ``INSUFFICIENT_DATA`` state from any other state. Each action is specified as an Amazon Resource Name (ARN).",
    }),
  ),
  DatapointsToAlarm: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The number of datapoints that must be breaching to trigger the alarm. This is used only if you are setting an "M out of N" alarm. In that case, this value is the M, and the value that you set for ``EvaluationPeriods`` is the N value. For more information, see [Evaluating an Alarm](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/AlarmThatSendsEmail.html#alarm-evaluation) in the *User Guide*.\n If you omit this parameter, CW uses the same value here that you set for ``EvaluationPeriods``, and the alarm goes to alarm state if that many consecutive periods are breaching.',
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Threshold: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The value to compare with the specified statistic.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags with an alarm. To be able to associate tags with the alarm when you create the alarm, you must have the ``cloudwatch:TagResource`` permission.\n Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values.",
      })
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  EvaluationCriteria: Schema.optionalKey(EvaluationCriteria),
  EvaluationInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The frequency, in seconds, at which the alarm is evaluated.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
});

/**
 * The AWSAlarmRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSAlarmRelationshipIssues = [
  {
    propertyPath: ["Dimensions", "*", "Value"],
    sourceType: "AWS::Lambda::Function",
    sourceProperties: [["FunctionName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["Dimensions", "*", "Value"],
    sourceType: "AWS::SQS::Queue",
    sourceProperties: [["QueueName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["Dimensions", "*", "Value"],
    sourceType: "AWS::StepFunctions::StateMachine",
    sourceProperties: [["Arn"], ["Name"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["Dimensions", "*", "Value"],
    sourceType: "AWS::Logs::SubscriptionFilter",
    sourceProperties: [["FilterName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["Dimensions", "*", "Value"],
    sourceType: "AWS::ApiGateway::Stage",
    sourceProperties: [["RestApiId"], ["StageName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["Dimensions", "*", "Value"],
    sourceType: "AWS::Cognito::UserPoolClient",
    sourceProperties: [["UserPoolId"], ["ClientId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "Metrics",
      "*",
      "MetricStat",
      "Metric",
      "Dimensions",
      "*",
      "Value",
    ],
    sourceType: "AWS::Lambda::Function",
    sourceProperties: [["FunctionName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "Metrics",
      "*",
      "MetricStat",
      "Metric",
      "Dimensions",
      "*",
      "Value",
    ],
    sourceType: "AWS::SQS::Queue",
    sourceProperties: [["QueueName"], ["Arn"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "Metrics",
      "*",
      "MetricStat",
      "Metric",
      "Dimensions",
      "*",
      "Value",
    ],
    sourceType: "AWS::StepFunctions::StateMachine",
    sourceProperties: [["Arn"], ["Name"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "Metrics",
      "*",
      "MetricStat",
      "Metric",
      "Dimensions",
      "*",
      "Value",
    ],
    sourceType: "AWS::Logs::SubscriptionFilter",
    sourceProperties: [["FilterName"], ["LogGroupName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "Metrics",
      "*",
      "MetricStat",
      "Metric",
      "Dimensions",
      "*",
      "Value",
    ],
    sourceType: "AWS::ApiGateway::Stage",
    sourceProperties: [["RestApiId"], ["StageName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: [
      "Metrics",
      "*",
      "MetricStat",
      "Metric",
      "Dimensions",
      "*",
      "Value",
    ],
    sourceType: "AWS::Cognito::UserPoolClient",
    sourceProperties: [["UserPoolId"], ["ClientId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSAlarmResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudwatch"),
  resource: Schema.Literal("alarm"),
});

/**
 * The AWSAlarmResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSAlarmResource<Props = AWSAlarmProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudwatch";
  readonly resource: "alarm";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cloudwatch",
        resource: "alarm",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSAlarmOutputs>["Arn"] {
    const value: Required<AWSAlarmOutputs>["Arn"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Arn",
      Schema.requiredKey(AWSAlarmOutputsSchema.fields.Arn),
    );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AlarmName(): Required<AWSAlarmOutputs>["AlarmName"] {
    const value: Required<AWSAlarmOutputs>["AlarmName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AlarmName",
        Schema.requiredKey(AWSAlarmOutputsSchema.fields.AlarmName),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSAlarmDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAlarmResource<Props> {
  const resource: AWSAlarmResource<Props> = new AWSAlarmResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSAlarm resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSAlarm = Effect.fn("AWSAlarm")(function* (input: {
  logicalId: string;
  props: AWSAlarmProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSAlarmPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSAlarmResourceTypeSchema, {
    propsSchema: AWSAlarmPropsSchema,
    requestSchema: AWSAlarmRequestSchema,
    outputsSchema: AWSAlarmOutputsSchema,
    props,
  });

  const resource: AWSAlarmResource = createAWSAlarmDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
