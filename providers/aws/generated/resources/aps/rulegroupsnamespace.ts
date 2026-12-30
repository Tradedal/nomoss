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
    "^arn:(aws|aws-us-gov|aws-cn):aps:[a-z0-9-]+:[0-9]+:workspace\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):aps:[a-z0-9-]+:[0-9]+:rulegroupsnamespace\\/[a-zA-Z0-9-]+\\/[0-9A-Za-z][-.0-9A-Z_a-z]*$",
    "u",
  ),
);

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

const ResourceInputProperties = Schema.Struct({
  Workspace: Schema.String.annotate({
    description:
      "Required to identify a specific APS Workspace associated with this RuleGroupsNamespace.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description: "The RuleGroupsNamespace name.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  Data: Schema.String.annotate({
    description: "The RuleGroupsNamespace data.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSRuleGroupsNamespaceProps =
  typeof AWSRuleGroupsNamespacePropsSchema.Type;

export const AWSRuleGroupsNamespaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "aps",
    resource: "rulegroupsnamespace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Workspace"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRuleGroupsNamespacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRuleGroupsNamespaceResourceSchema,
);

export type AWSRuleGroupsNamespaceOutputs =
  typeof AWSRuleGroupsNamespaceOutputsSchema.Type;

export const AWSRuleGroupsNamespaceOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The RuleGroupsNamespace ARN.",
    }).check(resourcePattern_2),
  ),
});

export type AWSRuleGroupsNamespaceRequest =
  typeof AWSRuleGroupsNamespaceRequestSchema.Type;

export const AWSRuleGroupsNamespaceRequestSchema = ResourceInputProperties;

/**
 * The AWSRuleGroupsNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuleGroupsNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("aps"),
  resource: Schema.tag("rulegroupsnamespace"),
});

/**
 * The AWSRuleGroupsNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuleGroupsNamespaceResource<
  Props = AWSRuleGroupsNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSRuleGroupsNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRuleGroupsNamespaceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuleGroupsNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSRuleGroupsNamespaceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSRuleGroupsNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuleGroupsNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRuleGroupsNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleGroupsNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuleGroupsNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuleGroupsNamespaceResource(fields);
}

/**
 * The AWSRuleGroupsNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRuleGroupsNamespace = Effect.fn("AWSRuleGroupsNamespace")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRuleGroupsNamespaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRuleGroupsNamespacePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRuleGroupsNamespaceResourceTypeSchema,
      {
        propsSchema: AWSRuleGroupsNamespacePropsSchema,
        requestSchema: AWSRuleGroupsNamespaceRequestSchema,
        outputsSchema: AWSRuleGroupsNamespaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRuleGroupsNamespaceResource =
      createAWSRuleGroupsNamespaceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
