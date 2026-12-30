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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:.*:.*:[0-9]+:.*", "u"),
);

const SourceProperties = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description:
    "A collection of key-value pairs that specify additional properties for the integration source.",
  identifier: "SourceProperties",
});

const IntegrationConfig = Schema.Struct({
  ContinuousSync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables continuous synchronization for on-demand data extractions.",
    }),
  ),
  RefreshInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the frequency at which CDC (Change Data Capture) pulls or incremental loads should occur.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  SourceProperties: Schema.optionalKey(SourceProperties),
}).annotate({
  description: "The configuration settings for the integration.",
  identifier: "IntegrationConfig",
});

const IntegrationAdditionalEncryptionContextMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(131072)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(131072)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description:
    "An optional set of non-secret key value pairs that contains additional contextual information about the data.",
  identifier: "IntegrationAdditionalEncryptionContextMap",
});

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const SourceProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String,
).annotate({
  description:
    "A collection of key-value pairs that specify additional properties for the integration source.",
  identifier: "SourceProperties_1",
});

const IntegrationConfig_1 = Schema.Struct({
  ContinuousSync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables continuous synchronization for on-demand data extractions.",
    }),
  ),
  RefreshInterval: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the frequency at which CDC (Change Data Capture) pulls or incremental loads should occur.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  SourceProperties: Schema.optionalKey(SourceProperties_1),
}).annotate({
  description: "The configuration settings for the integration.",
  identifier: "IntegrationConfig_1",
});

const IntegrationAdditionalEncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072)),
).annotate({
  description:
    "An optional set of non-secret key value pairs that contains additional contextual information about the data.",
  identifier: "IntegrationAdditionalEncryptionContextMap_1",
});

export type AWSIntegrationProps = typeof AWSIntegrationPropsSchema.Type;

export const AWSIntegrationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "glue",
    resource: "integration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["IntegrationName"],
        ["SourceArn"],
        ["TargetArn"],
        ["KmsKeyId"],
        ["AdditionalEncryptionContext"],
        ["IntegrationConfig"],
        ["IntegrationConfig", "RefreshInterval"],
      ],
    },
    primaryIdentifier: [
      "/properties/IntegrationArn",
      "/properties/IntegrationName",
    ],
  },
);

export const AWSIntegrationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DataFilter: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(2048)),
    ),
    IntegrationName: Schema.String.annotate({
      description: "The name of the integration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1000)),
    ),
    SourceArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the database to use as the source for replication",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
    IntegrationConfig: Schema.optionalKey(IntegrationConfig),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An KMS key identifier for the key to use to encrypt the integration. If you don't specify an encryption key, the default AWS owned KMS key is used.",
      }),
    ),
    TargetArn: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Glue data warehouse to use as the target for replication",
    }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
    AdditionalEncryptionContext: Schema.optionalKey(
      IntegrationAdditionalEncryptionContextMap,
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSIntegrationResourceSchema,
);

export type AWSIntegrationOutputs = typeof AWSIntegrationOutputsSchema.Type;

export const AWSIntegrationOutputsSchema = Schema.Struct({
  IntegrationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the integration.",
    }).check(resourcePattern_2),
  ),
  CreateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time (UTC) when the integration was created.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the integration." }),
  ),
  IntegrationName: Schema.String.annotate({
    description: "The name of the integration.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
});

export type AWSIntegrationRequest = typeof AWSIntegrationRequestSchema.Type;

export const AWSIntegrationRequestSchema = Schema.Struct({
  DataFilter: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  IntegrationName: Schema.String.annotate({
    description: "The name of the integration.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  SourceArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the database to use as the source for replication",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
  IntegrationConfig: Schema.optionalKey(IntegrationConfig_1),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An KMS key identifier for the key to use to encrypt the integration. If you don't specify an encryption key, the default AWS owned KMS key is used.",
    }),
  ),
  TargetArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Glue data warehouse to use as the target for replication",
  }).check(Schema.isMaxCodePoints(512), resourcePattern_2),
  AdditionalEncryptionContext: Schema.optionalKey(
    IntegrationAdditionalEncryptionContextMap_1,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("integration"),
});

/**
 * The AWSIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntegrationResource<
  Props = AWSIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The IntegrationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationArn() {
    return this.readOutput(
      "IntegrationArn",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.IntegrationArn),
    );
  }
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.Status),
    );
  }
  /**
   * The IntegrationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationName() {
    return this.readOutput(
      "IntegrationName",
      AWSIntegrationOutputsSchema.fields.IntegrationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIntegrationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntegrationResource(fields);
}

/**
 * The AWSIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntegration = Effect.fn("AWSIntegration")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIntegrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIntegrationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIntegrationResourceTypeSchema,
    {
      propsSchema: AWSIntegrationPropsSchema,
      requestSchema: AWSIntegrationRequestSchema,
      outputsSchema: AWSIntegrationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIntegrationResource = createAWSIntegrationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
