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
  new globalThis.RegExp("[a-za-z0-9_\\.-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ResourceName: Schema.String.annotate({
    description:
      "The name of the resource that is being synchronized to the repository.",
  }).check(resourcePattern_1),
  Branch: Schema.String.annotate({
    description:
      "The name of the branch of the repository from which resources are to be synchronized,",
  }),
  ConfigFile: Schema.String.annotate({
    description:
      "The source provider repository path of the sync configuration file of the respective SyncType.",
  }),
  SyncType: Schema.String.annotate({
    description:
      "The type of resource synchronization service that is to be configured, for example, CFN_STACK_SYNC.",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "The IAM Role that allows AWS to update CloudFormation stacks based on content in the specified repository.",
  }),
  PublishDeploymentStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "Whether to enable or disable publishing of deployment status to source providers.",
    }),
  ),
  TriggerResourceUpdateOn: Schema.optionalKey(
    Schema.Literals(["ANY_CHANGE", "FILE_CHANGE"]).annotate({
      description: "When to trigger Git sync to begin the stack update.",
    }),
  ),
  RepositoryLinkId: Schema.String.annotate({
    description:
      "A UUID that uniquely identifies the RepositoryLink that the SyncConfig is associated with.",
  }).check(resourcePattern_2),
});

export type AWSSyncConfigurationProps =
  typeof AWSSyncConfigurationPropsSchema.Type;

export const AWSSyncConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codestarconnections",
    resource: "syncconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SyncType"], ["ResourceName"]],
    },
    primaryIdentifier: ["/properties/ResourceName", "/properties/SyncType"],
  });

export const AWSSyncConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSyncConfigurationResourceSchema,
);

export type AWSSyncConfigurationOutputs =
  typeof AWSSyncConfigurationOutputsSchema.Type;

export const AWSSyncConfigurationOutputsSchema = Schema.Struct({
  ProviderType: Schema.optionalKey(
    Schema.Literals([
      "GitHub",
      "Bitbucket",
      "GitHubEnterprise",
      "GitLab",
      "GitLabSelfManaged",
    ]).annotate({
      description:
        "The name of the external provider where your third-party code repository is configured.",
    }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: "the ID of the entity that owns the repository.",
    }).check(resourcePattern_1),
  ),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the repository that is being synced to.",
    }).check(resourcePattern_1),
  ),
  ResourceName: Schema.String.annotate({
    description:
      "The name of the resource that is being synchronized to the repository.",
  }).check(resourcePattern_1),
  SyncType: Schema.String.annotate({
    description:
      "The type of resource synchronization service that is to be configured, for example, CFN_STACK_SYNC.",
  }),
});

export type AWSSyncConfigurationRequest =
  typeof AWSSyncConfigurationRequestSchema.Type;

export const AWSSyncConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSSyncConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSyncConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codestarconnections"),
  resource: Schema.tag("syncconfiguration"),
});

/**
 * The AWSSyncConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSyncConfigurationResource<
  Props = AWSSyncConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSSyncConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProviderType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProviderType() {
    return this.readOutput(
      "ProviderType",
      Schema.requiredKey(AWSSyncConfigurationOutputsSchema.fields.ProviderType),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSSyncConfigurationOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The RepositoryName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RepositoryName() {
    return this.readOutput(
      "RepositoryName",
      Schema.requiredKey(
        AWSSyncConfigurationOutputsSchema.fields.RepositoryName,
      ),
    );
  }
  /**
   * The ResourceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceName() {
    return this.readOutput(
      "ResourceName",
      AWSSyncConfigurationOutputsSchema.fields.ResourceName,
    );
  }
  /**
   * The SyncType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SyncType() {
    return this.readOutput(
      "SyncType",
      AWSSyncConfigurationOutputsSchema.fields.SyncType,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSyncConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSyncConfigurationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSyncConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSyncConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSyncConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSyncConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSyncConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSyncConfigurationResource(fields);
}

/**
 * The AWSSyncConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSyncConfiguration = Effect.fn("AWSSyncConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSyncConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSyncConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSyncConfigurationResourceTypeSchema,
      {
        propsSchema: AWSSyncConfigurationPropsSchema,
        requestSchema: AWSSyncConfigurationRequestSchema,
        outputsSchema: AWSSyncConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSyncConfigurationResource =
      createAWSSyncConfigurationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
