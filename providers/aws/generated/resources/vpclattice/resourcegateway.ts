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
    "^(?!rgw-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((rgw-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "IPV4",
  "IPV6",
  "DUALSTACK",
]);

const ResourceInputAlternatives_1 = Schema.Literals(["IN_VPC", "PUBLIC"]);

const ResourceInputAlternatives_2 = Schema.Union([
  Schema.String,
  Schema.String,
  Schema.String,
]);

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(50),
  Schema.isUnique(),
);

export type AWSResourceGatewayProps = typeof AWSResourceGatewayPropsSchema.Type;

export const AWSResourceGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "resourcegateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["VpcIdentifier"],
        ["SubnetIds"],
        ["IpAddressType"],
        ["Name"],
        ["ResourceConfigDnsResolution"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResourceGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IpAddressType: Schema.optionalKey(ResourceInputAlternatives),
    VpcIdentifier: Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(50),
    ),
    Ipv4AddressesPerEni: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of IPv4 addresses to allocate per ENI for the resource gateway",
      }).check(Schema.isInt()),
    ),
    ResourceConfigDnsResolution: Schema.optionalKey(
      ResourceInputAlternatives_1,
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
        description:
          "The ID of one or more subnets in which to create an endpoint network interface.",
      })
      .check(Schema.isUnique()),
    SecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("vpc"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["DefaultSecurityGroup"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          ResourceInputAlternatives_2,
        ]),
      )
        .annotate({
          description:
            "The ID of one or more security groups to associate with the endpoint network interface.",
        })
        .check(Schema.isUnique()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    Name: Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(40),
      resourcePattern_1,
    ),
  }),
  AWSResourceGatewayResourceSchema,
);

export type AWSResourceGatewayOutputs =
  typeof AWSResourceGatewayOutputsSchema.Type;

export const AWSResourceGatewayOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(17),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

export type AWSResourceGatewayRequest =
  typeof AWSResourceGatewayRequestSchema.Type;

export const AWSResourceGatewayRequestSchema = Schema.Struct({
  IpAddressType: Schema.optionalKey(ResourceInputAlternatives),
  VpcIdentifier: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(50),
  ),
  Ipv4AddressesPerEni: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of IPv4 addresses to allocate per ENI for the resource gateway",
    }).check(Schema.isInt()),
  ),
  ResourceConfigDnsResolution: Schema.optionalKey(ResourceInputAlternatives_1),
  SubnetIds: Schema.Array(Schema.String)
    .annotate({
      description:
        "The ID of one or more subnets in which to create an endpoint network interface.",
    })
    .check(Schema.isUnique()),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(ResourceInputAlternatives_2)
      .annotate({
        description:
          "The ID of one or more security groups to associate with the endpoint network interface.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  Name: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(40),
    resourcePattern_1,
  ),
});

/**
 * The AWSResourceGatewayRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSResourceGatewayRelationshipIssues = [
  {
    propertyPath: ["SecurityGroupIds", "*"],
    sourceType: "AWS::EC2::SecurityGroup",
    sourceProperties: [["GroupId"], ["Id"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSResourceGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("resourcegateway"),
});

/**
 * The AWSResourceGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceGatewayResource<
  Props = AWSResourceGatewayProps,
> extends ResourceDeclaration<
  typeof AWSResourceGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourceGatewayOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceGatewayOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceGatewayResource(fields);
}

/**
 * The AWSResourceGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceGateway = Effect.fn("AWSResourceGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSResourceGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceGatewayResourceTypeSchema,
      {
        propsSchema: AWSResourceGatewayPropsSchema,
        requestSchema: AWSResourceGatewayRequestSchema,
        outputsSchema: AWSResourceGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceGatewayResource =
      createAWSResourceGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
