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
  new globalThis.RegExp("^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const Filter = Schema.String.annotate({
  description: "The filter to use when scanning.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^[a-z0-9*](?:[._\\-/a-z0-9*]?[a-z0-9*]+)*$",
    identifier: "Filter",
  }),
);

const FilterType = Schema.Literal("WILDCARD").annotate({
  description: "The type associated with the filter.",
  identifier: "FilterType",
});

const RepositoryFilter = Schema.Struct({
  Filter: Filter,
  FilterType: FilterType,
}).annotate({
  description:
    "The filter settings used with image replication. Specifying a repository filter to a replication rule provides a method for controlling which repositories in a private registry are replicated. If no filters are added, the contents of all repositories are replicated.",
  identifier: "RepositoryFilter",
});

const ScanFrequency = Schema.Literals([
  "SCAN_ON_PUSH",
  "CONTINUOUS_SCAN",
]).annotate({
  description: "The frequency that scans are performed.",
  identifier: "ScanFrequency",
});

const ScanningRule = Schema.Struct({
  RepositoryFilters: Schema.Array(RepositoryFilter)
    .annotate({
      description:
        "The details of a scanning repository filter. For more information on how to use filters, see [Using filters](https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html#image-scanning-filters) in the *Amazon Elastic Container Registry User Guide*.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(100)),
  ScanFrequency: ScanFrequency,
}).annotate({
  description: "The scanning rules associated with the registry.",
  identifier: "ScanningRule",
});

const ScanningRules = Schema.Array(ScanningRule)
  .annotate({
    description:
      "The scanning rules associated with the registry. A registry scanning configuration may contain a maximum of 2 rules.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
      identifier: "ScanningRules",
    }),
  );

const ScanType = Schema.Literals(["BASIC", "ENHANCED"]).annotate({
  description: "The type of scanning configured for the registry.",
  identifier: "ScanType",
});

const ResourceInputProperties = Schema.Struct({
  Rules: ScanningRules,
  ScanType: ScanType,
});

const RegistryId = Schema.String.annotate({
  description: "The registry id.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "RegistryId",
  }),
);

export type AWSRegistryScanningConfigurationProps =
  typeof AWSRegistryScanningConfigurationPropsSchema.Type;

export const AWSRegistryScanningConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "registryscanningconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RegistryId"],
  });

export const AWSRegistryScanningConfigurationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSRegistryScanningConfigurationResourceSchema,
  );

export type AWSRegistryScanningConfigurationOutputs =
  typeof AWSRegistryScanningConfigurationOutputsSchema.Type;

export const AWSRegistryScanningConfigurationOutputsSchema = Schema.Struct({
  RegistryId: Schema.optionalKey(RegistryId),
});

export type AWSRegistryScanningConfigurationRequest =
  typeof AWSRegistryScanningConfigurationRequestSchema.Type;

export const AWSRegistryScanningConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSRegistryScanningConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRegistryScanningConfigurationResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("ecr"),
    resource: Schema.tag("registryscanningconfiguration"),
  },
);

/**
 * The AWSRegistryScanningConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRegistryScanningConfigurationResource<
  Props = AWSRegistryScanningConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSRegistryScanningConfigurationResourceTypeSchema.Type,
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
        AWSRegistryScanningConfigurationOutputsSchema.fields.RegistryId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSRegistryScanningConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSRegistryScanningConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRegistryScanningConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRegistryScanningConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSRegistryScanningConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryScanningConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRegistryScanningConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRegistryScanningConfigurationResource(fields);
}

/**
 * The AWSRegistryScanningConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRegistryScanningConfiguration = Effect.fn(
  "AWSRegistryScanningConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRegistryScanningConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSRegistryScanningConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRegistryScanningConfigurationResourceTypeSchema,
    {
      propsSchema: AWSRegistryScanningConfigurationPropsSchema,
      requestSchema: AWSRegistryScanningConfigurationRequestSchema,
      outputsSchema: AWSRegistryScanningConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRegistryScanningConfigurationResource =
    createAWSRegistryScanningConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
