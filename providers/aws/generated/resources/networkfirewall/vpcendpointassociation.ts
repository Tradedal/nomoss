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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(arn:aws.*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[0-9a-f]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$", "u"),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^.*$",
    identifier: "Description",
  }),
);

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^(arn:aws.*)$",
    identifier: "ResourceArn",
  }),
);

const VpcId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^vpc-[0-9a-f]+$",
    identifier: "VpcId",
  }),
);

const SubnetMapping = Schema.Struct({
  SubnetId: Schema.String.annotate({ description: "A SubnetId." }),
  IPAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "A IPAddressType" }),
  ),
}).annotate({ identifier: "SubnetMapping" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_1),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(Description),
  FirewallArn: ResourceArn,
  VpcId: VpcId,
  SubnetMapping: SubnetMapping,
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const ResourceId = Schema.String.check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$",
    identifier: "ResourceId",
  }),
);

const EndpointId = Schema.String.annotate({
  description: "An endpoint Id.",
  identifier: "EndpointId",
});

export type AWSVpcEndpointAssociationProps =
  typeof AWSVpcEndpointAssociationPropsSchema.Type;

export const AWSVpcEndpointAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkfirewall",
    resource: "vpcendpointassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FirewallArn"],
        ["Description"],
        ["VpcId"],
        ["SubnetMapping"],
      ],
    },
    primaryIdentifier: ["/properties/VpcEndpointAssociationArn"],
  });

export const AWSVpcEndpointAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVpcEndpointAssociationResourceSchema,
);

export type AWSVpcEndpointAssociationOutputs =
  typeof AWSVpcEndpointAssociationOutputsSchema.Type;

export const AWSVpcEndpointAssociationOutputsSchema = Schema.Struct({
  VpcEndpointAssociationArn: Schema.optionalKey(ResourceArn),
  VpcEndpointAssociationId: Schema.optionalKey(ResourceId),
  EndpointId: Schema.optionalKey(EndpointId),
});

export type AWSVpcEndpointAssociationRequest =
  typeof AWSVpcEndpointAssociationRequestSchema.Type;

export const AWSVpcEndpointAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSVpcEndpointAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcEndpointAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkfirewall"),
  resource: Schema.tag("vpcendpointassociation"),
});

/**
 * The AWSVpcEndpointAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcEndpointAssociationResource<
  Props = AWSVpcEndpointAssociationProps,
> extends ResourceDeclaration<
  typeof AWSVpcEndpointAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpcEndpointAssociationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpointAssociationArn() {
    return this.readOutput(
      "VpcEndpointAssociationArn",
      Schema.requiredKey(
        AWSVpcEndpointAssociationOutputsSchema.fields.VpcEndpointAssociationArn,
      ),
    );
  }
  /**
   * The VpcEndpointAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpointAssociationId() {
    return this.readOutput(
      "VpcEndpointAssociationId",
      Schema.requiredKey(
        AWSVpcEndpointAssociationOutputsSchema.fields.VpcEndpointAssociationId,
      ),
    );
  }
  /**
   * The EndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointId() {
    return this.readOutput(
      "EndpointId",
      Schema.requiredKey(
        AWSVpcEndpointAssociationOutputsSchema.fields.EndpointId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSVpcEndpointAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVpcEndpointAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVpcEndpointAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcEndpointAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcEndpointAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcEndpointAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcEndpointAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcEndpointAssociationResource(fields);
}

/**
 * The AWSVpcEndpointAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcEndpointAssociation = Effect.fn("AWSVpcEndpointAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVpcEndpointAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVpcEndpointAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVpcEndpointAssociationResourceTypeSchema,
      {
        propsSchema: AWSVpcEndpointAssociationPropsSchema,
        requestSchema: AWSVpcEndpointAssociationRequestSchema,
        outputsSchema: AWSVpcEndpointAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVpcEndpointAssociationResource =
      createAWSVpcEndpointAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
