// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-[\\\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(".+\\/.+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-\\._]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[\\S]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^s3:\\/\\/([a-z0-9][a-z0-9-.]{1,61}[a-z0-9])\\/((.{1,1024}))$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    "u",
  ),
);

const WorkflowEngine = Schema.Literals(["WDL", "NEXTFLOW", "CWL"]).annotate({
  identifier: "WorkflowEngine",
});

const WorkflowParameter = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  Optional: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "WorkflowParameter" });

const WorkflowParameterTemplate = Schema.Record(
  Schema.String.check(resourcePattern_1),
  WorkflowParameter,
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(1000).annotate({
    expected: "a value with at most 1000 entries",
    identifier: "WorkflowParameterTemplate",
  }),
);

const Accelerators = Schema.Literal("GPU").annotate({
  identifier: "Accelerators",
});

const StorageType = Schema.Literals(["STATIC", "DYNAMIC"]).annotate({
  identifier: "StorageType",
});

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({ description: "Resource tag value" }).check(
      Schema.isMaxCodePoints(256),
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Resource tag value" }).check(
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ description: "A map of resource tags", identifier: "TagMap" });

const ResourceInputAlternatives = Schema.Literals(["BRANCH", "TAG", "COMMIT"]);

const SourceReference = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(ResourceInputAlternatives),
    value: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "SourceReference" });

const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50),
);

const DefinitionRepository = Schema.StructWithRest(
  Schema.Struct({
    connectionArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_3,
      ),
    ),
    fullRepositoryId: Schema.optionalKey(
      Schema.String.check(resourcePattern_4),
    ),
    sourceReference: Schema.optionalKey(SourceReference),
    excludeFilePatterns: Schema.optionalKey(ResourceInputItems),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "DefinitionRepository" });

const RegistryMapping = Schema.Struct({
  UpstreamRegistryUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(750),
      resourcePattern_1,
    ),
  ),
  EcrRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  UpstreamRepositoryPrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(30),
      resourcePattern_1,
    ),
  ),
  EcrAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_5,
    ),
  ),
}).annotate({ identifier: "RegistryMapping" });

const ImageMapping = Schema.Struct({
  SourceImage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(750),
      resourcePattern_1,
    ),
  ),
  DestinationImage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(750),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "ImageMapping" });

const ContainerRegistryMap = Schema.Struct({
  RegistryMappings: Schema.optionalKey(Schema.Array(RegistryMapping)),
  ImageMappings: Schema.optionalKey(Schema.Array(ImageMapping)),
}).annotate({ identifier: "ContainerRegistryMap" });

const WorkflowStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "UPDATING",
  "DELETED",
  "FAILED",
  "INACTIVE",
]).annotate({ identifier: "WorkflowStatus" });

const WorkflowType = Schema.Literals(["PRIVATE", "READY2RUN"]).annotate({
  identifier: "WorkflowType",
});

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({ description: "Resource tag value" }).check(
    Schema.isMaxCodePoints(256),
  ),
).annotate({ description: "A map of resource tags", identifier: "TagMap_1" });

const SourceReference_1 = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(ResourceInputAlternatives),
    value: Schema.optionalKey(Schema.String),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "SourceReference_1" });

const DefinitionRepository_1 = Schema.StructWithRest(
  Schema.Struct({
    connectionArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_3,
      ),
    ),
    fullRepositoryId: Schema.optionalKey(
      Schema.String.check(resourcePattern_4),
    ),
    sourceReference: Schema.optionalKey(SourceReference_1),
    excludeFilePatterns: Schema.optionalKey(ResourceInputItems),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "DefinitionRepository_1" });

export type AWSWorkflowVersionProps = typeof AWSWorkflowVersionPropsSchema.Type;

export const AWSWorkflowVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "omics",
    resource: "workflowversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["WorkflowId"],
        ["VersionName"],
        ["DefinitionUri"],
        ["Engine"],
        ["Main"],
        ["ParameterTemplate"],
        ["Accelerators"],
        ["WorkflowBucketOwnerId"],
        ["Accelerators"],
        ["DefinitionRepository"],
        ["ParameterTemplatePath"],
        ["readmePath"],
        ["readmeUri"],
        ["ContainerRegistryMap"],
        ["ContainerRegistryMapUri"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSWorkflowVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    WorkflowId: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(18),
      resourcePattern_5,
    ),
    VersionName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_6,
    ),
    DefinitionUri: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ),
    Engine: Schema.optionalKey(WorkflowEngine),
    Main: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    ParameterTemplate: Schema.optionalKey(WorkflowParameterTemplate),
    Accelerators: Schema.optionalKey(Accelerators),
    StorageType: Schema.optionalKey(StorageType),
    StorageCapacity: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100000),
      ),
    ),
    Tags: Schema.optionalKey(TagMap),
    WorkflowBucketOwnerId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(12),
        resourcePattern_7,
      ),
    ),
    ParameterTemplatePath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Path to the primary workflow parameter template JSON file inside the repository",
      }).check(resourcePattern_8),
    ),
    DefinitionRepository: Schema.optionalKey(DefinitionRepository),
    readmePath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The path to the workflow README markdown file within the repository. This file provides documentation and usage information for the workflow. If not specified, the README.md file from the root directory of the repository will be used.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    readmeUri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The S3 URI of the README file for the workflow. This file provides documentation and usage information for the workflow. The S3 URI must begin with s3://USER-OWNED-BUCKET/. The requester must have access to the S3 bucket and object. The max README content length is 500 KiB.",
      }).check(resourcePattern_9),
    ),
    readmeMarkdown: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The markdown content for the workflow's README file. This provides documentation and usage information for users of the workflow.",
      }),
    ),
    ContainerRegistryMap: Schema.optionalKey(ContainerRegistryMap),
    ContainerRegistryMapUri: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(750),
        resourcePattern_1,
      ),
    ),
  }),
  AWSWorkflowVersionResourceSchema,
);

export type AWSWorkflowVersionOutputs =
  typeof AWSWorkflowVersionOutputsSchema.Type;

export const AWSWorkflowVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_10,
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Status: Schema.optionalKey(WorkflowStatus),
  Type: Schema.optionalKey(WorkflowType),
  Uuid: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(36),
      resourcePattern_11,
    ),
  ),
});

export type AWSWorkflowVersionRequest =
  typeof AWSWorkflowVersionRequestSchema.Type;

export const AWSWorkflowVersionRequestSchema = Schema.Struct({
  WorkflowId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(18),
    resourcePattern_5,
  ),
  VersionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_6,
  ),
  DefinitionUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  Engine: Schema.optionalKey(WorkflowEngine),
  Main: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  ParameterTemplate: Schema.optionalKey(WorkflowParameterTemplate),
  Accelerators: Schema.optionalKey(Accelerators),
  StorageType: Schema.optionalKey(StorageType),
  StorageCapacity: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  Tags: Schema.optionalKey(TagMap_1),
  WorkflowBucketOwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(12),
      resourcePattern_7,
    ),
  ),
  ParameterTemplatePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path to the primary workflow parameter template JSON file inside the repository",
    }).check(resourcePattern_8),
  ),
  DefinitionRepository: Schema.optionalKey(DefinitionRepository_1),
  readmePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path to the workflow README markdown file within the repository. This file provides documentation and usage information for the workflow. If not specified, the README.md file from the root directory of the repository will be used.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  readmeUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 URI of the README file for the workflow. This file provides documentation and usage information for the workflow. The S3 URI must begin with s3://USER-OWNED-BUCKET/. The requester must have access to the S3 bucket and object. The max README content length is 500 KiB.",
    }).check(resourcePattern_9),
  ),
  readmeMarkdown: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The markdown content for the workflow's README file. This provides documentation and usage information for users of the workflow.",
    }),
  ),
  ContainerRegistryMap: Schema.optionalKey(ContainerRegistryMap),
  ContainerRegistryMapUri: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(750),
      resourcePattern_1,
    ),
  ),
});

/**
 * The AWSWorkflowVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("workflowversion"),
});

/**
 * The AWSWorkflowVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowVersionResource<
  Props = AWSWorkflowVersionProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkflowVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSWorkflowVersionOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSWorkflowVersionOutputsSchema.fields.Status),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSWorkflowVersionOutputsSchema.fields.Type),
    );
  }
  /**
   * The Uuid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uuid() {
    return this.readOutput(
      "Uuid",
      Schema.requiredKey(AWSWorkflowVersionOutputsSchema.fields.Uuid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkflowVersionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkflowVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowVersionResource(fields);
}

/**
 * The AWSWorkflowVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflowVersion = Effect.fn("AWSWorkflowVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWorkflowVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWorkflowVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWorkflowVersionResourceTypeSchema,
      {
        propsSchema: AWSWorkflowVersionPropsSchema,
        requestSchema: AWSWorkflowVersionRequestSchema,
        outputsSchema: AWSWorkflowVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWorkflowVersionResource =
      createAWSWorkflowVersionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
