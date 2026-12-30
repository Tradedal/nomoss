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
  new globalThis.RegExp("[a-zA-Z0-9\\-]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      'Part of the key:value pair that defines a tag. You can use a tag key to describe a category of information, such as "customer." Tag keys are case-sensitive.',
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      'Part of the key:value pair that defines a tag. You can use a tag value to describe a specific value within a category, such as "companyA" or "companyB." Tag values are case-sensitive.',
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    'A tag associated with an AWS resource. Tags are key:value pairs that you can use to categorize and manage your resources, for purposes like billing or other management. Typically, the tag key represents a category, such as "environment", and the tag value represents a specific value within that category, such as "test," "development," or "production". Or you might set the tag key to "customer" and the value to the customer name or ID. You can specify one or more tags to add to each AWS resource, up to 50 tags for a resource.',
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ProtectionGroupId: Schema.String.annotate({
    description:
      "The name of the protection group. You use this to identify the protection group in lists and to manage the protection group, for example to update, delete, or describe it.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(36),
    resourcePattern_1,
  ),
  Aggregation: Schema.Literals(["SUM", "MEAN", "MAX"]).annotate({
    description:
      "Defines how AWS Shield combines resource data for the group in order to detect, mitigate, and report events.\n* Sum - Use the total traffic across the group. This is a good choice for most cases. Examples include Elastic IP addresses for EC2 instances that scale manually or automatically.\n* Mean - Use the average of the traffic across the group. This is a good choice for resources that share traffic uniformly. Examples include accelerators and load balancers.\n* Max - Use the highest traffic from each resource. This is useful for resources that don't share traffic and for resources that share that traffic in a non-uniform way. Examples include Amazon CloudFront and origin resources for CloudFront distributions.",
  }),
  Pattern: Schema.Literals(["ALL", "ARBITRARY", "BY_RESOURCE_TYPE"]).annotate({
    description:
      "The criteria to use to choose the protected resources for inclusion in the group. You can include all resources that have protections, provide a list of resource Amazon Resource Names (ARNs), or include all resources of a specified resource type.",
  }),
  Members: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    )
      .annotate({
        description:
          "The Amazon Resource Names (ARNs) of the resources to include in the protection group. You must set this when you set `Pattern` to `ARBITRARY` and you must not set it for any other `Pattern` setting.",
      })
      .check(Schema.isMaxLength(10000)),
  ),
  ResourceType: Schema.optionalKey(
    Schema.Literals([
      "CLOUDFRONT_DISTRIBUTION",
      "ROUTE_53_HOSTED_ZONE",
      "ELASTIC_IP_ALLOCATION",
      "CLASSIC_LOAD_BALANCER",
      "APPLICATION_LOAD_BALANCER",
      "GLOBAL_ACCELERATOR",
    ]).annotate({
      description:
        "The resource type to include in the protection group. All protected resources of this type are included in the protection group. Newly protected resources of this type are automatically added to the group. You must set this when you set `Pattern` to `BY_RESOURCE_TYPE` and you must not set it for any other `Pattern` setting.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "One or more tag key-value pairs for the Protection object.",
      })
      .check(Schema.isMaxLength(200)),
  ),
});

export type AWSProtectionGroupProps = typeof AWSProtectionGroupPropsSchema.Type;

export const AWSProtectionGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "shield",
    resource: "protectiongroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["ProtectionGroupId"]],
    },
    primaryIdentifier: ["/properties/ProtectionGroupArn"],
  });

export const AWSProtectionGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProtectionGroupResourceSchema,
);

export type AWSProtectionGroupOutputs =
  typeof AWSProtectionGroupOutputsSchema.Type;

export const AWSProtectionGroupOutputsSchema = Schema.Struct({
  ProtectionGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN (Amazon Resource Name) of the protection group.",
    }),
  ),
});

export type AWSProtectionGroupRequest =
  typeof AWSProtectionGroupRequestSchema.Type;

export const AWSProtectionGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSProtectionGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProtectionGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("shield"),
  resource: Schema.tag("protectiongroup"),
});

/**
 * The AWSProtectionGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProtectionGroupResource<
  Props = AWSProtectionGroupProps,
> extends ResourceDeclaration<
  typeof AWSProtectionGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ProtectionGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProtectionGroupArn() {
    return this.readOutput(
      "ProtectionGroupArn",
      Schema.requiredKey(
        AWSProtectionGroupOutputsSchema.fields.ProtectionGroupArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProtectionGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProtectionGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProtectionGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProtectionGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProtectionGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProtectionGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProtectionGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProtectionGroupResource(fields);
}

/**
 * The AWSProtectionGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProtectionGroup = Effect.fn("AWSProtectionGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProtectionGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProtectionGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProtectionGroupResourceTypeSchema,
      {
        propsSchema: AWSProtectionGroupPropsSchema,
        requestSchema: AWSProtectionGroupRequestSchema,
        outputsSchema: AWSProtectionGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProtectionGroupResource =
      createAWSProtectionGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
