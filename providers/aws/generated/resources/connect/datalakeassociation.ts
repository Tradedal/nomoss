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
  new globalThis.RegExp("^[-a-zA-Z0-9]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d+$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  InstanceId: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  DataSetId: Schema.String.annotate({
    description: "The identifier of the analytics data set.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  TargetAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the target account",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
});

export type AWSDataLakeAssociationProps =
  typeof AWSDataLakeAssociationPropsSchema.Type;

export const AWSDataLakeAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "datalakeassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceId"], ["DataSetId"], ["TargetAccountId"]],
    },
    primaryIdentifier: [
      "/properties/InstanceId",
      "/properties/DataSetId",
      "/properties/TargetAccountId",
    ],
  });

export const AWSDataLakeAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataLakeAssociationResourceSchema,
);

export type AWSDataLakeAssociationOutputs =
  typeof AWSDataLakeAssociationOutputsSchema.Type;

export const AWSDataLakeAssociationOutputsSchema = Schema.Struct({
  ResourceShareId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Resource Access Manager share ID",
    }),
  ),
  ResourceShareArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the AWS Resource Access Manager share",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  InstanceId: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  DataSetId: Schema.String.annotate({
    description: "The identifier of the analytics data set.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  TargetAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the target account",
    }).check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_2,
    ),
  ),
});

export type AWSDataLakeAssociationRequest =
  typeof AWSDataLakeAssociationRequestSchema.Type;

export const AWSDataLakeAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSDataLakeAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataLakeAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("datalakeassociation"),
});

/**
 * The AWSDataLakeAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataLakeAssociationResource<
  Props = AWSDataLakeAssociationProps,
> extends ResourceDeclaration<
  typeof AWSDataLakeAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceShareId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceShareId() {
    return this.readOutput(
      "ResourceShareId",
      Schema.requiredKey(
        AWSDataLakeAssociationOutputsSchema.fields.ResourceShareId,
      ),
    );
  }
  /**
   * The ResourceShareArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceShareArn() {
    return this.readOutput(
      "ResourceShareArn",
      Schema.requiredKey(
        AWSDataLakeAssociationOutputsSchema.fields.ResourceShareArn,
      ),
    );
  }
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      AWSDataLakeAssociationOutputsSchema.fields.InstanceId,
    );
  }
  /**
   * The DataSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataSetId() {
    return this.readOutput(
      "DataSetId",
      AWSDataLakeAssociationOutputsSchema.fields.DataSetId,
    );
  }
  /**
   * The TargetAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetAccountId() {
    return this.readOutput(
      "TargetAccountId",
      Schema.requiredKey(
        AWSDataLakeAssociationOutputsSchema.fields.TargetAccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataLakeAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDataLakeAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataLakeAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataLakeAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataLakeAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataLakeAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataLakeAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataLakeAssociationResource(fields);
}

/**
 * The AWSDataLakeAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataLakeAssociation = Effect.fn("AWSDataLakeAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataLakeAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDataLakeAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataLakeAssociationResourceTypeSchema,
      {
        propsSchema: AWSDataLakeAssociationPropsSchema,
        requestSchema: AWSDataLakeAssociationRequestSchema,
        outputsSchema: AWSDataLakeAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataLakeAssociationResource =
      createAWSDataLakeAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
