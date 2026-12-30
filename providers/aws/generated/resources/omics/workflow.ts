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
  new globalThis.RegExp(
    "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    "u",
  ),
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

const StorageType = Schema.Literals(["STATIC", "DYNAMIC"]).annotate({
  identifier: "StorageType",
});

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
]).annotate({ identifier: "WorkflowStatus" });

const WorkflowType = Schema.Literal("PRIVATE").annotate({
  identifier: "WorkflowType",
});

const Uuid = Schema.String.check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    identifier: "Uuid",
  }),
);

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

export type AWSWorkflowProps = typeof AWSWorkflowPropsSchema.Type;

export const AWSWorkflowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "omics",
  resource: "workflow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DefinitionUri"],
      ["Engine"],
      ["Main"],
      ["ParameterTemplate"],
      ["StorageCapacity"],
      ["Accelerators"],
      ["DefinitionRepository"],
      ["ParameterTemplatePath"],
      ["readmePath"],
      ["readmeUri"],
      ["WorkflowBucketOwnerId"],
      ["ContainerRegistryMap"],
      ["ContainerRegistryMapUri"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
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
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    ParameterTemplate: Schema.optionalKey(WorkflowParameterTemplate),
    Accelerators: Schema.optionalKey(Accelerators),
    StorageCapacity: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100000),
      ),
    ),
    Tags: Schema.optionalKey(TagMap),
    StorageType: Schema.optionalKey(StorageType),
    WorkflowBucketOwnerId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Optional workflow bucket owner ID to verify the workflow bucket",
      }).check(resourcePattern_7),
    ),
    DefinitionRepository: Schema.optionalKey(DefinitionRepository),
    ParameterTemplatePath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Path to the primary workflow parameter template JSON file inside the repository",
      }).check(resourcePattern_8),
    ),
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
  AWSWorkflowResourceSchema,
);

export type AWSWorkflowOutputs = typeof AWSWorkflowOutputsSchema.Type;

export const AWSWorkflowOutputsSchema = Schema.Struct({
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
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(18),
      resourcePattern_5,
    ),
  ),
  Status: Schema.optionalKey(WorkflowStatus),
  Type: Schema.optionalKey(WorkflowType),
  Uuid: Schema.optionalKey(Uuid),
});

export type AWSWorkflowRequest = typeof AWSWorkflowRequestSchema.Type;

export const AWSWorkflowRequestSchema = Schema.Struct({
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
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  ParameterTemplate: Schema.optionalKey(WorkflowParameterTemplate),
  Accelerators: Schema.optionalKey(Accelerators),
  StorageCapacity: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  Tags: Schema.optionalKey(TagMap_1),
  StorageType: Schema.optionalKey(StorageType),
  WorkflowBucketOwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional workflow bucket owner ID to verify the workflow bucket",
    }).check(resourcePattern_7),
  ),
  DefinitionRepository: Schema.optionalKey(DefinitionRepository_1),
  ParameterTemplatePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Path to the primary workflow parameter template JSON file inside the repository",
    }).check(resourcePattern_8),
  ),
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
 * The AWSWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("workflow"),
});

/**
 * The AWSWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowResource<
  Props = AWSWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Status),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Type),
    );
  }
  /**
   * The Uuid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uuid() {
    return this.readOutput(
      "Uuid",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Uuid),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowResource(fields);
}

/**
 * The AWSWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflow = Effect.fn("AWSWorkflow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkflowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkflowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkflowResourceTypeSchema,
    {
      propsSchema: AWSWorkflowPropsSchema,
      requestSchema: AWSWorkflowRequestSchema,
      outputsSchema: AWSWorkflowOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkflowResource = createAWSWorkflowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
