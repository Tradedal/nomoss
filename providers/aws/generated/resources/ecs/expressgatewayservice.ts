// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ExpressGatewayRepositoryCredentials = Schema.Struct({
  CredentialsParameter: Schema.String,
}).annotate({ identifier: "ExpressGatewayRepositoryCredentials" });

const Secret = Schema.Struct({
  ValueFrom: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "Secret" });

const ExpressGatewayServiceAwsLogsConfiguration = Schema.Struct({
  LogStreamPrefix: Schema.String,
  LogGroup: Schema.String,
}).annotate({ identifier: "ExpressGatewayServiceAwsLogsConfiguration" });

const KeyValuePair = Schema.Struct({
  Value: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "KeyValuePair" });

const ExpressGatewayContainer = Schema.Struct({
  RepositoryCredentials: Schema.optionalKey(
    ExpressGatewayRepositoryCredentials,
  ),
  Secrets: Schema.optionalKey(Schema.Array(Secret)),
  Command: Schema.optionalKey(Schema.Array(Schema.String)),
  AwsLogsConfiguration: Schema.optionalKey(
    ExpressGatewayServiceAwsLogsConfiguration,
  ),
  ContainerPort: Schema.optionalKey(Schema.Int),
  Environment: Schema.optionalKey(Schema.Array(KeyValuePair)),
  Image: Schema.String,
}).annotate({ identifier: "ExpressGatewayContainer" });

const ExpressGatewayServiceScalingMetric = Schema.Literals([
  "AVERAGE_CPU",
  "AVERAGE_MEMORY",
  "REQUEST_COUNT_PER_TARGET",
]).annotate({ identifier: "ExpressGatewayServiceScalingMetric" });

const ExpressGatewayScalingTarget = Schema.Struct({
  MinTaskCount: Schema.optionalKey(Schema.Int),
  MaxTaskCount: Schema.optionalKey(Schema.Int),
  AutoScalingMetric: Schema.optionalKey(ExpressGatewayServiceScalingMetric),
  AutoScalingTargetValue: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "ExpressGatewayScalingTarget" });

const ExpressGatewayServiceNetworkConfiguration = Schema.Struct({
  SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  Subnets: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ExpressGatewayServiceNetworkConfiguration" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TaskRoleArn: Schema.optionalKey(Schema.String),
  PrimaryContainer: Schema.optionalKey(ExpressGatewayContainer),
  Memory: Schema.optionalKey(Schema.String),
  HealthCheckPath: Schema.optionalKey(Schema.String),
  Cluster: Schema.optionalKey(Schema.String),
  Cpu: Schema.optionalKey(Schema.String),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  InfrastructureRoleArn: Schema.String,
  ScalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
  ServiceName: Schema.optionalKey(Schema.String),
  NetworkConfiguration: Schema.optionalKey(
    ExpressGatewayServiceNetworkConfiguration,
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  TaskDefinitionArn: Schema.optionalKey(Schema.String),
});

const AccessType = Schema.Literals(["PUBLIC", "PRIVATE"]).annotate({
  identifier: "AccessType",
});

const IngressPathSummary = Schema.Struct({
  Endpoint: Schema.optionalKey(Schema.String),
  AccessType: Schema.optionalKey(AccessType),
}).annotate({ identifier: "IngressPathSummary" });

const ExpressGatewayServiceConfiguration = Schema.Struct({
  ServiceRevisionArn: Schema.optionalKey(Schema.String),
  ExecutionRoleArn: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(Schema.String),
  ScalingTarget: Schema.optionalKey(ExpressGatewayScalingTarget),
  IngressPaths: Schema.optionalKey(Schema.Array(IngressPathSummary)),
  PrimaryContainer: Schema.optionalKey(ExpressGatewayContainer),
  Memory: Schema.optionalKey(Schema.String),
  HealthCheckPath: Schema.optionalKey(Schema.String),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Cpu: Schema.optionalKey(Schema.String),
  NetworkConfiguration: Schema.optionalKey(
    ExpressGatewayServiceNetworkConfiguration,
  ),
  TaskDefinitionArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExpressGatewayServiceConfiguration" });

const ExpressGatewayServiceStatusCode = Schema.Literals([
  "ACTIVE",
  "DRAINING",
  "INACTIVE",
]).annotate({ identifier: "ExpressGatewayServiceStatusCode" });

const ExpressGatewayServiceStatus = Schema.Struct({
  StatusCode: Schema.optionalKey(ExpressGatewayServiceStatusCode),
}).annotate({ identifier: "ExpressGatewayServiceStatus" });

const IngressPathArns = Schema.Struct({
  ListenerArn: Schema.optionalKey(Schema.String),
  LoadBalancerArn: Schema.optionalKey(Schema.String),
  TargetGroupArns: Schema.optionalKey(Schema.Array(Schema.String)),
  ListenerRuleArn: Schema.optionalKey(Schema.String),
  LoadBalancerSecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  CertificateArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IngressPathArns" });

const AutoScalingArns = Schema.Struct({
  ScalableTarget: Schema.optionalKey(Schema.String),
  ApplicationAutoScalingPolicies: Schema.optionalKey(
    Schema.Array(Schema.String),
  ),
}).annotate({ identifier: "AutoScalingArns" });

const ECSManagedResourceArns = Schema.Struct({
  LogGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  ServiceSecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  MetricAlarms: Schema.optionalKey(Schema.Array(Schema.String)),
  IngressPath: Schema.optionalKey(IngressPathArns),
  AutoScaling: Schema.optionalKey(AutoScalingArns),
}).annotate({ identifier: "ECSManagedResourceArns" });

export type AWSExpressGatewayServiceProps =
  typeof AWSExpressGatewayServicePropsSchema.Type;

export const AWSExpressGatewayServiceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecs",
    resource: "expressgatewayservice",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ServiceName"],
        ["Cluster"],
        ["InfrastructureRoleArn"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/ServiceArn"],
  });

export const AWSExpressGatewayServicePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSExpressGatewayServiceResourceSchema,
);

export type AWSExpressGatewayServiceOutputs =
  typeof AWSExpressGatewayServiceOutputsSchema.Type;

export const AWSExpressGatewayServiceOutputsSchema = Schema.Struct({
  ServiceArn: Schema.optionalKey(Schema.String),
  ActiveConfigurations: Schema.optionalKey(
    Schema.Array(ExpressGatewayServiceConfiguration),
  ),
  Status: Schema.optionalKey(ExpressGatewayServiceStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Endpoint: Schema.optionalKey(Schema.String),
  ECSManagedResourceArns: Schema.optionalKey(ECSManagedResourceArns),
});

export type AWSExpressGatewayServiceRequest =
  typeof AWSExpressGatewayServiceRequestSchema.Type;

export const AWSExpressGatewayServiceRequestSchema = ResourceInputProperties;

/**
 * The AWSExpressGatewayServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExpressGatewayServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecs"),
  resource: Schema.tag("expressgatewayservice"),
});

/**
 * The AWSExpressGatewayServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExpressGatewayServiceResource<
  Props = AWSExpressGatewayServiceProps,
> extends ResourceDeclaration<
  typeof AWSExpressGatewayServiceResourceTypeSchema.Type,
  Props
> {
  /**
   * The ServiceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn() {
    return this.readOutput(
      "ServiceArn",
      Schema.requiredKey(
        AWSExpressGatewayServiceOutputsSchema.fields.ServiceArn,
      ),
    );
  }
  /**
   * The ActiveConfigurations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActiveConfigurations() {
    return this.readOutput(
      "ActiveConfigurations",
      Schema.requiredKey(
        AWSExpressGatewayServiceOutputsSchema.fields.ActiveConfigurations,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSExpressGatewayServiceOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSExpressGatewayServiceOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSExpressGatewayServiceOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSExpressGatewayServiceOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The ECSManagedResourceArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ECSManagedResourceArns() {
    return this.readOutput(
      "ECSManagedResourceArns",
      Schema.requiredKey(
        AWSExpressGatewayServiceOutputsSchema.fields.ECSManagedResourceArns,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSExpressGatewayServiceOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSExpressGatewayServiceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSExpressGatewayServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExpressGatewayServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExpressGatewayServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExpressGatewayServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExpressGatewayServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExpressGatewayServiceResource(fields);
}

/**
 * The AWSExpressGatewayService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExpressGatewayService = Effect.fn("AWSExpressGatewayService")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSExpressGatewayServiceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSExpressGatewayServicePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSExpressGatewayServiceResourceTypeSchema,
      {
        propsSchema: AWSExpressGatewayServicePropsSchema,
        requestSchema: AWSExpressGatewayServiceRequestSchema,
        outputsSchema: AWSExpressGatewayServiceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSExpressGatewayServiceResource =
      createAWSExpressGatewayServiceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
