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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!aws:)(?!memorydb:)[a-zA-Z0-9 _\\.\\/=+:\\-@]{1,128}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!aws:)(?!memorydb:)[a-zA-Z0-9 _\\.\\/=+:\\-@]{1,256}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-z][a-z0-9\\-]*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for the tag. May not be null.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The tag's value. May be null.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this subnet group.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSSubnetGroupProps = typeof AWSSubnetGroupPropsSchema.Type;

export const AWSSubnetGroupResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "memorydb",
    resource: "subnetgroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SubnetGroupName"]],
    },
    primaryIdentifier: ["/properties/SubnetGroupName"],
  },
);

export const AWSSubnetGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    SubnetGroupName: Schema.String.annotate({
      description:
        "The name of the subnet group. This value must be unique as it also serves as the subnet group identifier.",
    }).check(resourcePattern_3),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "An optional description of the subnet group.",
      }),
    ),
    SubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    )
      .annotate({
        description: "A list of VPC subnet IDs for the subnet group.",
      })
      .check(Schema.isUnique()),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSubnetGroupResourceSchema,
);

export type AWSSubnetGroupOutputs = typeof AWSSubnetGroupOutputsSchema.Type;

export const AWSSubnetGroupOutputsSchema = Schema.Struct({
  ARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the subnet group.",
    }),
  ),
  SupportedNetworkTypes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "Supported network types would be a list of network types supported by subnet group and can be either [ipv4] or [ipv4, dual_stack] or [ipv6].",
      })
      .check(Schema.isUnique()),
  ),
  SubnetGroupName: Schema.String.annotate({
    description:
      "The name of the subnet group. This value must be unique as it also serves as the subnet group identifier.",
  }).check(resourcePattern_3),
});

export type AWSSubnetGroupRequest = typeof AWSSubnetGroupRequestSchema.Type;

export const AWSSubnetGroupRequestSchema = Schema.Struct({
  SubnetGroupName: Schema.String.annotate({
    description:
      "The name of the subnet group. This value must be unique as it also serves as the subnet group identifier.",
  }).check(resourcePattern_3),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional description of the subnet group.",
    }),
  ),
  SubnetIds: Schema.Array(Schema.String)
    .annotate({ description: "A list of VPC subnet IDs for the subnet group." })
    .check(Schema.isUnique()),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSubnetGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubnetGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("memorydb"),
  resource: Schema.tag("subnetgroup"),
});

/**
 * The AWSSubnetGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubnetGroupResource<
  Props = AWSSubnetGroupProps,
> extends ResourceDeclaration<
  typeof AWSSubnetGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The ARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ARN() {
    return this.readOutput(
      "ARN",
      Schema.requiredKey(AWSSubnetGroupOutputsSchema.fields.ARN),
    );
  }
  /**
   * The SupportedNetworkTypes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SupportedNetworkTypes() {
    return this.readOutput(
      "SupportedNetworkTypes",
      Schema.requiredKey(
        AWSSubnetGroupOutputsSchema.fields.SupportedNetworkTypes,
      ),
    );
  }
  /**
   * The SubnetGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SubnetGroupName() {
    return this.readOutput(
      "SubnetGroupName",
      AWSSubnetGroupOutputsSchema.fields.SubnetGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubnetGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSubnetGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSubnetGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubnetGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubnetGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubnetGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubnetGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubnetGroupResource(fields);
}

/**
 * The AWSSubnetGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubnetGroup = Effect.fn("AWSSubnetGroup")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubnetGroupProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSubnetGroupPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubnetGroupResourceTypeSchema,
    {
      propsSchema: AWSSubnetGroupPropsSchema,
      requestSchema: AWSSubnetGroupRequestSchema,
      outputsSchema: AWSSubnetGroupOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubnetGroupResource = createAWSSubnetGroupDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
