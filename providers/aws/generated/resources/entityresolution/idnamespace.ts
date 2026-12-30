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
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(matchingworkflow\\/[a-zA-Z_0-9-]{1,255})$|^arn:(aws|aws-us-gov|aws-cn):glue:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(table\\/[a-zA-Z_0-9-]{1,255}\\/[a-zA-Z_0-9-]{1,255})$",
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
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:(idnamespace\\/[a-zA-Z_0-9-]{1,255})$",
    "u",
  ),
);

const EntityName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9-]*$",
    identifier: "EntityName",
  }),
);

const IdNamespaceInputSource = Schema.Struct({
  InputSourceARN: Schema.String.check(resourcePattern_2),
  SchemaName: Schema.optionalKey(EntityName),
}).annotate({ identifier: "IdNamespaceInputSource" });

const ResourceInputItems = Schema.Array(IdNamespaceInputSource).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(20),
);

const ResourceInputAlternatives = Schema.Literals(["PROVIDER", "RULE_BASED"]);

const AttributeName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9- \\t]*$",
    identifier: "AttributeName",
  }),
);

const Rule = Schema.Struct({
  RuleName: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  MatchingKeys: Schema.Array(AttributeName).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(25),
  ),
}).annotate({ identifier: "Rule" });

const RuleDefinitionType = Schema.Literals(["SOURCE", "TARGET"]).annotate({
  identifier: "RuleDefinitionType",
});

const RecordMatchingModel = Schema.Literals([
  "ONE_SOURCE_TO_ONE_TARGET",
  "MANY_SOURCE_TO_ONE_TARGET",
]).annotate({ identifier: "RecordMatchingModel" });

const NamespaceRuleBasedProperties = Schema.Struct({
  Rules: Schema.optionalKey(
    Schema.Array(Rule).check(Schema.isMinLength(1), Schema.isMaxLength(25)),
  ),
  RuleDefinitionTypes: Schema.optionalKey(Schema.Array(RuleDefinitionType)),
  AttributeMatchingModel: Schema.optionalKey(
    Schema.Literals(["ONE_TO_ONE", "MANY_TO_MANY"]),
  ),
  RecordMatchingModels: Schema.optionalKey(Schema.Array(RecordMatchingModel)),
}).annotate({ identifier: "NamespaceRuleBasedProperties" });

const ProviderServiceArn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(255),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):(entityresolution):([a-z]{2}-[a-z]{1,10}-[0-9])::providerservice\\/([a-zA-Z0-9_-]{1,255})\\/([a-zA-Z0-9_-]{1,255})$",
    identifier: "ProviderServiceArn",
  }),
);

const NamespaceProviderProperties = Schema.Struct({
  ProviderServiceArn: ProviderServiceArn,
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
        "Additional Provider configuration that would be required for the provider service. The Configuration must be in JSON string format.",
    }),
  ),
}).annotate({ identifier: "NamespaceProviderProperties" });

const IdNamespaceIdMappingWorkflowProperties = Schema.Struct({
  IdMappingType: ResourceInputAlternatives,
  RuleBasedProperties: Schema.optionalKey(NamespaceRuleBasedProperties),
  ProviderProperties: Schema.optionalKey(NamespaceProviderProperties),
}).annotate({ identifier: "IdNamespaceIdMappingWorkflowProperties" });

const ResourceInputAlternatives_1 = Schema.Literals(["SOURCE", "TARGET"]);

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
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
  Schema.isUnique(),
);

const NamespaceProviderProperties_1 = Schema.Struct({
  ProviderServiceArn: ProviderServiceArn,
  ProviderConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_5),
      Schema.String,
    ).annotate({
      description:
        "Additional Provider configuration that would be required for the provider service. The Configuration must be in JSON string format.",
    }),
  ),
}).annotate({ identifier: "NamespaceProviderProperties_1" });

const IdNamespaceIdMappingWorkflowProperties_1 = Schema.Struct({
  IdMappingType: ResourceInputAlternatives,
  RuleBasedProperties: Schema.optionalKey(NamespaceRuleBasedProperties),
  ProviderProperties: Schema.optionalKey(NamespaceProviderProperties_1),
}).annotate({ identifier: "IdNamespaceIdMappingWorkflowProperties_1" });

export type AWSIdNamespaceProps = typeof AWSIdNamespacePropsSchema.Type;

export const AWSIdNamespaceResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "entityresolution",
    resource: "idnamespace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IdNamespaceName"]],
    },
    primaryIdentifier: ["/properties/IdNamespaceName"],
  },
);

export const AWSIdNamespacePropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdNamespaceName: EntityName,
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255)),
    ),
    InputSourceConfig: Schema.optionalKey(ResourceInputItems),
    IdMappingWorkflowProperties: Schema.optionalKey(
      Schema.Array(IdNamespaceIdMappingWorkflowProperties).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(1),
      ),
    ),
    Type: ResourceInputAlternatives_1,
    RoleArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(32),
        Schema.isMaxCodePoints(512),
        resourcePattern_6,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSIdNamespaceResourceSchema,
);

export type AWSIdNamespaceOutputs = typeof AWSIdNamespaceOutputsSchema.Type;

export const AWSIdNamespaceOutputsSchema = Schema.Struct({
  IdNamespaceArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn associated with the IdNamespace",
    }).check(resourcePattern_7),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time when the IdNamespace was created",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time when the IdNamespace was updated",
    }),
  ),
  IdNamespaceName: EntityName,
});

export type AWSIdNamespaceRequest = typeof AWSIdNamespaceRequestSchema.Type;

export const AWSIdNamespaceRequestSchema = Schema.Struct({
  IdNamespaceName: EntityName,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
  InputSourceConfig: Schema.optionalKey(ResourceInputItems),
  IdMappingWorkflowProperties: Schema.optionalKey(
    Schema.Array(IdNamespaceIdMappingWorkflowProperties_1).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  Type: ResourceInputAlternatives_1,
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32),
      Schema.isMaxCodePoints(512),
      resourcePattern_6,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSIdNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("entityresolution"),
  resource: Schema.tag("idnamespace"),
});

/**
 * The AWSIdNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdNamespaceResource<
  Props = AWSIdNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSIdNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdNamespaceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdNamespaceArn() {
    return this.readOutput(
      "IdNamespaceArn",
      Schema.requiredKey(AWSIdNamespaceOutputsSchema.fields.IdNamespaceArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSIdNamespaceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSIdNamespaceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The IdNamespaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdNamespaceName() {
    return this.readOutput(
      "IdNamespaceName",
      AWSIdNamespaceOutputsSchema.fields.IdNamespaceName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdNamespaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdNamespaceResource(fields);
}

/**
 * The AWSIdNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdNamespace = Effect.fn("AWSIdNamespace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIdNamespaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIdNamespacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIdNamespaceResourceTypeSchema,
    {
      propsSchema: AWSIdNamespacePropsSchema,
      requestSchema: AWSIdNamespaceRequestSchema,
      outputsSchema: AWSIdNamespaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIdNamespaceResource = createAWSIdNamespaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
