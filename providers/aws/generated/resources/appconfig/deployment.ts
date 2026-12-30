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

const DynamicExtensionParameters = Schema.Struct({
  ParameterValue: Schema.optionalKey(Schema.String),
  ExtensionReference: Schema.optionalKey(Schema.String),
  ParameterName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DynamicExtensionParameters" });

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tag value can be up to 256 characters.",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key-value string map. The valid character set is [a-zA-Z1-9+-=._:/]. The tag key can be up to 128 characters and must not start with aws:.",
    }),
  ),
}).annotate({
  description:
    "Metadata to assign to the deployment. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DeploymentStrategyId: Schema.String.annotate({
    description: "The deployment strategy ID.",
  }),
  ConfigurationProfileId: Schema.String.annotate({
    description: "The configuration profile ID.",
  }),
  EnvironmentId: Schema.String.annotate({ description: "The environment ID." }),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service key identifier (key ID, key alias, or key ARN) provided when the resource was created or updated.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the deployment." }),
  ),
  ConfigurationVersion: Schema.String.annotate({
    description:
      "The configuration version to deploy. If deploying an AWS AppConfig hosted configuration version, you can specify either the version number or version label. For all other configurations, you must specify the version number.",
  }),
  ApplicationId: Schema.String.annotate({ description: "The application ID." }),
  DynamicExtensionParameters: Schema.optionalKey(
    Schema.Array(DynamicExtensionParameters),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appconfig",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ApplicationId"],
      ["ConfigurationProfileId"],
      ["DeploymentStrategyId"],
      ["EnvironmentId"],
      ["Description"],
      ["ConfigurationVersion"],
      ["KmsKeyIdentifier"],
      ["DynamicExtensionParameters"],
      ["Tags"],
    ],
  },
  primaryIdentifier: [
    "/properties/ApplicationId",
    "/properties/EnvironmentId",
    "/properties/DeploymentNumber",
  ],
});

export const AWSDeploymentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeploymentResourceSchema,
);

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  DeploymentNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: "The sequence number of the deployment.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "BAKING",
      "VALIDATING",
      "DEPLOYING",
      "COMPLETE",
      "ROLLING_BACK",
      "ROLLED_BACK",
      "REVERTED",
    ]).annotate({ description: "The state of the deployment." }),
  ),
  ApplicationId: Schema.String.annotate({ description: "The application ID." }),
  EnvironmentId: Schema.String.annotate({ description: "The environment ID." }),
});

export type AWSDeploymentRequest = typeof AWSDeploymentRequestSchema.Type;

export const AWSDeploymentRequestSchema = ResourceInputProperties;

/**
 * The AWSDeploymentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("deployment"),
});

/**
 * The AWSDeploymentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentResource<
  Props = AWSDeploymentProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentResourceTypeSchema.Type,
  Props
> {
  /**
   * The DeploymentNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentNumber() {
    return this.readOutput(
      "DeploymentNumber",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeploymentNumber),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.State),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSDeploymentOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      AWSDeploymentOutputsSchema.fields.EnvironmentId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeploymentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeploymentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentResource(fields);
}

/**
 * The AWSDeployment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeploymentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDeploymentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeploymentResourceTypeSchema,
    {
      propsSchema: AWSDeploymentPropsSchema,
      requestSchema: AWSDeploymentRequestSchema,
      outputsSchema: AWSDeploymentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeploymentResource = createAWSDeploymentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
