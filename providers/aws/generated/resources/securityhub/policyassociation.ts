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
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$|^SELF_MANAGED_SECURITY_HUB$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ConfigurationPolicyId: Schema.String.annotate({
    description:
      "The universally unique identifier (UUID) of the configuration policy or a value of SELF_MANAGED_SECURITY_HUB for a self-managed configuration",
  }).check(resourcePattern_1),
  TargetId: Schema.String.annotate({
    description:
      "The identifier of the target account, organizational unit, or the root",
  }),
  TargetType: Schema.Literals([
    "ACCOUNT",
    "ORGANIZATIONAL_UNIT",
    "ROOT",
  ]).annotate({
    description:
      "Indicates whether the target is an AWS account, organizational unit, or the organization root",
  }),
});

export type AWSPolicyAssociationProps =
  typeof AWSPolicyAssociationPropsSchema.Type;

export const AWSPolicyAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "policyassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TargetId"], ["TargetType"]],
    },
    primaryIdentifier: ["/properties/AssociationIdentifier"],
  });

export const AWSPolicyAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyAssociationResourceSchema,
);

export type AWSPolicyAssociationOutputs =
  typeof AWSPolicyAssociationOutputsSchema.Type;

export const AWSPolicyAssociationOutputsSchema = Schema.Struct({
  AssociationStatus: Schema.optionalKey(
    Schema.Literals(["SUCCESS", "PENDING", "FAILED"]).annotate({
      description:
        "The current status of the association between the specified target and the configuration",
    }),
  ),
  AssociationType: Schema.optionalKey(
    Schema.Literals(["APPLIED", "INHERITED"]).annotate({
      description:
        "Indicates whether the association between the specified target and the configuration was directly applied by the Security Hub delegated administrator or inherited from a parent",
    }),
  ),
  AssociationStatusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: "An explanation for a FAILED value for AssociationStatus",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time, in UTC and ISO 8601 format, that the configuration policy association was last updated",
    }),
  ),
  AssociationIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier to indicates if the target has an association",
    }),
  ),
});

export type AWSPolicyAssociationRequest =
  typeof AWSPolicyAssociationRequestSchema.Type;

export const AWSPolicyAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("policyassociation"),
});

/**
 * The AWSPolicyAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyAssociationResource<
  Props = AWSPolicyAssociationProps,
> extends ResourceDeclaration<
  typeof AWSPolicyAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationStatus() {
    return this.readOutput(
      "AssociationStatus",
      Schema.requiredKey(
        AWSPolicyAssociationOutputsSchema.fields.AssociationStatus,
      ),
    );
  }
  /**
   * The AssociationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationType() {
    return this.readOutput(
      "AssociationType",
      Schema.requiredKey(
        AWSPolicyAssociationOutputsSchema.fields.AssociationType,
      ),
    );
  }
  /**
   * The AssociationStatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationStatusMessage() {
    return this.readOutput(
      "AssociationStatusMessage",
      Schema.requiredKey(
        AWSPolicyAssociationOutputsSchema.fields.AssociationStatusMessage,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSPolicyAssociationOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The AssociationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationIdentifier() {
    return this.readOutput(
      "AssociationIdentifier",
      Schema.requiredKey(
        AWSPolicyAssociationOutputsSchema.fields.AssociationIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyAssociationResource(fields);
}

/**
 * The AWSPolicyAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyAssociation = Effect.fn("AWSPolicyAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPolicyAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPolicyAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPolicyAssociationResourceTypeSchema,
      {
        propsSchema: AWSPolicyAssociationPropsSchema,
        requestSchema: AWSPolicyAssociationRequestSchema,
        outputsSchema: AWSPolicyAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPolicyAssociationResource =
      createAWSPolicyAssociationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
