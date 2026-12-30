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
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^limit-[0-9a-f]{32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^queue-[0-9a-f]{32}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  FarmId: Schema.String.check(resourcePattern_1),
  LimitId: Schema.String.check(resourcePattern_2),
  QueueId: Schema.String.check(resourcePattern_3),
});

export type AWSQueueLimitAssociationProps =
  typeof AWSQueueLimitAssociationPropsSchema.Type;

export const AWSQueueLimitAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "deadline",
    resource: "queuelimitassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FarmId"], ["LimitId"], ["QueueId"]],
    },
    primaryIdentifier: [
      "/properties/FarmId",
      "/properties/LimitId",
      "/properties/QueueId",
    ],
  });

export const AWSQueueLimitAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSQueueLimitAssociationResourceSchema,
);

export type AWSQueueLimitAssociationOutputs =
  typeof AWSQueueLimitAssociationOutputsSchema.Type;

export const AWSQueueLimitAssociationOutputsSchema = Schema.Struct({
  FarmId: Schema.String.check(resourcePattern_1),
  LimitId: Schema.String.check(resourcePattern_2),
  QueueId: Schema.String.check(resourcePattern_3),
});

export type AWSQueueLimitAssociationRequest =
  typeof AWSQueueLimitAssociationRequestSchema.Type;

export const AWSQueueLimitAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSQueueLimitAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueLimitAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("queuelimitassociation"),
});

/**
 * The AWSQueueLimitAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueLimitAssociationResource<
  Props = AWSQueueLimitAssociationProps,
> extends ResourceDeclaration<
  typeof AWSQueueLimitAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The FarmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FarmId() {
    return this.readOutput(
      "FarmId",
      AWSQueueLimitAssociationOutputsSchema.fields.FarmId,
    );
  }
  /**
   * The LimitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LimitId() {
    return this.readOutput(
      "LimitId",
      AWSQueueLimitAssociationOutputsSchema.fields.LimitId,
    );
  }
  /**
   * The QueueId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueueId() {
    return this.readOutput(
      "QueueId",
      AWSQueueLimitAssociationOutputsSchema.fields.QueueId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSQueueLimitAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSQueueLimitAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSQueueLimitAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueLimitAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQueueLimitAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueLimitAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueLimitAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueLimitAssociationResource(fields);
}

/**
 * The AWSQueueLimitAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueueLimitAssociation = Effect.fn("AWSQueueLimitAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSQueueLimitAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSQueueLimitAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSQueueLimitAssociationResourceTypeSchema,
      {
        propsSchema: AWSQueueLimitAssociationPropsSchema,
        requestSchema: AWSQueueLimitAssociationRequestSchema,
        outputsSchema: AWSQueueLimitAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSQueueLimitAssociationResource =
      createAWSQueueLimitAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
