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

const ResourceInputProperties = Schema.Struct({
  ClusterName: Schema.String.annotate({
    description:
      "The cluster that the pod identity association is created for.",
  }).check(Schema.isMinLength(1)),
  RoleArn: Schema.String.annotate({
    description:
      "The IAM role ARN that the pod identity association is created for.",
  }),
  Namespace: Schema.String.annotate({
    description:
      "The Kubernetes namespace that the pod identity association is created for.",
  }),
  ServiceAccount: Schema.String.annotate({
    description:
      "The Kubernetes service account that the pod identity association is created for.",
  }),
  TargetRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Target Role Arn of the pod identity association.",
    }).check(Schema.isMinLength(1)),
  ),
  Policy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The policy of the pod identity association.",
    }).check(Schema.isMinLength(1)),
  ),
  DisableSessionTags: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The Disable Session Tags of the pod identity association.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSPodIdentityAssociationProps =
  typeof AWSPodIdentityAssociationPropsSchema.Type;

export const AWSPodIdentityAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "eks",
    resource: "podidentityassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ClusterName"], ["Namespace"], ["ServiceAccount"]],
    },
    primaryIdentifier: ["/properties/AssociationArn"],
  });

export const AWSPodIdentityAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPodIdentityAssociationResourceSchema,
);

export type AWSPodIdentityAssociationOutputs =
  typeof AWSPodIdentityAssociationOutputsSchema.Type;

export const AWSPodIdentityAssociationOutputsSchema = Schema.Struct({
  AssociationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the pod identity association.",
    }),
  ),
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the pod identity association.",
    }).check(Schema.isMinLength(1)),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The External Id of the pod identity association.",
    }).check(Schema.isMinLength(1)),
  ),
});

export type AWSPodIdentityAssociationRequest =
  typeof AWSPodIdentityAssociationRequestSchema.Type;

export const AWSPodIdentityAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSPodIdentityAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPodIdentityAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("podidentityassociation"),
});

/**
 * The AWSPodIdentityAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPodIdentityAssociationResource<
  Props = AWSPodIdentityAssociationProps,
> extends ResourceDeclaration<
  typeof AWSPodIdentityAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationArn() {
    return this.readOutput(
      "AssociationArn",
      Schema.requiredKey(
        AWSPodIdentityAssociationOutputsSchema.fields.AssociationArn,
      ),
    );
  }
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSPodIdentityAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The ExternalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExternalId() {
    return this.readOutput(
      "ExternalId",
      Schema.requiredKey(
        AWSPodIdentityAssociationOutputsSchema.fields.ExternalId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPodIdentityAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPodIdentityAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPodIdentityAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPodIdentityAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPodIdentityAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPodIdentityAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPodIdentityAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPodIdentityAssociationResource(fields);
}

/**
 * The AWSPodIdentityAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPodIdentityAssociation = Effect.fn("AWSPodIdentityAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPodIdentityAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSPodIdentityAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPodIdentityAssociationResourceTypeSchema,
      {
        propsSchema: AWSPodIdentityAssociationPropsSchema,
        requestSchema: AWSPodIdentityAssociationRequestSchema,
        outputsSchema: AWSPodIdentityAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPodIdentityAssociationResource =
      createAWSPodIdentityAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
