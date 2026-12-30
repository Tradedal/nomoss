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
  new globalThis.RegExp(
    "^(?:[a-z0-9*]+(?:[._-][a-z0-9*]+)*\\/)*[a-z0-9*]+(?:[._-][a-z0-9*]+)*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:signer:[a-z0-9-]+:[0-9]{12}:\\/signing-profiles\\/[a-zA-Z0-9_]{2,}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const Filter = Schema.String.annotate({
  description: "Repository name pattern (supports '*' wildcard).",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^(?:[a-z0-9*]+(?:[._-][a-z0-9*]+)*\\/)*[a-z0-9*]+(?:[._-][a-z0-9*]+)*$",
    identifier: "Filter",
  }),
);

const FilterType = Schema.Literal("WILDCARD_MATCH").annotate({
  description: "Type of repository filter",
  identifier: "FilterType",
});

const RepositoryFilter = Schema.Struct({
  Filter: Filter,
  FilterType: FilterType,
}).annotate({
  description:
    "An array of objects representing the details of a repository filter.",
  identifier: "RepositoryFilter",
});

const Rule = Schema.Struct({
  SigningProfileArn: Schema.String.annotate({
    description:
      "AWS Signer signing profile ARN to use for matched repositories.",
  }).check(Schema.isMaxCodePoints(200), resourcePattern_2),
  RepositoryFilters: Schema.optionalKey(
    Schema.Array(RepositoryFilter)
      .annotate({
        description:
          "Optional array of repository filters. If omitted, the rule matches all repositories. If provided, must contain at least one filter. Empty arrays are not allowed.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  ),
}).annotate({ identifier: "Rule" });

const ResourceInputProperties = Schema.Struct({
  Rules: Schema.Array(Rule)
    .annotate({
      description:
        "Array of signing rules that define which repositories should be signed and with which signing profiles.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
});

export type AWSSigningConfigurationProps =
  typeof AWSSigningConfigurationPropsSchema.Type;

export const AWSSigningConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ecr",
    resource: "signingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RegistryId"],
  });

export const AWSSigningConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSigningConfigurationResourceSchema,
);

export type AWSSigningConfigurationOutputs =
  typeof AWSSigningConfigurationOutputsSchema.Type;

export const AWSSigningConfigurationOutputsSchema = Schema.Struct({
  RegistryId: Schema.optionalKey(
    Schema.String.annotate({
      description: "12-digit AWS account ID of the ECR registry.",
    }).check(resourcePattern_3),
  ),
});

export type AWSSigningConfigurationRequest =
  typeof AWSSigningConfigurationRequestSchema.Type;

export const AWSSigningConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSSigningConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSigningConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ecr"),
  resource: Schema.tag("signingconfiguration"),
});

/**
 * The AWSSigningConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSigningConfigurationResource<
  Props = AWSSigningConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSSigningConfigurationResourceTypeSchema.Type,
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
        AWSSigningConfigurationOutputsSchema.fields.RegistryId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSigningConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSigningConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSigningConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSigningConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSigningConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSigningConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSigningConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSigningConfigurationResource(fields);
}

/**
 * The AWSSigningConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSigningConfiguration = Effect.fn("AWSSigningConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSigningConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSigningConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSigningConfigurationResourceTypeSchema,
      {
        propsSchema: AWSSigningConfigurationPropsSchema,
        requestSchema: AWSSigningConfigurationRequestSchema,
        outputsSchema: AWSSigningConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSigningConfigurationResource =
      createAWSSigningConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
