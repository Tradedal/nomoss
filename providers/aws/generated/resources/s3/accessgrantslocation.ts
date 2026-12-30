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
  IamRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the access grant location's associated IAM role.",
    examples: ["arn:aws:iamw::123456789012:role/rolename"],
  }),
  LocationScope: Schema.String.annotate({
    description: "Descriptor for where the location actually points",
    examples: ["s3://test-bucket-access-grants-cmh/prefixA"],
  }),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

export type AWSAccessGrantsLocationProps =
  typeof AWSAccessGrantsLocationPropsSchema.Type;

export const AWSAccessGrantsLocationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "s3",
    resource: "accessgrantslocation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Tags"]],
    },
    primaryIdentifier: ["/properties/AccessGrantsLocationId"],
  });

export const AWSAccessGrantsLocationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessGrantsLocationResourceSchema,
);

export type AWSAccessGrantsLocationOutputs =
  typeof AWSAccessGrantsLocationOutputsSchema.Type;

export const AWSAccessGrantsLocationOutputsSchema = Schema.Struct({
  AccessGrantsLocationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the specified Access Grants location.",
      examples: [
        "arn:aws:s3:us-east-2:479290226168:access-grants/default/location/125f332b-a499-4eb6-806f-8a6a1aa4cb96",
      ],
    }),
  ),
  AccessGrantsLocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier for the specified Access Grants location.",
    }),
  ),
});

export type AWSAccessGrantsLocationRequest =
  typeof AWSAccessGrantsLocationRequestSchema.Type;

export const AWSAccessGrantsLocationRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessGrantsLocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessGrantsLocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("s3"),
  resource: Schema.tag("accessgrantslocation"),
});

/**
 * The AWSAccessGrantsLocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessGrantsLocationResource<
  Props = AWSAccessGrantsLocationProps,
> extends ResourceDeclaration<
  typeof AWSAccessGrantsLocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccessGrantsLocationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessGrantsLocationArn() {
    return this.readOutput(
      "AccessGrantsLocationArn",
      Schema.requiredKey(
        AWSAccessGrantsLocationOutputsSchema.fields.AccessGrantsLocationArn,
      ),
    );
  }
  /**
   * The AccessGrantsLocationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessGrantsLocationId() {
    return this.readOutput(
      "AccessGrantsLocationId",
      Schema.requiredKey(
        AWSAccessGrantsLocationOutputsSchema.fields.AccessGrantsLocationId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessGrantsLocationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSAccessGrantsLocationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAccessGrantsLocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessGrantsLocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessGrantsLocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessGrantsLocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessGrantsLocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessGrantsLocationResource(fields);
}

/**
 * The AWSAccessGrantsLocation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessGrantsLocation = Effect.fn("AWSAccessGrantsLocation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAccessGrantsLocationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAccessGrantsLocationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAccessGrantsLocationResourceTypeSchema,
      {
        propsSchema: AWSAccessGrantsLocationPropsSchema,
        requestSchema: AWSAccessGrantsLocationRequestSchema,
        outputsSchema: AWSAccessGrantsLocationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAccessGrantsLocationResource =
      createAWSAccessGrantsLocationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
