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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[a-zA-Z-]*:iam::\\d{12}:(role)\\/*", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "NONE",
  "OVERWRITE",
  "PRESERVE",
]).annotate({ description: "Resolve parameter value conflicts" });

const PodIdentityAssociation = Schema.Struct({
  ServiceAccount: Schema.String.annotate({
    description:
      "The Kubernetes service account that the pod identity association is created for.",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "The IAM role ARN that the pod identity association is created for.",
  }).check(resourcePattern_1),
}).annotate({
  description: "A pod identity to associate with an add-on.",
  identifier: "PodIdentityAssociation",
});

const ResourceInputItems = Schema.Array(PodIdentityAssociation)
  .annotate({
    description: "An array of pod identities to apply to this add-on.",
  })
  .check(Schema.isUnique());

const ResourceInputProperties = Schema.Struct({
  Namespace: Schema.String.annotate({
    description: "The custom namespace for creating the add-on",
  }),
}).annotate({
  description: "The custom namespace configuration to use with the add-on",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

export type AWSAddonProps = typeof AWSAddonPropsSchema.Type;

export const AWSAddonResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eks",
  resource: "addon",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ClusterName"], ["AddonName"], ["NamespaceConfig"]],
  },
  primaryIdentifier: ["/properties/ClusterName", "/properties/AddonName"],
});

export const AWSAddonPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterName: Schema.String.annotate({
      description: "Name of Cluster",
    }).check(Schema.isMinLength(1)),
    AddonName: Schema.String.annotate({ description: "Name of Addon" }).check(
      Schema.isMinLength(1),
    ),
    AddonVersion: Schema.optionalKey(
      Schema.String.annotate({ description: "Version of Addon" }).check(
        Schema.isMinLength(1),
      ),
    ),
    PreserveOnDelete: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: "PreserveOnDelete parameter value",
      }),
    ),
    ResolveConflicts: Schema.optionalKey(ResourceInputAlternatives),
    ServiceAccountRoleArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "IAM role to bind to the add-on's service account",
        }).check(Schema.isMinLength(1)),
      ]),
    ),
    PodIdentityAssociations: Schema.optionalKey(ResourceInputItems),
    ConfigurationValues: Schema.optionalKey(
      Schema.String.annotate({
        description: "The configuration values to use with the add-on",
      }).check(Schema.isMinLength(1)),
    ),
    NamespaceConfig: Schema.optionalKey(ResourceInputProperties),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSAddonResourceSchema,
);

export type AWSAddonOutputs = typeof AWSAddonOutputsSchema.Type;

export const AWSAddonOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the add-on",
    }),
  ),
  ClusterName: Schema.String.annotate({ description: "Name of Cluster" }).check(
    Schema.isMinLength(1),
  ),
  AddonName: Schema.String.annotate({ description: "Name of Addon" }).check(
    Schema.isMinLength(1),
  ),
});

export type AWSAddonRequest = typeof AWSAddonRequestSchema.Type;

export const AWSAddonRequestSchema = Schema.Struct({
  ClusterName: Schema.String.annotate({ description: "Name of Cluster" }).check(
    Schema.isMinLength(1),
  ),
  AddonName: Schema.String.annotate({ description: "Name of Addon" }).check(
    Schema.isMinLength(1),
  ),
  AddonVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "Version of Addon" }).check(
      Schema.isMinLength(1),
    ),
  ),
  PreserveOnDelete: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "PreserveOnDelete parameter value",
    }),
  ),
  ResolveConflicts: Schema.optionalKey(ResourceInputAlternatives),
  ServiceAccountRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "IAM role to bind to the add-on's service account",
    }).check(Schema.isMinLength(1)),
  ),
  PodIdentityAssociations: Schema.optionalKey(ResourceInputItems),
  ConfigurationValues: Schema.optionalKey(
    Schema.String.annotate({
      description: "The configuration values to use with the add-on",
    }).check(Schema.isMinLength(1)),
  ),
  NamespaceConfig: Schema.optionalKey(ResourceInputProperties),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSAddonResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAddonResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("addon"),
});

/**
 * The AWSAddonResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAddonResource<
  Props = AWSAddonProps,
> extends ResourceDeclaration<typeof AWSAddonResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAddonOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ClusterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterName() {
    return this.readOutput(
      "ClusterName",
      AWSAddonOutputsSchema.fields.ClusterName,
    );
  }
  /**
   * The AddonName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddonName() {
    return this.readOutput("AddonName", AWSAddonOutputsSchema.fields.AddonName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAddonOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAddonOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAddonDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAddonDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAddonResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAddonResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAddonResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAddonResource(fields);
}

/**
 * The AWSAddon function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAddon = Effect.fn("AWSAddon")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAddonProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAddonPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAddonResourceTypeSchema, {
    propsSchema: AWSAddonPropsSchema,
    requestSchema: AWSAddonRequestSchema,
    outputsSchema: AWSAddonOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAddonResource = createAWSAddonDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
