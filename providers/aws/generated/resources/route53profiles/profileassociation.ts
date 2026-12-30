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
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ResourceId: Schema.String.annotate({
    description: "The resource that you associated the  profile with.",
  }),
  ProfileId: Schema.String.annotate({
    description:
      "The ID of the  profile that you associated with the resource that is specified by ResourceId.",
  }),
  Name: Schema.String.annotate({
    description: "The name of an association between a  Profile and a VPC.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the profile association.",
    }),
  ),
});

export type AWSProfileAssociationProps =
  typeof AWSProfileAssociationPropsSchema.Type;

export const AWSProfileAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53profiles",
    resource: "profileassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["Name"], ["ResourceId"], ["ProfileId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSProfileAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProfileAssociationResourceSchema,
);

export type AWSProfileAssociationOutputs =
  typeof AWSProfileAssociationOutputsSchema.Type;

export const AWSProfileAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Primary Identifier for  Profile Association",
    }),
  ),
});

export type AWSProfileAssociationRequest =
  typeof AWSProfileAssociationRequestSchema.Type;

export const AWSProfileAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSProfileAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfileAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53profiles"),
  resource: Schema.tag("profileassociation"),
});

/**
 * The AWSProfileAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfileAssociationResource<
  Props = AWSProfileAssociationProps,
> extends ResourceDeclaration<
  typeof AWSProfileAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProfileAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfileAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSProfileAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSProfileAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfileAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfileAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfileAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfileAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfileAssociationResource(fields);
}

/**
 * The AWSProfileAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfileAssociation = Effect.fn("AWSProfileAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProfileAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProfileAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProfileAssociationResourceTypeSchema,
      {
        propsSchema: AWSProfileAssociationPropsSchema,
        requestSchema: AWSProfileAssociationRequestSchema,
        outputsSchema: AWSProfileAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProfileAssociationResource =
      createAWSProfileAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
