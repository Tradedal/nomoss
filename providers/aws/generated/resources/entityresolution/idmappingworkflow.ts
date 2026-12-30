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
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(schemamapping\\/.*)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idnamespace\\/[a-zA-Z_0-9-]{1,255})$|^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(matchingworkflow\\/[a-zA-Z_0-9-]{1,255})$|^arn:(aws|aws-us-gov|aws-cn):glue:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(table\\/[a-zA-Z_0-9-]{1,255}\\/[a-zA-Z_0-9-]{1,255})$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_0-9- \\t]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):(entityresolution):([a-z]{2}-[a-z]{1,10}-[0-9])::providerservice\\/([a-zA-Z0-9_-]{1,255})\\/([a-zA-Z0-9_-]{1,255})$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^arn:(aws|aws-us-gov|aws-cn):kms:.*:[0-9]+:.*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/([^/]+)\\/?(.*?([^/]+)\\/?)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(idmappingworkflow\\/.*)$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "Description",
  }),
);

const SchemaMappingArn = Schema.String.annotate({
  description: "The SchemaMapping arn associated with the Schema",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(schemamapping\\/.*)$",
    identifier: "SchemaMappingArn",
  }),
);

const IdMappingWorkflowInputSource = Schema.Struct({
  Type: Schema.optionalKey(Schema.Literals(["SOURCE", "TARGET"])),
  InputSourceARN: Schema.String.annotate({
    description:
      "An Glue table ARN for the input source table, MatchingWorkflow arn or IdNamespace ARN",
  }).check(resourcePattern_2),
  SchemaArn: Schema.optionalKey(SchemaMappingArn),
}).annotate({ identifier: "IdMappingWorkflowInputSource" });

const ResourceInputItems = Schema.Array(IdMappingWorkflowInputSource).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(20),
);

const AttributeName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9- \\t]*$",
    identifier: "AttributeName",
  }),
);

const Rule = Schema.Struct({
  MatchingKeys: Schema.Array(AttributeName).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15),
  ),
  RuleName: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
}).annotate({ identifier: "Rule" });

const IdMappingRuleBasedProperties = Schema.Struct({
  AttributeMatchingModel: Schema.Literals(["ONE_TO_ONE", "MANY_TO_MANY"]),
  RuleDefinitionType: Schema.optionalKey(Schema.Literals(["SOURCE", "TARGET"])),
  Rules: Schema.optionalKey(
    Schema.Array(Rule).check(Schema.isMinLength(1), Schema.isMaxLength(25)),
  ),
  RecordMatchingModel: Schema.Literals([
    "ONE_SOURCE_TO_ONE_TARGET",
    "MANY_SOURCE_TO_ONE_TARGET",
  ]),
}).annotate({ identifier: "IdMappingRuleBasedProperties" });

const IntermediateSourceConfiguration = Schema.Struct({
  IntermediateS3Path: Schema.String.annotate({
    description:
      "The s3 path that would be used to stage the intermediate data being generated during workflow execution.",
  }),
}).annotate({ identifier: "IntermediateSourceConfiguration" });

const ProviderProperties = Schema.Struct({
  IntermediateSourceConfiguration: Schema.optionalKey(
    IntermediateSourceConfiguration,
  ),
  ProviderServiceArn: Schema.String.annotate({
    description: "Arn of the Provider Service being used.",
  }).check(resourcePattern_4),
  ProviderConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_5),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "Additional Provider configuration that would be required for the provider service. The Configuration must be in JSON string format",
    }),
  ),
}).annotate({ identifier: "ProviderProperties" });

const ResourceInputAlternatives = Schema.Literals(["PROVIDER", "RULE_BASED"]);

const IdMappingTechniques = Schema.Struct({
  RuleBasedProperties: Schema.optionalKey(IdMappingRuleBasedProperties),
  ProviderProperties: Schema.optionalKey(ProviderProperties),
  IdMappingType: Schema.optionalKey(ResourceInputAlternatives),
  NormalizationVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IdMappingTechniques" });

const EntityName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9-]*$",
    identifier: "EntityName",
  }),
);

const KMSArn = Schema.String.check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):kms:.*:[0-9]+:.*$",
    identifier: "KMSArn",
  }),
);

const IdMappingWorkflowOutputSource = Schema.Struct({
  KMSArn: Schema.optionalKey(KMSArn),
  OutputS3Path: Schema.String.annotate({
    description:
      "The S3 path to which Entity Resolution will write the output table",
  }).check(resourcePattern_8),
}).annotate({ identifier: "IdMappingWorkflowOutputSource" });

const ResourceInputItems_1 = Schema.Array(IdMappingWorkflowOutputSource).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1),
);

const IdMappingIncrementalRunConfig = Schema.Struct({
  IncrementalRunType: Schema.Literal("ON_DEMAND"),
}).annotate({ identifier: "IdMappingIncrementalRunConfig" });

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
  Schema.isUnique(),
);

const IdMappingWorkflowArn = Schema.String.annotate({
  description: "The default IdMappingWorkflow arn",
}).check(
  resourcePattern_9.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(idmappingworkflow\\/.*)$",
    identifier: "IdMappingWorkflowArn",
  }),
);

const UpdatedAt = Schema.String.annotate({
  description: "The time of this IdMappingWorkflow got last updated at",
  identifier: "UpdatedAt",
});

const CreatedAt = Schema.String.annotate({
  description: "The time of this IdMappingWorkflow got created",
  identifier: "CreatedAt",
});

const ProviderProperties_1 = Schema.Struct({
  IntermediateSourceConfiguration: Schema.optionalKey(
    IntermediateSourceConfiguration,
  ),
  ProviderServiceArn: Schema.String.annotate({
    description: "Arn of the Provider Service being used.",
  }).check(resourcePattern_4),
  ProviderConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_5),
      Schema.String,
    ).annotate({
      description:
        "Additional Provider configuration that would be required for the provider service. The Configuration must be in JSON string format",
    }),
  ),
}).annotate({ identifier: "ProviderProperties_1" });

const IdMappingTechniques_1 = Schema.Struct({
  RuleBasedProperties: Schema.optionalKey(IdMappingRuleBasedProperties),
  ProviderProperties: Schema.optionalKey(ProviderProperties_1),
  IdMappingType: Schema.optionalKey(ResourceInputAlternatives),
  NormalizationVersion: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "IdMappingTechniques_1" });

export type AWSIdMappingWorkflowProps =
  typeof AWSIdMappingWorkflowPropsSchema.Type;

export const AWSIdMappingWorkflowResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "entityresolution",
    resource: "idmappingworkflow",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WorkflowName"]],
    },
    primaryIdentifier: ["/properties/WorkflowName"],
  });

export const AWSIdMappingWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Description),
    InputSourceConfig: ResourceInputItems,
    IdMappingTechniques: IdMappingTechniques,
    WorkflowName: EntityName,
    OutputSourceConfig: Schema.optionalKey(ResourceInputItems_1),
    IdMappingIncrementalRunConfig: Schema.optionalKey(
      IdMappingIncrementalRunConfig,
    ),
    RoleArn: Schema.String.check(resourcePattern_10),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSIdMappingWorkflowResourceSchema,
);

export type AWSIdMappingWorkflowOutputs =
  typeof AWSIdMappingWorkflowOutputsSchema.Type;

export const AWSIdMappingWorkflowOutputsSchema = Schema.Struct({
  WorkflowArn: Schema.optionalKey(IdMappingWorkflowArn),
  UpdatedAt: Schema.optionalKey(UpdatedAt),
  CreatedAt: Schema.optionalKey(CreatedAt),
  WorkflowName: EntityName,
});

export type AWSIdMappingWorkflowRequest =
  typeof AWSIdMappingWorkflowRequestSchema.Type;

export const AWSIdMappingWorkflowRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Description),
  InputSourceConfig: ResourceInputItems,
  IdMappingTechniques: IdMappingTechniques_1,
  WorkflowName: EntityName,
  OutputSourceConfig: Schema.optionalKey(ResourceInputItems_1),
  IdMappingIncrementalRunConfig: Schema.optionalKey(
    IdMappingIncrementalRunConfig,
  ),
  RoleArn: Schema.String.check(resourcePattern_10),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSIdMappingWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdMappingWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("entityresolution"),
  resource: Schema.tag("idmappingworkflow"),
});

/**
 * The AWSIdMappingWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdMappingWorkflowResource<
  Props = AWSIdMappingWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSIdMappingWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkflowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowArn() {
    return this.readOutput(
      "WorkflowArn",
      Schema.requiredKey(AWSIdMappingWorkflowOutputsSchema.fields.WorkflowArn),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSIdMappingWorkflowOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSIdMappingWorkflowOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The WorkflowName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowName() {
    return this.readOutput(
      "WorkflowName",
      AWSIdMappingWorkflowOutputsSchema.fields.WorkflowName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdMappingWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdMappingWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdMappingWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdMappingWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdMappingWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdMappingWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdMappingWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdMappingWorkflowResource(fields);
}

/**
 * The AWSIdMappingWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdMappingWorkflow = Effect.fn("AWSIdMappingWorkflow")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdMappingWorkflowProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIdMappingWorkflowPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdMappingWorkflowResourceTypeSchema,
      {
        propsSchema: AWSIdMappingWorkflowPropsSchema,
        requestSchema: AWSIdMappingWorkflowRequestSchema,
        outputsSchema: AWSIdMappingWorkflowOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdMappingWorkflowResource =
      createAWSIdMappingWorkflowDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
