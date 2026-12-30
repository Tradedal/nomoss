// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ResourceInputAlternatives = Schema.Union([
  Schema.String.annotate({ description: "" }),
  Schema.String.annotate({ description: "" }),
]);

export type AWSEIPAssociationProps = typeof AWSEIPAssociationPropsSchema.Type;

export const AWSEIPAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "eipassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["AllocationId"],
        ["NetworkInterfaceId"],
        ["InstanceId"],
        ["PrivateIpAddress"],
        ["EIP"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSEIPAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PrivateIpAddress: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The primary or secondary private IP address to associate with the Elastic IP address. If no private IP address is specified, the Elastic IP address is associated with the primary private IP address.",
      }),
    ),
    InstanceId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("instance"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["InstanceId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the instance. The instance must have exactly one attached network interface. You can specify either the instance ID or the network interface ID, but not both.",
        }),
      ]),
    ),
    AllocationId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The allocation ID. This is required.",
      }),
    ),
    NetworkInterfaceId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("networkinterface"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The ID of the network interface. If the instance has more than one network interface, you must specify a network interface ID.\n You can specify either the instance ID or the network interface ID, but not both.",
        }),
      ]),
    ),
    EIP: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSEIPAssociationResourceSchema,
);

export type AWSEIPAssociationOutputs =
  typeof AWSEIPAssociationOutputsSchema.Type;

export const AWSEIPAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSEIPAssociationRequest =
  typeof AWSEIPAssociationRequestSchema.Type;

export const AWSEIPAssociationRequestSchema = Schema.Struct({
  PrivateIpAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The primary or secondary private IP address to associate with the Elastic IP address. If no private IP address is specified, the Elastic IP address is associated with the primary private IP address.",
    }),
  ),
  InstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the instance. The instance must have exactly one attached network interface. You can specify either the instance ID or the network interface ID, but not both.",
    }),
  ),
  AllocationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The allocation ID. This is required.",
    }),
  ),
  NetworkInterfaceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the network interface. If the instance has more than one network interface, you must specify a network interface ID.\n You can specify either the instance ID or the network interface ID, but not both.",
    }),
  ),
  EIP: Schema.optionalKey(ResourceInputAlternatives),
});

/**
 * The AWSEIPAssociationRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSEIPAssociationRelationshipIssues = [
  {
    propertyPath: ["EIP"],
    sourceType: "AWS::EC2::EIP",
    sourceProperties: [["PublicIp"], ["AllocationId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSEIPAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEIPAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("eipassociation"),
});

/**
 * The AWSEIPAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEIPAssociationResource<
  Props = AWSEIPAssociationProps,
> extends ResourceDeclaration<
  typeof AWSEIPAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEIPAssociationOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEIPAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEIPAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEIPAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEIPAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEIPAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEIPAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEIPAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEIPAssociationResource(fields);
}

/**
 * The AWSEIPAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEIPAssociation = Effect.fn("AWSEIPAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEIPAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEIPAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEIPAssociationResourceTypeSchema,
      {
        propsSchema: AWSEIPAssociationPropsSchema,
        requestSchema: AWSEIPAssociationRequestSchema,
        outputsSchema: AWSEIPAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEIPAssociationResource =
      createAWSEIPAssociationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
