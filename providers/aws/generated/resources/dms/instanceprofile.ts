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
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InstanceProfileIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an identifier for the instance profile. It is used for describing/deleting/modifying. Can be name/arn",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes an availability zone of the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The optional description of the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes kms key arn for the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  PubliclyAccessible: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The property describes the publicly accessible of the instance profile",
    }),
  ),
  NetworkType: Schema.optionalKey(
    Schema.Literals(["IPV4", "DUAL"]).annotate({
      description:
        "The property describes a network type for the instance profile.",
    }),
  ),
  InstanceProfileName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The property describes a name for the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  SubnetGroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes a subnet group identifier for the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  VpcSecurityGroups: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The property describes vps security groups for the instance profile.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSInstanceProfileProps = typeof AWSInstanceProfilePropsSchema.Type;

export const AWSInstanceProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "dms",
    resource: "instanceprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/InstanceProfileArn"],
  });

export const AWSInstanceProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInstanceProfileResourceSchema,
);

export type AWSInstanceProfileOutputs =
  typeof AWSInstanceProfileOutputsSchema.Type;

export const AWSInstanceProfileOutputsSchema = Schema.Struct({
  InstanceProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The property describes an ARN of the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  InstanceProfileCreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The property describes a creating time of the instance profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  ),
});

export type AWSInstanceProfileRequest =
  typeof AWSInstanceProfileRequestSchema.Type;

export const AWSInstanceProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSInstanceProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("dms"),
  resource: Schema.tag("instanceprofile"),
});

/**
 * The AWSInstanceProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceProfileResource<
  Props = AWSInstanceProfileProps,
> extends ResourceDeclaration<
  typeof AWSInstanceProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceProfileArn() {
    return this.readOutput(
      "InstanceProfileArn",
      Schema.requiredKey(
        AWSInstanceProfileOutputsSchema.fields.InstanceProfileArn,
      ),
    );
  }
  /**
   * The InstanceProfileCreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceProfileCreationTime() {
    return this.readOutput(
      "InstanceProfileCreationTime",
      Schema.requiredKey(
        AWSInstanceProfileOutputsSchema.fields.InstanceProfileCreationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceProfileResource(fields);
}

/**
 * The AWSInstanceProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceProfile = Effect.fn("AWSInstanceProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSInstanceProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSInstanceProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSInstanceProfileResourceTypeSchema,
      {
        propsSchema: AWSInstanceProfilePropsSchema,
        requestSchema: AWSInstanceProfileRequestSchema,
        outputsSchema: AWSInstanceProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSInstanceProfileResource =
      createAWSInstanceProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
