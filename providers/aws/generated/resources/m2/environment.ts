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
  new globalThis.RegExp("^\\S{1,50}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,200}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:).+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,10}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,20}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+=,@.-]{0,1023}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^\\S{1,80}$", "u"),
);

const EngineType = Schema.Literals(["microfocus", "bluage"]).annotate({
  description: "The target platform for the environment.",
  identifier: "EngineType",
});

const HighAvailabilityConfig = Schema.Struct({
  DesiredCapacity: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ),
}).annotate({
  description: "Defines the details of a high availability configuration.",
  identifier: "HighAvailabilityConfig",
});

const NetworkType = Schema.Literals(["ipv4", "dual"]).annotate({
  identifier: "NetworkType",
});

const ResourceInputItems = Schema.Array(
  Schema.String.check(resourcePattern_1),
).annotate({
  description:
    "The list of security groups for the VPC associated with this environment.",
});

const EfsStorageConfiguration = Schema.Struct({
  FileSystemId: Schema.String.annotate({
    description: "The file system identifier.",
  }).check(resourcePattern_2),
  MountPoint: Schema.String.annotate({
    description: "The mount point for the file system.",
  }).check(resourcePattern_2),
}).annotate({
  description:
    "Defines the storage configuration for an Amazon EFS file system.",
  identifier: "EfsStorageConfiguration",
});

const FsxStorageConfiguration = Schema.Struct({
  FileSystemId: Schema.String.annotate({
    description: "The file system identifier.",
  }).check(resourcePattern_2),
  MountPoint: Schema.String.annotate({
    description: "The mount point for the file system.",
  }).check(resourcePattern_2),
}).annotate({
  description:
    "Defines the storage configuration for an Amazon FSx file system.",
  identifier: "FsxStorageConfiguration",
});

const StorageConfiguration = Schema.Union(
  [
    Schema.Struct({ Efs: EfsStorageConfiguration }).annotate({
      description: "Defines the storage configuration for an environment.",
    }),
    Schema.Struct({ Fsx: FsxStorageConfiguration }).annotate({
      description: "Defines the storage configuration for an environment.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StorageConfiguration" });

const ResourceInputItems_1 = Schema.Array(StorageConfiguration).annotate({
  description:
    "The storage configurations defined for the runtime environment.",
});

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(resourcePattern_1),
).annotate({
  description:
    "The unique identifiers of the subnets assigned to this runtime environment.",
});

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({ description: "Defines tags associated to an environment." })
  .check(
    Schema.isMinProperties(0),
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
      identifier: "TagMap",
    }),
  );

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(Schema.isMaxCodePoints(256)),
)
  .annotate({ description: "Defines tags associated to an environment." })
  .check(
    Schema.isMinProperties(0),
    Schema.isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
      identifier: "TagMap_1",
    }),
  );

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "m2",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Description"],
        ["EngineType"],
        ["KmsKeyId"],
        ["Name"],
        ["NetworkType"],
        ["PubliclyAccessible"],
        ["SecurityGroupIds"],
        ["StorageConfigurations"],
        ["SubnetIds"],
      ],
    },
    primaryIdentifier: ["/properties/EnvironmentArn"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the environment.",
      }).check(Schema.isMaxCodePoints(500)),
    ),
    EngineType: EngineType,
    EngineVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: "The version of the runtime engine for the environment.",
      }).check(resourcePattern_4),
    ),
    HighAvailabilityConfig: Schema.optionalKey(HighAvailabilityConfig),
    InstanceType: Schema.String.annotate({
      description: "The type of instance underlying the environment.",
    }).check(resourcePattern_5),
    KmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID or the Amazon Resource Name (ARN) of the customer managed KMS Key used for encrypting environment-related resources.",
      }).check(Schema.isMaxCodePoints(2048)),
    ),
    Name: Schema.String.annotate({
      description: "The name of the environment.",
    }).check(resourcePattern_6),
    NetworkType: Schema.optionalKey(NetworkType),
    PreferredMaintenanceWindow: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Configures a desired maintenance window for the environment. If you do not provide a value, a random system-generated value will be assigned.",
      }).check(resourcePattern_1),
    ),
    PubliclyAccessible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the environment is publicly accessible.",
      }),
    ),
    SecurityGroupIds: Schema.optionalKey(ResourceInputItems),
    StorageConfigurations: Schema.optionalKey(ResourceInputItems_1),
    SubnetIds: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  EnvironmentArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the runtime environment.",
    }).check(resourcePattern_7),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the environment.",
    }).check(resourcePattern_8),
  ),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the environment.",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  EngineType: EngineType,
  EngineVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of the runtime engine for the environment.",
    }).check(resourcePattern_4),
  ),
  HighAvailabilityConfig: Schema.optionalKey(HighAvailabilityConfig),
  InstanceType: Schema.String.annotate({
    description: "The type of instance underlying the environment.",
  }).check(resourcePattern_5),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID or the Amazon Resource Name (ARN) of the customer managed KMS Key used for encrypting environment-related resources.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Name: Schema.String.annotate({
    description: "The name of the environment.",
  }).check(resourcePattern_6),
  NetworkType: Schema.optionalKey(NetworkType),
  PreferredMaintenanceWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Configures a desired maintenance window for the environment. If you do not provide a value, a random system-generated value will be assigned.",
    }).check(resourcePattern_1),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Specifies whether the environment is publicly accessible.",
    }),
  ),
  SecurityGroupIds: Schema.optionalKey(ResourceInputItems),
  StorageConfigurations: Schema.optionalKey(ResourceInputItems_1),
  SubnetIds: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("m2"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The EnvironmentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentArn() {
    return this.readOutput(
      "EnvironmentArn",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentArn),
    );
  }
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
