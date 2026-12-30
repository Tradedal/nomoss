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

const SseSpecification = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "KMS Key Arn used to encrypt the group policy",
    }),
  ),
  CustomerManagedKeyEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to encrypt the policy with the provided key or disable encryption",
    }),
  ),
}).annotate({
  description:
    "The configuration options for customer provided KMS encryption.",
  identifier: "SseSpecification",
});

const ResourceInputProperties = Schema.Struct({
  VerifiedAccessInstanceId: Schema.String.annotate({
    description: "The ID of the AWS Verified Access instance.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the AWS Verified Access group.",
    }),
  ),
  PolicyDocument: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Verified Access policy document.",
    }),
  ),
  PolicyEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The status of the Verified Access policy.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
  SseSpecification: Schema.optionalKey(SseSpecification),
});

export type AWSVerifiedAccessGroupProps =
  typeof AWSVerifiedAccessGroupPropsSchema.Type;

export const AWSVerifiedAccessGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "verifiedaccessgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/VerifiedAccessGroupId"],
  });

export const AWSVerifiedAccessGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVerifiedAccessGroupResourceSchema,
);

export type AWSVerifiedAccessGroupOutputs =
  typeof AWSVerifiedAccessGroupOutputsSchema.Type;

export const AWSVerifiedAccessGroupOutputsSchema = Schema.Struct({
  VerifiedAccessGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the AWS Verified Access group.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time this Verified Access Group was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Time this Verified Access Group was last updated.",
    }),
  ),
  Owner: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS account number that owns the group.",
    }),
  ),
  VerifiedAccessGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the Verified Access group.",
    }),
  ),
});

export type AWSVerifiedAccessGroupRequest =
  typeof AWSVerifiedAccessGroupRequestSchema.Type;

export const AWSVerifiedAccessGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSVerifiedAccessGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVerifiedAccessGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("verifiedaccessgroup"),
});

/**
 * The AWSVerifiedAccessGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVerifiedAccessGroupResource<
  Props = AWSVerifiedAccessGroupProps,
> extends ResourceDeclaration<
  typeof AWSVerifiedAccessGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The VerifiedAccessGroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAccessGroupId() {
    return this.readOutput(
      "VerifiedAccessGroupId",
      Schema.requiredKey(
        AWSVerifiedAccessGroupOutputsSchema.fields.VerifiedAccessGroupId,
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
        AWSVerifiedAccessGroupOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSVerifiedAccessGroupOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The Owner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Owner() {
    return this.readOutput(
      "Owner",
      Schema.requiredKey(AWSVerifiedAccessGroupOutputsSchema.fields.Owner),
    );
  }
  /**
   * The VerifiedAccessGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VerifiedAccessGroupArn() {
    return this.readOutput(
      "VerifiedAccessGroupArn",
      Schema.requiredKey(
        AWSVerifiedAccessGroupOutputsSchema.fields.VerifiedAccessGroupArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVerifiedAccessGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVerifiedAccessGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVerifiedAccessGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVerifiedAccessGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVerifiedAccessGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVerifiedAccessGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVerifiedAccessGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVerifiedAccessGroupResource(fields);
}

/**
 * The AWSVerifiedAccessGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVerifiedAccessGroup = Effect.fn("AWSVerifiedAccessGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVerifiedAccessGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVerifiedAccessGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVerifiedAccessGroupResourceTypeSchema,
      {
        propsSchema: AWSVerifiedAccessGroupPropsSchema,
        requestSchema: AWSVerifiedAccessGroupRequestSchema,
        outputsSchema: AWSVerifiedAccessGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVerifiedAccessGroupResource =
      createAWSVerifiedAccessGroupDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
