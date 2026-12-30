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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({ description: "The status of the lifecycle policy." });

const ResourceInputAlternatives_1 = Schema.Literals([
  "AMI_IMAGE",
  "CONTAINER_IMAGE",
]).annotate({ description: "The resource type of the lifecycle policy." });

const IncludeResources = Schema.Struct({
  Amis: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Use to configure lifecycle actions on AMIs.",
    }),
  ),
  Containers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Use to configure lifecycle actions on containers.",
    }),
  ),
  Snapshots: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Use to configure lifecycle actions on snapshots.",
    }),
  ),
}).annotate({
  description: "The included resources of the policy detail.",
  identifier: "IncludeResources",
});

const Action = Schema.Struct({
  Type: Schema.Literals(["DELETE", "DEPRECATE", "DISABLE"]).annotate({
    description: "The action type of the policy detail.",
  }),
  IncludeResources: Schema.optionalKey(IncludeResources),
}).annotate({
  description: "The action of the policy detail.",
  identifier: "Action",
});

const TimeUnit = Schema.Literals(["DAYS", "WEEKS", "MONTHS", "YEARS"]).annotate(
  { description: "A time unit.", identifier: "TimeUnit" },
);

const Filter = Schema.Struct({
  Type: Schema.Literals(["AGE", "COUNT"]).annotate({
    description: "The filter type.",
  }),
  Value: Schema.Number.annotate({ description: "The filter value." }).check(
    Schema.isInt(),
  ),
  Unit: Schema.optionalKey(TimeUnit),
  RetainAtLeast: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The minimum number of Image Builder resources to retain.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "The filters to apply of the policy detail.",
  identifier: "Filter",
});

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "Use to apply lifecycle policy actions on AMIs distributed to a set of regions.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "Use to apply lifecycle policy actions on AMIs shared with a set of regions.",
});

const LastLaunched = Schema.Struct({
  Value: Schema.Number.annotate({
    description: "The last launched value.",
  }).check(Schema.isInt()),
  Unit: TimeUnit,
}).annotate({
  description: "The last launched time of a resource.",
  identifier: "LastLaunched",
});

const AmiExclusionRules = Schema.Struct({
  IsPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use to apply lifecycle policy actions on whether the AMI is public.",
    }),
  ),
  Regions: Schema.optionalKey(ResourceInputItems),
  SharedAccounts: Schema.optionalKey(ResourceInputItems_1),
  LastLaunched: Schema.optionalKey(LastLaunched),
  TagMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "The AMIs to select by tag." }),
  ),
}).annotate({
  description: "The AMI exclusion rules for the policy detail.",
  identifier: "AmiExclusionRules",
});

const ExclusionRules = Schema.Struct({
  TagMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "The Image Builder tags to filter on." }),
  ),
  Amis: Schema.optionalKey(AmiExclusionRules),
}).annotate({
  description: "The exclusion rules to apply of the policy detail.",
  identifier: "ExclusionRules",
});

const PolicyDetail = Schema.Struct({
  Action: Action,
  Filter: Filter,
  ExclusionRules: Schema.optionalKey(ExclusionRules),
}).annotate({
  description: "The policy detail of the lifecycle policy.",
  identifier: "PolicyDetail",
});

const RecipeSelection = Schema.Struct({
  Name: Schema.String.annotate({ description: "The recipe name." }),
  SemanticVersion: Schema.String.annotate({
    description: "The recipe version.",
  }),
}).annotate({
  description: "The recipe to apply the lifecycle policy for.",
  identifier: "RecipeSelection",
});

const ResourceInputItems_2 = Schema.Array(RecipeSelection).annotate({
  description: "The recipes to select.",
});

const ResourceSelection = Schema.Struct({
  Recipes: Schema.optionalKey(ResourceInputItems_2),
  TagMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description: "The Image Builder resources to select by tag.",
    }),
  ),
}).annotate({
  description: "The resource selection for the lifecycle policy.",
  identifier: "ResourceSelection",
});

const AmiExclusionRules_1 = Schema.Struct({
  IsPublic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use to apply lifecycle policy actions on whether the AMI is public.",
    }),
  ),
  Regions: Schema.optionalKey(ResourceInputItems),
  SharedAccounts: Schema.optionalKey(ResourceInputItems_1),
  LastLaunched: Schema.optionalKey(LastLaunched),
  TagMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The AMIs to select by tag." }),
  ),
}).annotate({
  description: "The AMI exclusion rules for the policy detail.",
  identifier: "AmiExclusionRules_1",
});

const ExclusionRules_1 = Schema.Struct({
  TagMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The Image Builder tags to filter on." }),
  ),
  Amis: Schema.optionalKey(AmiExclusionRules_1),
}).annotate({
  description: "The exclusion rules to apply of the policy detail.",
  identifier: "ExclusionRules_1",
});

const PolicyDetail_1 = Schema.Struct({
  Action: Action,
  Filter: Filter,
  ExclusionRules: Schema.optionalKey(ExclusionRules_1),
}).annotate({
  description: "The policy detail of the lifecycle policy.",
  identifier: "PolicyDetail_1",
});

const ResourceSelection_1 = Schema.Struct({
  Recipes: Schema.optionalKey(ResourceInputItems_2),
  TagMap: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "The Image Builder resources to select by tag.",
    }),
  ),
}).annotate({
  description: "The resource selection for the lifecycle policy.",
  identifier: "ResourceSelection_1",
});

export type AWSLifecyclePolicyProps = typeof AWSLifecyclePolicyPropsSchema.Type;

export const AWSLifecyclePolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "imagebuilder",
    resource: "lifecyclepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSLifecyclePolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the lifecycle policy.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the lifecycle policy.",
      }),
    ),
    Status: Schema.optionalKey(ResourceInputAlternatives),
    ExecutionRole: Schema.String.annotate({
      description: "The execution role of the lifecycle policy.",
    }),
    ResourceType: ResourceInputAlternatives_1,
    PolicyDetails: Schema.Array(PolicyDetail).annotate({
      description: "The policy details of the lifecycle policy.",
    }),
    ResourceSelection: ResourceSelection,
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "The tags associated with the lifecycle policy.",
      }),
    ),
  }),
  AWSLifecyclePolicyResourceSchema,
);

export type AWSLifecyclePolicyOutputs =
  typeof AWSLifecyclePolicyOutputsSchema.Type;

export const AWSLifecyclePolicyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the lifecycle policy.",
    }),
  ),
});

export type AWSLifecyclePolicyRequest =
  typeof AWSLifecyclePolicyRequestSchema.Type;

export const AWSLifecyclePolicyRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the lifecycle policy.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the lifecycle policy.",
    }),
  ),
  Status: Schema.optionalKey(ResourceInputAlternatives),
  ExecutionRole: Schema.String.annotate({
    description: "The execution role of the lifecycle policy.",
  }),
  ResourceType: ResourceInputAlternatives_1,
  PolicyDetails: Schema.Array(PolicyDetail_1).annotate({
    description: "The policy details of the lifecycle policy.",
  }),
  ResourceSelection: ResourceSelection_1,
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "The tags associated with the lifecycle policy.",
    }),
  ),
});

/**
 * The AWSLifecyclePolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLifecyclePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("lifecyclepolicy"),
});

/**
 * The AWSLifecyclePolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLifecyclePolicyResource<
  Props = AWSLifecyclePolicyProps,
> extends ResourceDeclaration<
  typeof AWSLifecyclePolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLifecyclePolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLifecyclePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLifecyclePolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLifecyclePolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLifecyclePolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLifecyclePolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLifecyclePolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLifecyclePolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLifecyclePolicyResource(fields);
}

/**
 * The AWSLifecyclePolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLifecyclePolicy = Effect.fn("AWSLifecyclePolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLifecyclePolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLifecyclePolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLifecyclePolicyResourceTypeSchema,
      {
        propsSchema: AWSLifecyclePolicyPropsSchema,
        requestSchema: AWSLifecyclePolicyRequestSchema,
        outputsSchema: AWSLifecyclePolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLifecyclePolicyResource =
      createAWSLifecyclePolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
