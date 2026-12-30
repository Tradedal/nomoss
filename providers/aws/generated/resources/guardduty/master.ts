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

const ResourceInputProperties = Schema.Struct({
  MasterId: Schema.String.annotate({
    description: "ID of the account used as the master account.",
  }),
  InvitationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Value used to validate the master account to the member account.",
    }),
  ),
  DetectorId: Schema.String.annotate({
    description: "Unique ID of the detector of the GuardDuty member account.",
  }),
});

export type AWSMasterProps = typeof AWSMasterPropsSchema.Type;

export const AWSMasterResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "guardduty",
  resource: "master",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["MasterId"], ["InvitationId"], ["DetectorId"]],
  },
  primaryIdentifier: ["/properties/DetectorId", "/properties/MasterId"],
});

export const AWSMasterPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMasterResourceSchema,
);

export type AWSMasterOutputs = typeof AWSMasterOutputsSchema.Type;

export const AWSMasterOutputsSchema = Schema.Struct({
  DetectorId: Schema.String.annotate({
    description: "Unique ID of the detector of the GuardDuty member account.",
  }),
  MasterId: Schema.String.annotate({
    description: "ID of the account used as the master account.",
  }),
});

export type AWSMasterRequest = typeof AWSMasterRequestSchema.Type;

export const AWSMasterRequestSchema = ResourceInputProperties;

/**
 * The AWSMasterResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMasterResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("master"),
});

/**
 * The AWSMasterResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMasterResource<
  Props = AWSMasterProps,
> extends ResourceDeclaration<typeof AWSMasterResourceTypeSchema.Type, Props> {
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      AWSMasterOutputsSchema.fields.DetectorId,
    );
  }
  /**
   * The MasterId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MasterId() {
    return this.readOutput("MasterId", AWSMasterOutputsSchema.fields.MasterId);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMasterOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMasterOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMasterDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMasterDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMasterResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMasterResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMasterResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMasterResource(fields);
}

/**
 * The AWSMaster function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMaster = Effect.fn("AWSMaster")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMasterProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMasterPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMasterResourceTypeSchema,
    {
      propsSchema: AWSMasterPropsSchema,
      requestSchema: AWSMasterRequestSchema,
      outputsSchema: AWSMasterOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMasterResource = createAWSMasterDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
