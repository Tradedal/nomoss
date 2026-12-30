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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9a-z-]{2,25}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const Filter = Schema.String.annotate({
  description: "The repository filter to be applied for replication.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^(?:[a-z0-9]+(?:[._-][a-z0-9]*)*\\/)*[a-z0-9]*(?:[._-][a-z0-9]*)*$",
    identifier: "Filter",
  }),
);

const FilterType = Schema.Literal("PREFIX_MATCH").annotate({
  description: "Type of repository filter",
  identifier: "FilterType",
});

const RepositoryFilter = Schema.Struct({
  Filter: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ecr"),
          resource: Schema.Literal("repository"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RepositoryName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Filter,
  ]),
  FilterType: FilterType,
}).annotate({
  description:
    "The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no filters are added, the contents of all repositories are replicated.",
  identifier: "RepositoryFilter",
});

const Region = Schema.String.annotate({
  description: "A Region to replicate to.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp [0-9a-z-]{2,25}",
    identifier: "Region",
  }),
);

const RegistryId = Schema.String.annotate({
  description: "The account ID of the destination registry to replicate to.",
}).check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "RegistryId",
  }),
);

const ReplicationDestination = Schema.Struct({
  Region: Region,
  RegistryId: RegistryId,
}).annotate({
  description:
    "An array of objects representing the destination for a replication rule.",
  identifier: "ReplicationDestination",
});

const ResourceInputItems = Schema.Array(ReplicationDestination)
  .annotate({
    description:
      "An array of objects representing the destination for a replication rule.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(100));

const ReplicationRule = Schema.Struct({
  RepositoryFilters: Schema.optionalKey(
    Schema.Array(RepositoryFilter)
      .annotate({
        description:
          "An array of objects representing the filters for a replication rule. Specifying a repository filter for a replication rule provides a method for controlling which repositories in a private registry are replicated.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  Destinations: ResourceInputItems,
}).annotate({
  description:
    "An array of objects representing the replication destinations and repository filters for a replication configuration.",
  identifier: "ReplicationRule",
});

const ReplicationConfiguration = Schema.Struct({
  Rules: Schema.Array(ReplicationRule)
    .annotate({
      description:
        "An array of objects representing the replication destinations and repository filters for a replication configuration.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
}).annotate({
  description: "The replication configuration for a registry.",
  identifier: "ReplicationConfiguration",
});

const RepositoryFilter_1 = Schema.Struct({
  Filter: Filter,
  FilterType: FilterType,
}).annotate({
  description:
    "The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no filters are added, the contents of all repositories are replicated.",
  identifier: "RepositoryFilter_1",
});

const ReplicationRule_1 = Schema.Struct({
  RepositoryFilters: Schema.optionalKey(
    Schema.Array(RepositoryFilter_1)
      .annotate({
        description:
          "An array of objects representing the filters for a replication rule. Specifying a repository filter for a replication rule provides a method for controlling which repositories in a private registry are replicated.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ),
  Destinations: ResourceInputItems,
}).annotate({
  description:
    "An array of objects representing the replication destinations and repository filters for a replication configuration.",
  identifier: "ReplicationRule_1",
});

const ReplicationConfiguration_1 = Schema.Struct({
  Rules: Schema.Array(ReplicationRule_1)
    .annotate({
      description:
        "An array of objects representing the replication destinations and repository filters for a replication configuration.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(10)),
}).annotate({
  description: "The replication configuration for a registry.",
  identifier: "ReplicationConfiguration_1",
});

export type AWSReplicationConfigurationProps =
  typeof AWSReplicationConfigurationPropsSchema.Type;

export const AWSReplicationConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "replicationconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RegistryId"],
  });

export const AWSReplicationConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({ ReplicationConfiguration: ReplicationConfiguration }),
  AWSReplicationConfigurationResourceSchema,
);

export type AWSReplicationConfigurationOutputs =
  typeof AWSReplicationConfigurationOutputsSchema.Type;

export const AWSReplicationConfigurationOutputsSchema = Schema.Struct({
  RegistryId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSReplicationConfigurationRequest =
  typeof AWSReplicationConfigurationRequestSchema.Type;

export const AWSReplicationConfigurationRequestSchema = Schema.Struct({
  ReplicationConfiguration: ReplicationConfiguration_1,
});

/**
 * The AWSReplicationConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("replicationconfiguration"),
});

/**
 * The AWSReplicationConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationConfigurationResource<
  Props = AWSReplicationConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSReplicationConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The RegistryId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegistryId() {
    return this.readOutput(
      "RegistryId",
      Schema.requiredKey(
        AWSReplicationConfigurationOutputsSchema.fields.RegistryId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSReplicationConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSReplicationConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSReplicationConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationConfigurationResource(fields);
}

/**
 * The AWSReplicationConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationConfiguration = Effect.fn(
  "AWSReplicationConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSReplicationConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSReplicationConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSReplicationConfigurationResourceTypeSchema,
    {
      propsSchema: AWSReplicationConfigurationPropsSchema,
      requestSchema: AWSReplicationConfigurationRequestSchema,
      outputsSchema: AWSReplicationConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSReplicationConfigurationResource =
    createAWSReplicationConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
