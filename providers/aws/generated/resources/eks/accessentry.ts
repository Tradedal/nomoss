// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const AccessScope = Schema.Struct({
  Type: Schema.Literals(["namespace", "cluster"]).annotate({
    description: "The type of the access scope.",
  }),
  Namespaces: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The namespaces to associate with the access scope. Only specify if Type is set to 'namespace'.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "The access scope of the access policy.",
  identifier: "AccessScope",
});

const AccessPolicy = Schema.Struct({
  PolicyArn: Schema.String.annotate({
    description: "The ARN of the access policy to add to the access entry.",
  }),
  AccessScope: AccessScope,
}).annotate({
  description: "An access policy to associate with the current access entry.",
  identifier: "AccessPolicy",
});

const ResourceInputProperties = Schema.Struct({
  ClusterName: Schema.String.annotate({
    description: "The cluster that the access entry is created for.",
  }).check(Schema.isMinLength(1)),
  PrincipalArn: Schema.String.annotate({
    description: "The principal ARN that the access entry is created for.",
  }).check(Schema.isMinLength(1)),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Kubernetes user that the access entry is associated with.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  KubernetesGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The Kubernetes groups that the access entry is associated with.",
      })
      .check(Schema.isUnique()),
  ),
  AccessPolicies: Schema.optionalKey(
    Schema.Array(AccessPolicy)
      .annotate({
        description:
          "An array of access policies that are associated with the access entry.",
      })
      .check(Schema.isMaxLength(20), Schema.isUnique()),
  ),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The node type to associate with the access entry.",
    }),
  ),
});

export type AWSAccessEntryProps = typeof AWSAccessEntryPropsSchema.Type;

export const AWSAccessEntryResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "eks",
    resource: "accessentry",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PrincipalArn"], ["ClusterName"], ["Type"]],
    },
    primaryIdentifier: ["/properties/PrincipalArn", "/properties/ClusterName"],
  },
);

export const AWSAccessEntryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessEntryResourceSchema,
);

export type AWSAccessEntryOutputs = typeof AWSAccessEntryOutputsSchema.Type;

export const AWSAccessEntryOutputsSchema = Schema.Struct({
  AccessEntryArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the access entry." }),
  ),
  PrincipalArn: Schema.String.annotate({
    description: "The principal ARN that the access entry is created for.",
  }).check(Schema.isMinLength(1)),
  ClusterName: Schema.String.annotate({
    description: "The cluster that the access entry is created for.",
  }).check(Schema.isMinLength(1)),
});

export type AWSAccessEntryRequest = typeof AWSAccessEntryRequestSchema.Type;

export const AWSAccessEntryRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessEntryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessEntryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("accessentry"),
});

/**
 * The AWSAccessEntryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessEntryResource<
  Props = AWSAccessEntryProps,
> extends ResourceDeclaration<
  typeof AWSAccessEntryResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccessEntryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessEntryArn() {
    return this.readOutput(
      "AccessEntryArn",
      Schema.requiredKey(AWSAccessEntryOutputsSchema.fields.AccessEntryArn),
    );
  }
  /**
   * The PrincipalArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrincipalArn() {
    return this.readOutput(
      "PrincipalArn",
      AWSAccessEntryOutputsSchema.fields.PrincipalArn,
    );
  }
  /**
   * The ClusterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterName() {
    return this.readOutput(
      "ClusterName",
      AWSAccessEntryOutputsSchema.fields.ClusterName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessEntryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessEntryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessEntryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessEntryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessEntryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessEntryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessEntryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessEntryResource(fields);
}

/**
 * The AWSAccessEntry function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessEntry = Effect.fn("AWSAccessEntry")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessEntryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessEntryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessEntryResourceTypeSchema,
    {
      propsSchema: AWSAccessEntryPropsSchema,
      requestSchema: AWSAccessEntryRequestSchema,
      outputsSchema: AWSAccessEntryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessEntryResource = createAWSAccessEntryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
