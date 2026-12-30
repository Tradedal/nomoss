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
  IpamResourceDiscoveryId: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IPAM Resource Discovery Association.",
  }),
  IpamId: Schema.String.annotate({
    description: "The Id of the IPAM this Resource Discovery is associated to.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSIPAMResourceDiscoveryAssociationProps =
  typeof AWSIPAMResourceDiscoveryAssociationPropsSchema.Type;

export const AWSIPAMResourceDiscoveryAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ipamresourcediscoveryassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IpamId"], ["IpamResourceDiscoveryId"]],
    },
    primaryIdentifier: ["/properties/IpamResourceDiscoveryAssociationId"],
  });

export const AWSIPAMResourceDiscoveryAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSIPAMResourceDiscoveryAssociationResourceSchema,
  );

export type AWSIPAMResourceDiscoveryAssociationOutputs =
  typeof AWSIPAMResourceDiscoveryAssociationOutputsSchema.Type;

export const AWSIPAMResourceDiscoveryAssociationOutputsSchema = Schema.Struct({
  IpamArn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn of the IPAM." }),
  ),
  IpamRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "The home region of the IPAM." }),
  ),
  IpamResourceDiscoveryAssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Id of the IPAM Resource Discovery Association.",
    }),
  ),
  IpamResourceDiscoveryAssociationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the resource discovery association is a part of.",
    }),
  ),
  IsDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If the Resource Discovery Association exists due as part of CreateIpam.",
    }),
  ),
  ResourceDiscoveryStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the resource discovery.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The operational state of the Resource Discovery Association. Related to Create/Delete activities.",
    }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Account ID for the account where the shared IPAM exists.",
    }),
  ),
});

export type AWSIPAMResourceDiscoveryAssociationRequest =
  typeof AWSIPAMResourceDiscoveryAssociationRequestSchema.Type;

export const AWSIPAMResourceDiscoveryAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSIPAMResourceDiscoveryAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMResourceDiscoveryAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("ipamresourcediscoveryassociation"),
  });

/**
 * The AWSIPAMResourceDiscoveryAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMResourceDiscoveryAssociationResource<
  Props = AWSIPAMResourceDiscoveryAssociationProps,
> extends ResourceDeclaration<
  typeof AWSIPAMResourceDiscoveryAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamArn() {
    return this.readOutput(
      "IpamArn",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields.IpamArn,
      ),
    );
  }
  /**
   * The IpamRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamRegion() {
    return this.readOutput(
      "IpamRegion",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields.IpamRegion,
      ),
    );
  }
  /**
   * The IpamResourceDiscoveryAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamResourceDiscoveryAssociationId() {
    return this.readOutput(
      "IpamResourceDiscoveryAssociationId",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields
          .IpamResourceDiscoveryAssociationId,
      ),
    );
  }
  /**
   * The IpamResourceDiscoveryAssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamResourceDiscoveryAssociationArn() {
    return this.readOutput(
      "IpamResourceDiscoveryAssociationArn",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields
          .IpamResourceDiscoveryAssociationArn,
      ),
    );
  }
  /**
   * The IsDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefault() {
    return this.readOutput(
      "IsDefault",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields.IsDefault,
      ),
    );
  }
  /**
   * The ResourceDiscoveryStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceDiscoveryStatus() {
    return this.readOutput(
      "ResourceDiscoveryStatus",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields
          .ResourceDiscoveryStatus,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(
        AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields.OwnerId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIPAMResourceDiscoveryAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIPAMResourceDiscoveryAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMResourceDiscoveryAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSIPAMResourceDiscoveryAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMResourceDiscoveryAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMResourceDiscoveryAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMResourceDiscoveryAssociationResource(fields);
}

/**
 * The AWSIPAMResourceDiscoveryAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMResourceDiscoveryAssociation = Effect.fn(
  "AWSIPAMResourceDiscoveryAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPAMResourceDiscoveryAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIPAMResourceDiscoveryAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIPAMResourceDiscoveryAssociationResourceTypeSchema,
    {
      propsSchema: AWSIPAMResourceDiscoveryAssociationPropsSchema,
      requestSchema: AWSIPAMResourceDiscoveryAssociationRequestSchema,
      outputsSchema: AWSIPAMResourceDiscoveryAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIPAMResourceDiscoveryAssociationResource =
    createAWSIPAMResourceDiscoveryAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
