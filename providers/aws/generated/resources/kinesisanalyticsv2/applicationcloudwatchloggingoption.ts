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

const CloudWatchLoggingOption = Schema.Struct({
  LogStreamARN: Schema.String,
}).annotate({ identifier: "CloudWatchLoggingOption" });

const ResourceInputProperties = Schema.Struct({
  ApplicationName: Schema.String,
  CloudWatchLoggingOption: CloudWatchLoggingOption,
});

export type AWSApplicationCloudWatchLoggingOptionProps =
  typeof AWSApplicationCloudWatchLoggingOptionPropsSchema.Type;

export const AWSApplicationCloudWatchLoggingOptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kinesisanalyticsv2",
    resource: "applicationcloudwatchloggingoption",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSApplicationCloudWatchLoggingOptionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSApplicationCloudWatchLoggingOptionResourceSchema,
  );

export type AWSApplicationCloudWatchLoggingOptionOutputs =
  typeof AWSApplicationCloudWatchLoggingOptionOutputsSchema.Type;

export const AWSApplicationCloudWatchLoggingOptionOutputsSchema = Schema.Struct(
  { Id: Schema.optionalKey(Schema.String) },
);

export type AWSApplicationCloudWatchLoggingOptionRequest =
  typeof AWSApplicationCloudWatchLoggingOptionRequestSchema.Type;

export const AWSApplicationCloudWatchLoggingOptionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSApplicationCloudWatchLoggingOptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationCloudWatchLoggingOptionResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("kinesisanalyticsv2"),
    resource: Schema.tag("applicationcloudwatchloggingoption"),
  });

/**
 * The AWSApplicationCloudWatchLoggingOptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationCloudWatchLoggingOptionResource<
  Props = AWSApplicationCloudWatchLoggingOptionProps,
> extends ResourceDeclaration<
  typeof AWSApplicationCloudWatchLoggingOptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSApplicationCloudWatchLoggingOptionOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSApplicationCloudWatchLoggingOptionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApplicationCloudWatchLoggingOptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationCloudWatchLoggingOptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationCloudWatchLoggingOptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSApplicationCloudWatchLoggingOptionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationCloudWatchLoggingOptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationCloudWatchLoggingOptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationCloudWatchLoggingOptionResource(fields);
}

/**
 * The AWSApplicationCloudWatchLoggingOption function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationCloudWatchLoggingOption = Effect.fn(
  "AWSApplicationCloudWatchLoggingOption",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationCloudWatchLoggingOptionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApplicationCloudWatchLoggingOptionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationCloudWatchLoggingOptionResourceTypeSchema,
    {
      propsSchema: AWSApplicationCloudWatchLoggingOptionPropsSchema,
      requestSchema: AWSApplicationCloudWatchLoggingOptionRequestSchema,
      outputsSchema: AWSApplicationCloudWatchLoggingOptionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationCloudWatchLoggingOptionResource =
    createAWSApplicationCloudWatchLoggingOptionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
