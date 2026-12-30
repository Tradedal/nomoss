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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TransitGatewayId: Schema.String.annotate({
    description: "The Id of transit gateway",
  }),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSTransitGatewayPolicyTableProps =
  typeof AWSTransitGatewayPolicyTablePropsSchema.Type;

export const AWSTransitGatewayPolicyTableResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaypolicytable",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransitGatewayId"]],
    },
    primaryIdentifier: ["/properties/TransitGatewayPolicyTableId"],
  });

export const AWSTransitGatewayPolicyTablePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransitGatewayPolicyTableResourceSchema,
);

export type AWSTransitGatewayPolicyTableOutputs =
  typeof AWSTransitGatewayPolicyTableOutputsSchema.Type;

export const AWSTransitGatewayPolicyTableOutputsSchema = Schema.Struct({
  TransitGatewayPolicyTableId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Id of transit gateway policy table.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "State of the transit gateway policy table",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Creation time of the transit gateway policy table",
    }),
  ),
});

export type AWSTransitGatewayPolicyTableRequest =
  typeof AWSTransitGatewayPolicyTableRequestSchema.Type;

export const AWSTransitGatewayPolicyTableRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayPolicyTableResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayPolicyTableResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("transitgatewaypolicytable"),
});

/**
 * The AWSTransitGatewayPolicyTableResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayPolicyTableResource<
  Props = AWSTransitGatewayPolicyTableProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayPolicyTableResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayPolicyTableId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayPolicyTableId() {
    return this.readOutput(
      "TransitGatewayPolicyTableId",
      Schema.requiredKey(
        AWSTransitGatewayPolicyTableOutputsSchema.fields
          .TransitGatewayPolicyTableId,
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
        AWSTransitGatewayPolicyTableOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSTransitGatewayPolicyTableOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayPolicyTableOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayPolicyTableOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayPolicyTableDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayPolicyTableDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayPolicyTableResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayPolicyTableResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayPolicyTableResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayPolicyTableResource(fields);
}

/**
 * The AWSTransitGatewayPolicyTable function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayPolicyTable = Effect.fn(
  "AWSTransitGatewayPolicyTable",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayPolicyTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayPolicyTablePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayPolicyTableResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayPolicyTablePropsSchema,
      requestSchema: AWSTransitGatewayPolicyTableRequestSchema,
      outputsSchema: AWSTransitGatewayPolicyTableOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayPolicyTableResource =
    createAWSTransitGatewayPolicyTableDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
