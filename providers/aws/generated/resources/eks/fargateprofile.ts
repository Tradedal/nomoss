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

const Label = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the label.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description: "The value for the label. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a pod.",
  identifier: "Label",
});

const Selector = Schema.Struct({
  Namespace: Schema.String.check(Schema.isMinLength(1)),
  Labels: Schema.optionalKey(Schema.Array(Label)),
}).annotate({ identifier: "Selector" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ClusterName: Schema.String.annotate({
    description: "Name of the Cluster",
  }).check(Schema.isMinLength(1)),
  FargateProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of FargateProfile" }).check(
      Schema.isMinLength(1),
    ),
  ),
  PodExecutionRoleArn: Schema.String.annotate({
    description: "The IAM policy arn for pods",
  }).check(Schema.isMinLength(1)),
  Subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  Selectors: Schema.Array(Selector).check(Schema.isMinLength(1)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSFargateProfileProps = typeof AWSFargateProfilePropsSchema.Type;

export const AWSFargateProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "eks",
    resource: "fargateprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClusterName"],
        ["FargateProfileName"],
        ["PodExecutionRoleArn"],
        ["Subnets"],
        ["Selectors"],
      ],
    },
    primaryIdentifier: [
      "/properties/ClusterName",
      "/properties/FargateProfileName",
    ],
  });

export const AWSFargateProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFargateProfileResourceSchema,
);

export type AWSFargateProfileOutputs =
  typeof AWSFargateProfileOutputsSchema.Type;

export const AWSFargateProfileOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  ClusterName: Schema.String.annotate({
    description: "Name of the Cluster",
  }).check(Schema.isMinLength(1)),
  FargateProfileName: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of FargateProfile" }).check(
      Schema.isMinLength(1),
    ),
  ),
});

export type AWSFargateProfileRequest =
  typeof AWSFargateProfileRequestSchema.Type;

export const AWSFargateProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSFargateProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFargateProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("eks"),
  resource: Schema.tag("fargateprofile"),
});

/**
 * The AWSFargateProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFargateProfileResource<
  Props = AWSFargateProfileProps,
> extends ResourceDeclaration<
  typeof AWSFargateProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFargateProfileOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ClusterName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClusterName() {
    return this.readOutput(
      "ClusterName",
      AWSFargateProfileOutputsSchema.fields.ClusterName,
    );
  }
  /**
   * The FargateProfileName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FargateProfileName() {
    return this.readOutput(
      "FargateProfileName",
      Schema.requiredKey(
        AWSFargateProfileOutputsSchema.fields.FargateProfileName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFargateProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFargateProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFargateProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFargateProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFargateProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFargateProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFargateProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFargateProfileResource(fields);
}

/**
 * The AWSFargateProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFargateProfile = Effect.fn("AWSFargateProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFargateProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFargateProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFargateProfileResourceTypeSchema,
      {
        propsSchema: AWSFargateProfilePropsSchema,
        requestSchema: AWSFargateProfileRequestSchema,
        outputsSchema: AWSFargateProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFargateProfileResource =
      createAWSFargateProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
