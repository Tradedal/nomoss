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
  new globalThis.RegExp("^rcfg-[0-9a-z]{17}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((sn-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^snra-[0-9a-f]{17}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-f]{17}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ResourceConfigurationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(17),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  ServiceNetworkId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
  PrivateDnsEnabled: Schema.optionalKey(Schema.Boolean),
});

export type AWSServiceNetworkResourceAssociationProps =
  typeof AWSServiceNetworkResourceAssociationPropsSchema.Type;

export const AWSServiceNetworkResourceAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "servicenetworkresourceassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ResourceConfigurationId"],
        ["ServiceNetworkId"],
        ["PrivateDnsEnabled"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSServiceNetworkResourceAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSServiceNetworkResourceAssociationResourceSchema,
  );

export type AWSServiceNetworkResourceAssociationOutputs =
  typeof AWSServiceNetworkResourceAssociationOutputsSchema.Type;

export const AWSServiceNetworkResourceAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(22),
      resourcePattern_3,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
});

export type AWSServiceNetworkResourceAssociationRequest =
  typeof AWSServiceNetworkResourceAssociationRequestSchema.Type;

export const AWSServiceNetworkResourceAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSServiceNetworkResourceAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceNetworkResourceAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("vpclattice"),
    resource: Schema.tag("servicenetworkresourceassociation"),
  });

/**
 * The AWSServiceNetworkResourceAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceNetworkResourceAssociationResource<
  Props = AWSServiceNetworkResourceAssociationProps,
> extends ResourceDeclaration<
  typeof AWSServiceNetworkResourceAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSServiceNetworkResourceAssociationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSServiceNetworkResourceAssociationOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSServiceNetworkResourceAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSServiceNetworkResourceAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSServiceNetworkResourceAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceNetworkResourceAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSServiceNetworkResourceAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceNetworkResourceAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceNetworkResourceAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceNetworkResourceAssociationResource(fields);
}

/**
 * The AWSServiceNetworkResourceAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServiceNetworkResourceAssociation = Effect.fn(
  "AWSServiceNetworkResourceAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceNetworkResourceAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSServiceNetworkResourceAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceNetworkResourceAssociationResourceTypeSchema,
    {
      propsSchema: AWSServiceNetworkResourceAssociationPropsSchema,
      requestSchema: AWSServiceNetworkResourceAssociationRequestSchema,
      outputsSchema: AWSServiceNetworkResourceAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceNetworkResourceAssociationResource =
    createAWSServiceNetworkResourceAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
