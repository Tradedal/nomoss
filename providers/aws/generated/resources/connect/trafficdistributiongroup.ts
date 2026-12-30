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
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("(^[\\S].*[\\S]$)|(^[\\S]$)", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description:
      "The identifier of the Amazon Connect instance that has been replicated.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(250),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description for the traffic distribution group.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(250),
      resourcePattern_2,
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name for the traffic distribution group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSTrafficDistributionGroupProps =
  typeof AWSTrafficDistributionGroupPropsSchema.Type;

export const AWSTrafficDistributionGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "trafficdistributiongroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Description"], ["Name"]],
    },
    primaryIdentifier: ["/properties/TrafficDistributionGroupArn"],
  });

export const AWSTrafficDistributionGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrafficDistributionGroupResourceSchema,
);

export type AWSTrafficDistributionGroupOutputs =
  typeof AWSTrafficDistributionGroupOutputsSchema.Type;

export const AWSTrafficDistributionGroupOutputsSchema = Schema.Struct({
  TrafficDistributionGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the traffic distribution group.",
    }).check(resourcePattern_3),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATION_IN_PROGRESS",
      "ACTIVE",
      "CREATION_FAILED",
      "PENDING_DELETION",
      "DELETION_FAILED",
      "UPDATE_IN_PROGRESS",
    ]).annotate({
      description: "The status of the traffic distribution group.",
    }),
  ),
  IsDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "If this is the default traffic distribution group.",
    }),
  ),
});

export type AWSTrafficDistributionGroupRequest =
  typeof AWSTrafficDistributionGroupRequestSchema.Type;

export const AWSTrafficDistributionGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSTrafficDistributionGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrafficDistributionGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("trafficdistributiongroup"),
});

/**
 * The AWSTrafficDistributionGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrafficDistributionGroupResource<
  Props = AWSTrafficDistributionGroupProps,
> extends ResourceDeclaration<
  typeof AWSTrafficDistributionGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrafficDistributionGroupArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrafficDistributionGroupArn() {
    return this.readOutput(
      "TrafficDistributionGroupArn",
      Schema.requiredKey(
        AWSTrafficDistributionGroupOutputsSchema.fields
          .TrafficDistributionGroupArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSTrafficDistributionGroupOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The IsDefault getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IsDefault() {
    return this.readOutput(
      "IsDefault",
      Schema.requiredKey(
        AWSTrafficDistributionGroupOutputsSchema.fields.IsDefault,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTrafficDistributionGroupOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTrafficDistributionGroupOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTrafficDistributionGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrafficDistributionGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrafficDistributionGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrafficDistributionGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrafficDistributionGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrafficDistributionGroupResource(fields);
}

/**
 * The AWSTrafficDistributionGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrafficDistributionGroup = Effect.fn(
  "AWSTrafficDistributionGroup",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrafficDistributionGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTrafficDistributionGroupPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrafficDistributionGroupResourceTypeSchema,
    {
      propsSchema: AWSTrafficDistributionGroupPropsSchema,
      requestSchema: AWSTrafficDistributionGroupRequestSchema,
      outputsSchema: AWSTrafficDistributionGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrafficDistributionGroupResource =
    createAWSTrafficDistributionGroupDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
