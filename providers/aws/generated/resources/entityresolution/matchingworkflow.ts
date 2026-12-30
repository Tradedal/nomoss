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
  new globalThis.RegExp("^[a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(schemamapping\\/.*)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):.*:.*:[0-9]+:.*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_0-9- \\t]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^arn:(aws|aws-us-gov|aws-cn):kms:.*:[0-9]+:.*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):profile:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(domains\\/[a-zA-Z_0-9-]{1,255})$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):profile:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(domains\\/[a-zA-Z_0-9-]{1,255}\\/object-types\\/[a-zA-Z_0-9-]{1,255})$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/([^/]+)\\/?(.*?([^/]+)\\/?)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(matchingworkflow\\/.*)$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const EntityName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9-]*$",
    identifier: "EntityName",
  }),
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
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(schemamapping\\/.*)$",
    identifier: "SchemaMappingArn",
  }),
);

const InputSource = Schema.Struct({
  InputSourceARN: Schema.String.annotate({
    description: "An Glue table ARN for the input source table",
  }).check(resourcePattern_3),
  SchemaArn: SchemaMappingArn,
  ApplyNormalization: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "InputSource" });

const ResourceInputItems = Schema.Array(InputSource).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(20),
);

const AttributeName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9- \\t]*$",
    identifier: "AttributeName",
  }),
);

const OutputAttribute = Schema.Struct({
  Name: AttributeName,
  Hashed: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "OutputAttribute" });

const KMSArn = Schema.String.check(
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):kms:.*:[0-9]+:.*$",
    identifier: "KMSArn",
  }),
);

const CustomerProfilesDomainArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the Customer Profiles domain",
}).check(
  resourcePattern_6.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):profile:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(domains\\/[a-zA-Z_0-9-]{1,255})$",
    identifier: "CustomerProfilesDomainArn",
  }),
);

const CustomerProfilesObjectTypeArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the Customer Profiles object type",
}).check(
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):profile:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(domains\\/[a-zA-Z_0-9-]{1,255}\\/object-types\\/[a-zA-Z_0-9-]{1,255})$",
    identifier: "CustomerProfilesObjectTypeArn",
  }),
);

const CustomerProfilesIntegrationConfig = Schema.Struct({
  DomainArn: CustomerProfilesDomainArn,
  ObjectTypeArn: CustomerProfilesObjectTypeArn,
}).annotate({
  description:
    "The Customer Profiles integration configuration for the output source",
  identifier: "CustomerProfilesIntegrationConfig",
});

const OutputSource = Schema.Struct({
  OutputS3Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 path to which Entity Resolution will write the output table",
    }).check(resourcePattern_8),
  ),
  Output: Schema.Array(OutputAttribute).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(750),
  ),
  KMSArn: Schema.optionalKey(KMSArn),
  ApplyNormalization: Schema.optionalKey(Schema.Boolean),
  CustomerProfilesIntegrationConfig: Schema.optionalKey(
    CustomerProfilesIntegrationConfig,
  ),
}).annotate({ identifier: "OutputSource" });

const ResourceInputItems_1 = Schema.Array(OutputSource).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(1),
);

const ResolutionType = Schema.Literals([
  "RULE_MATCHING",
  "ML_MATCHING",
  "PROVIDER",
]).annotate({ identifier: "ResolutionType" });

const Rule = Schema.Struct({
  RuleName: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
  MatchingKeys: Schema.Array(AttributeName).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15),
  ),
}).annotate({ identifier: "Rule" });

const RuleBasedProperties = Schema.Struct({
  Rules: Schema.Array(Rule).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(25),
  ),
  AttributeMatchingModel: Schema.Literals(["ONE_TO_ONE", "MANY_TO_MANY"]),
  MatchPurpose: Schema.optionalKey(
    Schema.Literals(["IDENTIFIER_GENERATION", "INDEXING"]),
  ),
}).annotate({ identifier: "RuleBasedProperties" });

const RuleCondition = Schema.Struct({
  RuleName: Schema.optionalKey(AttributeName),
  Condition: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RuleCondition" });

const MatchingConfig = Schema.Struct({
  EnableTransitiveMatching: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables transitive matching to process records across all rule levels and connect unmatched records to existing match groups",
    }),
  ),
}).annotate({
  description:
    "Configuration for matching behavior within rule condition properties",
  identifier: "MatchingConfig",
});

const RuleConditionProperties = Schema.Struct({
  Rules: Schema.Array(RuleCondition).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(25),
  ),
  MatchingConfig: Schema.optionalKey(MatchingConfig),
}).annotate({ identifier: "RuleConditionProperties" });

const IntermediateSourceConfiguration = Schema.Struct({
  IntermediateS3Path: Schema.String.annotate({
    description:
      "The s3 path that would be used to stage the intermediate data being generated during workflow execution.",
  }),
}).annotate({ identifier: "IntermediateSourceConfiguration" });

const ProviderProperties = Schema.Struct({
  ProviderServiceArn: Schema.String.annotate({
    description: "Arn of the Provider service being used.",
  }),
  ProviderConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_9),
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
  IntermediateSourceConfiguration: Schema.optionalKey(
    IntermediateSourceConfiguration,
  ),
}).annotate({ identifier: "ProviderProperties" });

const ResolutionTechniques = Schema.Struct({
  ResolutionType: Schema.optionalKey(ResolutionType),
  RuleBasedProperties: Schema.optionalKey(RuleBasedProperties),
  RuleConditionProperties: Schema.optionalKey(RuleConditionProperties),
  ProviderProperties: Schema.optionalKey(ProviderProperties),
}).annotate({ identifier: "ResolutionTechniques" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
  Schema.isUnique(),
);

const IncrementalRunConfig = Schema.Struct({
  IncrementalRunType: Schema.Literal("IMMEDIATE"),
}).annotate({ identifier: "IncrementalRunConfig" });

const MatchingWorkflowArn = Schema.String.annotate({
  description: "The default MatchingWorkflow arn",
}).check(
  resourcePattern_10.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(matchingworkflow\\/.*)$",
    identifier: "MatchingWorkflowArn",
  }),
);

const UpdatedAt = Schema.String.annotate({
  description: "The time of this MatchingWorkflow got last updated at",
  identifier: "UpdatedAt",
});

const CreatedAt = Schema.String.annotate({
  description: "The time of this MatchingWorkflow got created",
  identifier: "CreatedAt",
});

const ProviderProperties_1 = Schema.Struct({
  ProviderServiceArn: Schema.String.annotate({
    description: "Arn of the Provider service being used.",
  }),
  ProviderConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_9),
      Schema.String,
    ).annotate({
      description:
        "Additional Provider configuration that would be required for the provider service. The Configuration must be in JSON string format",
    }),
  ),
  IntermediateSourceConfiguration: Schema.optionalKey(
    IntermediateSourceConfiguration,
  ),
}).annotate({ identifier: "ProviderProperties_1" });

const ResolutionTechniques_1 = Schema.Struct({
  ResolutionType: Schema.optionalKey(ResolutionType),
  RuleBasedProperties: Schema.optionalKey(RuleBasedProperties),
  RuleConditionProperties: Schema.optionalKey(RuleConditionProperties),
  ProviderProperties: Schema.optionalKey(ProviderProperties_1),
}).annotate({ identifier: "ResolutionTechniques_1" });

export type AWSMatchingWorkflowProps =
  typeof AWSMatchingWorkflowPropsSchema.Type;

export const AWSMatchingWorkflowResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "entityresolution",
    resource: "matchingworkflow",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["WorkflowName"]],
    },
    primaryIdentifier: ["/properties/WorkflowName"],
  });

export const AWSMatchingWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    WorkflowName: EntityName,
    Description: Schema.optionalKey(Description),
    InputSourceConfig: ResourceInputItems,
    OutputSourceConfig: ResourceInputItems_1,
    ResolutionTechniques: ResolutionTechniques,
    RoleArn: Schema.String.check(resourcePattern_11),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    IncrementalRunConfig: Schema.optionalKey(IncrementalRunConfig),
  }),
  AWSMatchingWorkflowResourceSchema,
);

export type AWSMatchingWorkflowOutputs =
  typeof AWSMatchingWorkflowOutputsSchema.Type;

export const AWSMatchingWorkflowOutputsSchema = Schema.Struct({
  WorkflowArn: Schema.optionalKey(MatchingWorkflowArn),
  UpdatedAt: Schema.optionalKey(UpdatedAt),
  CreatedAt: Schema.optionalKey(CreatedAt),
  WorkflowName: EntityName,
});

export type AWSMatchingWorkflowRequest =
  typeof AWSMatchingWorkflowRequestSchema.Type;

export const AWSMatchingWorkflowRequestSchema = Schema.Struct({
  WorkflowName: EntityName,
  Description: Schema.optionalKey(Description),
  InputSourceConfig: ResourceInputItems,
  OutputSourceConfig: ResourceInputItems_1,
  ResolutionTechniques: ResolutionTechniques_1,
  RoleArn: Schema.String.check(resourcePattern_11),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  IncrementalRunConfig: Schema.optionalKey(IncrementalRunConfig),
});

/**
 * The AWSMatchingWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMatchingWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("entityresolution"),
  resource: Schema.tag("matchingworkflow"),
});

/**
 * The AWSMatchingWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMatchingWorkflowResource<
  Props = AWSMatchingWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSMatchingWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkflowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowArn() {
    return this.readOutput(
      "WorkflowArn",
      Schema.requiredKey(AWSMatchingWorkflowOutputsSchema.fields.WorkflowArn),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSMatchingWorkflowOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSMatchingWorkflowOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The WorkflowName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowName() {
    return this.readOutput(
      "WorkflowName",
      AWSMatchingWorkflowOutputsSchema.fields.WorkflowName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMatchingWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMatchingWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMatchingWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMatchingWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMatchingWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMatchingWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMatchingWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMatchingWorkflowResource(fields);
}

/**
 * The AWSMatchingWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMatchingWorkflow = Effect.fn("AWSMatchingWorkflow")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMatchingWorkflowProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMatchingWorkflowPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMatchingWorkflowResourceTypeSchema,
      {
        propsSchema: AWSMatchingWorkflowPropsSchema,
        requestSchema: AWSMatchingWorkflowRequestSchema,
        outputsSchema: AWSMatchingWorkflowOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMatchingWorkflowResource =
      createAWSMatchingWorkflowDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
