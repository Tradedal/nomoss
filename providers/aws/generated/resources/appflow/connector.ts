// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("arn:*:.*:.*:[0-9]+:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9][\\w!@#.-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\w/!@#+=.-]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:.*:appflow:.*:[0-9]+:.*", "u"),
);

const LambdaConnectorProvisioningConfig = Schema.Struct({
  LambdaArn: Schema.String.annotate({
    description: "Lambda ARN of the connector being registered.",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_1),
}).annotate({
  description:
    "Contains information about the configuration of the lambda which is being registered as the connector.",
  identifier: "LambdaConnectorProvisioningConfig",
});

const ConnectorProvisioningConfig = Schema.Struct({
  Lambda: Schema.optionalKey(LambdaConnectorProvisioningConfig),
}).annotate({
  description:
    "Contains information about the configuration of the connector being registered.",
  identifier: "ConnectorProvisioningConfig",
});

const ResourceInputProperties = Schema.Struct({
  ConnectorLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        " The name of the connector. The name is unique for each ConnectorRegistration in your AWS account.",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
  ),
  ConnectorProvisioningType: Schema.String.annotate({
    description:
      "The provisioning type of the connector. Currently the only supported value is LAMBDA. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  ConnectorProvisioningConfig: ConnectorProvisioningConfig,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description about the connector that's being registered.",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  ),
});

export type AWSConnectorProps = typeof AWSConnectorPropsSchema.Type;

export const AWSConnectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appflow",
  resource: "connector",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConnectorLabel"]],
  },
  primaryIdentifier: ["/properties/ConnectorLabel"],
});

export const AWSConnectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectorResourceSchema,
);

export type AWSConnectorOutputs = typeof AWSConnectorOutputsSchema.Type;

export const AWSConnectorOutputsSchema = Schema.Struct({
  ConnectorArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        " The arn of the connector. The arn is unique for each ConnectorRegistration in your AWS account.",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_4),
  ),
  ConnectorLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        " The name of the connector. The name is unique for each ConnectorRegistration in your AWS account.",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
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
  service: Schema.tag("appflow"),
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
   * The ConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorArn() {
    return this.readOutput(
      "ConnectorArn",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorArn),
    );
  }
  /**
   * The ConnectorLabel getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorLabel() {
    return this.readOutput(
      "ConnectorLabel",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorLabel),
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
