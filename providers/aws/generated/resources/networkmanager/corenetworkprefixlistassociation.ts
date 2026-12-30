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
    "^arn:[a-z0-9-]+:ec2:[a-z]+-[a-z]+-[0-9]:([0-9]{12}):prefix-list\\/pl-[a-z0-9]+$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  CoreNetworkId: Schema.String.annotate({
    description: "The ID of the core network.",
  }),
  PrefixListArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the prefix list.",
  }).check(resourcePattern_1),
  PrefixListAlias: Schema.String.annotate({
    description: "The alias of the prefix list",
  }),
});

export type AWSCoreNetworkPrefixListAssociationProps =
  typeof AWSCoreNetworkPrefixListAssociationPropsSchema.Type;

export const AWSCoreNetworkPrefixListAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "corenetworkprefixlistassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CoreNetworkId"], ["PrefixListArn"], ["PrefixListAlias"]],
    },
    primaryIdentifier: [
      "/properties/CoreNetworkId",
      "/properties/PrefixListArn",
    ],
  });

export const AWSCoreNetworkPrefixListAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSCoreNetworkPrefixListAssociationResourceSchema,
  );

export type AWSCoreNetworkPrefixListAssociationOutputs =
  typeof AWSCoreNetworkPrefixListAssociationOutputsSchema.Type;

export const AWSCoreNetworkPrefixListAssociationOutputsSchema = Schema.Struct({
  CoreNetworkId: Schema.String.annotate({
    description: "The ID of the core network.",
  }),
  PrefixListArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the prefix list.",
  }).check(resourcePattern_1),
});

export type AWSCoreNetworkPrefixListAssociationRequest =
  typeof AWSCoreNetworkPrefixListAssociationRequestSchema.Type;

export const AWSCoreNetworkPrefixListAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCoreNetworkPrefixListAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCoreNetworkPrefixListAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("networkmanager"),
    resource: Schema.tag("corenetworkprefixlistassociation"),
  });

/**
 * The AWSCoreNetworkPrefixListAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCoreNetworkPrefixListAssociationResource<
  Props = AWSCoreNetworkPrefixListAssociationProps,
> extends ResourceDeclaration<
  typeof AWSCoreNetworkPrefixListAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The CoreNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkId() {
    return this.readOutput(
      "CoreNetworkId",
      AWSCoreNetworkPrefixListAssociationOutputsSchema.fields.CoreNetworkId,
    );
  }
  /**
   * The PrefixListArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PrefixListArn() {
    return this.readOutput(
      "PrefixListArn",
      AWSCoreNetworkPrefixListAssociationOutputsSchema.fields.PrefixListArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCoreNetworkPrefixListAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCoreNetworkPrefixListAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCoreNetworkPrefixListAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCoreNetworkPrefixListAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCoreNetworkPrefixListAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCoreNetworkPrefixListAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCoreNetworkPrefixListAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCoreNetworkPrefixListAssociationResource(fields);
}

/**
 * The AWSCoreNetworkPrefixListAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCoreNetworkPrefixListAssociation = Effect.fn(
  "AWSCoreNetworkPrefixListAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCoreNetworkPrefixListAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCoreNetworkPrefixListAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCoreNetworkPrefixListAssociationResourceTypeSchema,
    {
      propsSchema: AWSCoreNetworkPrefixListAssociationPropsSchema,
      requestSchema: AWSCoreNetworkPrefixListAssociationRequestSchema,
      outputsSchema: AWSCoreNetworkPrefixListAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCoreNetworkPrefixListAssociationResource =
    createAWSCoreNetworkPrefixListAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
