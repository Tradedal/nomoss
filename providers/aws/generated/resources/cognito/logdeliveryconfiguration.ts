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

const CloudWatchLogsConfiguration = Schema.Struct({
  LogGroupArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CloudWatchLogsConfiguration" });

const S3Configuration = Schema.Struct({
  BucketArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Configuration" });

const FirehoseConfiguration = Schema.Struct({
  StreamArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FirehoseConfiguration" });

const LogConfiguration = Schema.Struct({
  LogLevel: Schema.optionalKey(Schema.String),
  EventSource: Schema.optionalKey(Schema.String),
  CloudWatchLogsConfiguration: Schema.optionalKey(CloudWatchLogsConfiguration),
  S3Configuration: Schema.optionalKey(S3Configuration),
  FirehoseConfiguration: Schema.optionalKey(FirehoseConfiguration),
}).annotate({ identifier: "LogConfiguration" });

const LogConfigurations = Schema.Array(LogConfiguration).annotate({
  identifier: "LogConfigurations",
});

const ResourceInputProperties = Schema.Struct({
  UserPoolId: Schema.String,
  LogConfigurations: Schema.optionalKey(LogConfigurations),
});

export type AWSLogDeliveryConfigurationProps =
  typeof AWSLogDeliveryConfigurationPropsSchema.Type;

export const AWSLogDeliveryConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "logdeliveryconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSLogDeliveryConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLogDeliveryConfigurationResourceSchema,
);

export type AWSLogDeliveryConfigurationOutputs =
  typeof AWSLogDeliveryConfigurationOutputsSchema.Type;

export const AWSLogDeliveryConfigurationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSLogDeliveryConfigurationRequest =
  typeof AWSLogDeliveryConfigurationRequestSchema.Type;

export const AWSLogDeliveryConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSLogDeliveryConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLogDeliveryConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("logdeliveryconfiguration"),
});

/**
 * The AWSLogDeliveryConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLogDeliveryConfigurationResource<
  Props = AWSLogDeliveryConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSLogDeliveryConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSLogDeliveryConfigurationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSLogDeliveryConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLogDeliveryConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLogDeliveryConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLogDeliveryConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLogDeliveryConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLogDeliveryConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLogDeliveryConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLogDeliveryConfigurationResource(fields);
}

/**
 * The AWSLogDeliveryConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLogDeliveryConfiguration = Effect.fn(
  "AWSLogDeliveryConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLogDeliveryConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLogDeliveryConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLogDeliveryConfigurationResourceTypeSchema,
    {
      propsSchema: AWSLogDeliveryConfigurationPropsSchema,
      requestSchema: AWSLogDeliveryConfigurationRequestSchema,
      outputsSchema: AWSLogDeliveryConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLogDeliveryConfigurationResource =
    createAWSLogDeliveryConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
