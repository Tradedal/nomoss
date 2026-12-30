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
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,99}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_:/.\\-]{0,2047}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_/-]{0,127}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:configuration-bundle\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$", "u"),
);

const ComponentConfiguration = Schema.Struct({
  Configuration: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description: "The configuration values as a flexible JSON document.",
  }),
}).annotate({
  description:
    "The configuration for a component within a configuration bundle.",
  identifier: "ComponentConfiguration",
});

const VersionCreatedBySource = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the source (for example, user, optimization-job, or system).",
  }),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the source, if applicable.",
    }),
  ),
}).annotate({
  description: "The source that created a configuration bundle version.",
  identifier: "VersionCreatedBySource",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A tag consisting of a key-value pair.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  BundleName: Schema.String.annotate({
    description:
      "The name for the configuration bundle. Names must be unique within your account.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description for the configuration bundle.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_3,
    ),
  ),
  Components: Schema.Record(
    Schema.String.check(resourcePattern_4),
    ComponentConfiguration,
  ).annotate({
    description: "A map of component identifiers to their configurations.",
  }),
  BranchName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The branch name for version tracking.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  CommitMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A commit message describing the version of the configuration bundle.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  CreatedBy: Schema.optionalKey(VersionCreatedBySource),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key used to encrypt component configurations.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags to assign to the configuration bundle." })
      .check(Schema.isMaxLength(50)),
  ),
});

const VersionLineageMetadata = Schema.Struct({
  ParentVersionIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_7)).annotate({
      description: "A list of parent version identifiers.",
    }),
  ),
  BranchName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The branch name for this version.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  CreatedBy: Schema.optionalKey(VersionCreatedBySource),
  CommitMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "A commit message describing the changes in this version.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
}).annotate({
  description:
    "The version lineage metadata that tracks parent versions and creation source.",
  identifier: "VersionLineageMetadata",
});

export type AWSConfigurationBundleProps =
  typeof AWSConfigurationBundlePropsSchema.Type;

export const AWSConfigurationBundleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "configurationbundle",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BundleName"]],
    },
    primaryIdentifier: ["/properties/BundleArn"],
  });

export const AWSConfigurationBundlePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationBundleResourceSchema,
);

export type AWSConfigurationBundleOutputs =
  typeof AWSConfigurationBundleOutputsSchema.Type;

export const AWSConfigurationBundleOutputsSchema = Schema.Struct({
  BundleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the configuration bundle.",
    }).check(resourcePattern_8),
  ),
  BundleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the configuration bundle.",
    }).check(resourcePattern_9),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the configuration bundle was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the configuration bundle was last updated.",
      format: "date-time",
    }),
  ),
  LineageMetadata: Schema.optionalKey(VersionLineageMetadata),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version identifier of the configuration bundle.",
    }).check(resourcePattern_7),
  ),
});

export type AWSConfigurationBundleRequest =
  typeof AWSConfigurationBundleRequestSchema.Type;

export const AWSConfigurationBundleRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationBundleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationBundleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("configurationbundle"),
});

/**
 * The AWSConfigurationBundleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationBundleResource<
  Props = AWSConfigurationBundleProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationBundleResourceTypeSchema.Type,
  Props
> {
  /**
   * The BundleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BundleArn() {
    return this.readOutput(
      "BundleArn",
      Schema.requiredKey(AWSConfigurationBundleOutputsSchema.fields.BundleArn),
    );
  }
  /**
   * The BundleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BundleId() {
    return this.readOutput(
      "BundleId",
      Schema.requiredKey(AWSConfigurationBundleOutputsSchema.fields.BundleId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConfigurationBundleOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSConfigurationBundleOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The LineageMetadata getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LineageMetadata() {
    return this.readOutput(
      "LineageMetadata",
      Schema.requiredKey(
        AWSConfigurationBundleOutputsSchema.fields.LineageMetadata,
      ),
    );
  }
  /**
   * The VersionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VersionId() {
    return this.readOutput(
      "VersionId",
      Schema.requiredKey(AWSConfigurationBundleOutputsSchema.fields.VersionId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationBundleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConfigurationBundleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationBundleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationBundleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationBundleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationBundleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationBundleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationBundleResource(fields);
}

/**
 * The AWSConfigurationBundle function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationBundle = Effect.fn("AWSConfigurationBundle")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationBundleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationBundlePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationBundleResourceTypeSchema,
      {
        propsSchema: AWSConfigurationBundlePropsSchema,
        requestSchema: AWSConfigurationBundleRequestSchema,
        outputsSchema: AWSConfigurationBundleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationBundleResource =
      createAWSConfigurationBundleDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
