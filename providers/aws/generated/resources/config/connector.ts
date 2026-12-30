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

const AzureConnectorConfiguration = Schema.Struct({
  TenantIdentifier: Schema.String.annotate({
    description: "The Azure tenant identifier.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ClientIdentifier: Schema.String.annotate({
    description: "The Azure client (application) identifier.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "Configuration for connecting to Microsoft Azure.",
  identifier: "AzureConnectorConfiguration",
});

const ConnectorConfiguration = Schema.Struct({
  Azure: Schema.optionalKey(AzureConnectorConfiguration),
}).annotate({
  description:
    "The configuration for the connector. Specify the third-party cloud provider configuration.",
  identifier: "ConnectorConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ConnectorConfiguration: ConnectorConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags for the connector." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSConnectorProps = typeof AWSConnectorPropsSchema.Type;

export const AWSConnectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "config",
  resource: "connector",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [["ConnectorConfiguration"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSConnectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectorResourceSchema,
);

export type AWSConnectorOutputs = typeof AWSConnectorOutputsSchema.Type;

export const AWSConnectorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the connector.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connector. AWS Config automatically assigns the name when creating the Connector.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the connector was created.",
    }),
  ),
});

export type AWSConnectorRequest = typeof AWSConnectorRequestSchema.Type;

export const AWSConnectorRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("connector"),
});

/**
 * The AWSConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorResource<
  Props = AWSConnectorProps,
> extends ResourceDeclaration<
  typeof AWSConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Name),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorResource(fields);
}

/**
 * The AWSConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnector = Effect.fn("AWSConnector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorResourceTypeSchema,
    {
      propsSchema: AWSConnectorPropsSchema,
      requestSchema: AWSConnectorRequestSchema,
      outputsSchema: AWSConnectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorResource = createAWSConnectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
