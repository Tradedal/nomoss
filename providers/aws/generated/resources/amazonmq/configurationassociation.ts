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

const ConfigurationId = Schema.Struct({
  Revision: Schema.Number.annotate({
    description: "Revision of the Configuration to apply to a Broker",
  }).check(Schema.isInt()),
  Id: Schema.String.annotate({
    description: "ID of the Configuration to apply to a Broker",
  }),
}).annotate({ identifier: "ConfigurationId" });

const ResourceInputProperties = Schema.Struct({
  Broker: Schema.String.annotate({
    description: "ID of the Broker that the configuration should be applied to",
  }),
  Configuration: ConfigurationId,
});

export type AWSConfigurationAssociationProps =
  typeof AWSConfigurationAssociationPropsSchema.Type;

export const AWSConfigurationAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "amazonmq",
    resource: "configurationassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Broker"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConfigurationAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationAssociationResourceSchema,
);

export type AWSConfigurationAssociationOutputs =
  typeof AWSConfigurationAssociationOutputsSchema.Type;

export const AWSConfigurationAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the ConfigurationAssociation Resource",
    }),
  ),
});

export type AWSConfigurationAssociationRequest =
  typeof AWSConfigurationAssociationRequestSchema.Type;

export const AWSConfigurationAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amazonmq"),
  resource: Schema.tag("configurationassociation"),
});

/**
 * The AWSConfigurationAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationAssociationResource<
  Props = AWSConfigurationAssociationProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConfigurationAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConfigurationAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfigurationAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationAssociationResource(fields);
}

/**
 * The AWSConfigurationAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationAssociation = Effect.fn(
  "AWSConfigurationAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfigurationAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfigurationAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfigurationAssociationResourceTypeSchema,
    {
      propsSchema: AWSConfigurationAssociationPropsSchema,
      requestSchema: AWSConfigurationAssociationRequestSchema,
      outputsSchema: AWSConfigurationAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfigurationAssociationResource =
    createAWSConfigurationAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
