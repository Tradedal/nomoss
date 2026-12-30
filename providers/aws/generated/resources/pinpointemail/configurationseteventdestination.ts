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

const SnsDestination = Schema.Struct({ TopicArn: Schema.String }).annotate({
  identifier: "SnsDestination",
});

const DimensionConfiguration = Schema.Struct({
  DimensionValueSource: Schema.String,
  DefaultDimensionValue: Schema.String,
  DimensionName: Schema.String,
}).annotate({ identifier: "DimensionConfiguration" });

const CloudWatchDestination = Schema.Struct({
  DimensionConfigurations: Schema.optionalKey(
    Schema.Array(DimensionConfiguration),
  ),
}).annotate({ identifier: "CloudWatchDestination" });

const PinpointDestination = Schema.Struct({
  ApplicationArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PinpointDestination" });

const KinesisFirehoseDestination = Schema.Struct({
  DeliveryStreamArn: Schema.String,
  IamRoleArn: Schema.String,
}).annotate({ identifier: "KinesisFirehoseDestination" });

const EventDestination = Schema.Struct({
  SnsDestination: Schema.optionalKey(SnsDestination),
  CloudWatchDestination: Schema.optionalKey(CloudWatchDestination),
  Enabled: Schema.optionalKey(Schema.Boolean),
  MatchingEventTypes: Schema.Array(Schema.String),
  PinpointDestination: Schema.optionalKey(PinpointDestination),
  KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestination),
}).annotate({ identifier: "EventDestination" });

const ResourceInputProperties = Schema.Struct({
  EventDestinationName: Schema.String,
  ConfigurationSetName: Schema.String,
  EventDestination: Schema.optionalKey(EventDestination),
});

export type AWSConfigurationSetEventDestinationProps =
  typeof AWSConfigurationSetEventDestinationPropsSchema.Type;

export const AWSConfigurationSetEventDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "pinpointemail",
    resource: "configurationseteventdestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConfigurationSetName"], ["EventDestinationName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConfigurationSetEventDestinationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSConfigurationSetEventDestinationResourceSchema,
  );

export type AWSConfigurationSetEventDestinationOutputs =
  typeof AWSConfigurationSetEventDestinationOutputsSchema.Type;

export const AWSConfigurationSetEventDestinationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConfigurationSetEventDestinationRequest =
  typeof AWSConfigurationSetEventDestinationRequestSchema.Type;

export const AWSConfigurationSetEventDestinationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSConfigurationSetEventDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationSetEventDestinationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("pinpointemail"),
    resource: Schema.tag("configurationseteventdestination"),
  });

/**
 * The AWSConfigurationSetEventDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationSetEventDestinationResource<
  Props = AWSConfigurationSetEventDestinationProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationSetEventDestinationResourceTypeSchema.Type,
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
        AWSConfigurationSetEventDestinationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSConfigurationSetEventDestinationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfigurationSetEventDestinationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationSetEventDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationSetEventDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSConfigurationSetEventDestinationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationSetEventDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationSetEventDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationSetEventDestinationResource(fields);
}

/**
 * The AWSConfigurationSetEventDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationSetEventDestination = Effect.fn(
  "AWSConfigurationSetEventDestination",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfigurationSetEventDestinationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfigurationSetEventDestinationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfigurationSetEventDestinationResourceTypeSchema,
    {
      propsSchema: AWSConfigurationSetEventDestinationPropsSchema,
      requestSchema: AWSConfigurationSetEventDestinationRequestSchema,
      outputsSchema: AWSConfigurationSetEventDestinationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfigurationSetEventDestinationResource =
    createAWSConfigurationSetEventDestinationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
