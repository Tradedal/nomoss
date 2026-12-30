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

const IdentityCenterArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the specified AWS Identity Center.",
  identifier: "IdentityCenterArn",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  IdentityCenterArn: Schema.optionalKey(IdentityCenterArn),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const AccessGrantsInstanceArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the specified Access Grants instance.",
  identifier: "AccessGrantsInstanceArn",
});

export type AWSAccessGrantsInstanceProps =
  typeof AWSAccessGrantsInstancePropsSchema.Type;

export const AWSAccessGrantsInstanceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3",
    resource: "accessgrantsinstance",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Tags"]],
    },
    primaryIdentifier: ["/properties/AccessGrantsInstanceArn"],
  });

export const AWSAccessGrantsInstancePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessGrantsInstanceResourceSchema,
);

export type AWSAccessGrantsInstanceOutputs =
  typeof AWSAccessGrantsInstanceOutputsSchema.Type;

export const AWSAccessGrantsInstanceOutputsSchema = Schema.Struct({
  AccessGrantsInstanceArn: Schema.optionalKey(AccessGrantsInstanceArn),
  AccessGrantsInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique identifier for the specified access grants instance.",
    }),
  ),
});

export type AWSAccessGrantsInstanceRequest =
  typeof AWSAccessGrantsInstanceRequestSchema.Type;

export const AWSAccessGrantsInstanceRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessGrantsInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessGrantsInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("accessgrantsinstance"),
});

/**
 * The AWSAccessGrantsInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessGrantsInstanceResource<
  Props = AWSAccessGrantsInstanceProps,
> extends ResourceDeclaration<
  typeof AWSAccessGrantsInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccessGrantsInstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessGrantsInstanceArn() {
    return this.readOutput(
      "AccessGrantsInstanceArn",
      Schema.requiredKey(
        AWSAccessGrantsInstanceOutputsSchema.fields.AccessGrantsInstanceArn,
      ),
    );
  }
  /**
   * The AccessGrantsInstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessGrantsInstanceId() {
    return this.readOutput(
      "AccessGrantsInstanceId",
      Schema.requiredKey(
        AWSAccessGrantsInstanceOutputsSchema.fields.AccessGrantsInstanceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessGrantsInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAccessGrantsInstanceOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAccessGrantsInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessGrantsInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessGrantsInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessGrantsInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessGrantsInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessGrantsInstanceResource(fields);
}

/**
 * The AWSAccessGrantsInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessGrantsInstance = Effect.fn("AWSAccessGrantsInstance")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAccessGrantsInstanceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAccessGrantsInstancePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAccessGrantsInstanceResourceTypeSchema,
      {
        propsSchema: AWSAccessGrantsInstancePropsSchema,
        requestSchema: AWSAccessGrantsInstanceRequestSchema,
        outputsSchema: AWSAccessGrantsInstanceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAccessGrantsInstanceResource =
      createAWSAccessGrantsInstanceDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
