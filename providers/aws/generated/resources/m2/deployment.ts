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
  new globalThis.RegExp("^\\S{1,80}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  EnvironmentId: Schema.String.annotate({
    description: "The environment ID.",
  }).check(resourcePattern_1),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_1),
  ApplicationVersion: Schema.Number.annotate({
    description: "The version number of the application to deploy",
  }).check(Schema.isInt()),
});

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "m2",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["EnvironmentId"], ["ApplicationId"]],
  },
  primaryIdentifier: ["/properties/ApplicationId"],
});

export const AWSDeploymentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDeploymentResourceSchema,
);

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  DeploymentId: Schema.optionalKey(
    Schema.String.annotate({ description: "The deployment ID." }).check(
      resourcePattern_1,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the deployment." }),
  ),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_1),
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
  service: Schema.tag("m2"),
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
   * The DeploymentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentId() {
    return this.readOutput(
      "DeploymentId",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeploymentId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.Status),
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
