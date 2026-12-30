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
  new globalThis.RegExp("^\\S+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  TeamId: Schema.String.annotate({
    description: "The team ID in Slack, which uniquely identifies a workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An identifier used to update an existing Slack workspace configuration in AWS CloudFormation.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
});

export type AWSSlackWorkspaceConfigurationProps =
  typeof AWSSlackWorkspaceConfigurationPropsSchema.Type;

export const AWSSlackWorkspaceConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "supportapp",
    resource: "slackworkspaceconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TeamId"]],
    },
    primaryIdentifier: ["/properties/TeamId"],
  });

export const AWSSlackWorkspaceConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSlackWorkspaceConfigurationResourceSchema,
);

export type AWSSlackWorkspaceConfigurationOutputs =
  typeof AWSSlackWorkspaceConfigurationOutputsSchema.Type;

export const AWSSlackWorkspaceConfigurationOutputsSchema = Schema.Struct({
  TeamId: Schema.String.annotate({
    description: "The team ID in Slack, which uniquely identifies a workspace.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSSlackWorkspaceConfigurationRequest =
  typeof AWSSlackWorkspaceConfigurationRequestSchema.Type;

export const AWSSlackWorkspaceConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSSlackWorkspaceConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSlackWorkspaceConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("supportapp"),
  resource: Schema.tag("slackworkspaceconfiguration"),
});

/**
 * The AWSSlackWorkspaceConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSlackWorkspaceConfigurationResource<
  Props = AWSSlackWorkspaceConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSSlackWorkspaceConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The TeamId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TeamId() {
    return this.readOutput(
      "TeamId",
      AWSSlackWorkspaceConfigurationOutputsSchema.fields.TeamId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSSlackWorkspaceConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSlackWorkspaceConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSlackWorkspaceConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSlackWorkspaceConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSSlackWorkspaceConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSlackWorkspaceConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSlackWorkspaceConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSlackWorkspaceConfigurationResource(fields);
}

/**
 * The AWSSlackWorkspaceConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSlackWorkspaceConfiguration = Effect.fn(
  "AWSSlackWorkspaceConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSlackWorkspaceConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSlackWorkspaceConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSlackWorkspaceConfigurationResourceTypeSchema,
    {
      propsSchema: AWSSlackWorkspaceConfigurationPropsSchema,
      requestSchema: AWSSlackWorkspaceConfigurationRequestSchema,
      outputsSchema: AWSSlackWorkspaceConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSlackWorkspaceConfigurationResource =
    createAWSSlackWorkspaceConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
