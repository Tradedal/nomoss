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
    "^arn:(aws[a-zA-Z-]*)?:acm:[a-z]{2}((-gov)|(-iso([a-z]{1})?))?-[a-z]+-\\d{1}:\\d{12}:certificate\\/[a-zA-Z0-9-_]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "One or more tags for the customer gateway.",
});

export type AWSCustomerGatewayProps = typeof AWSCustomerGatewayPropsSchema.Type;

export const AWSCustomerGatewayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "customergateway",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CertificateArn"],
        ["BgpAsn"],
        ["BgpAsnExtended"],
        ["Type"],
        ["IpAddress"],
        ["DeviceName"],
      ],
    },
    primaryIdentifier: ["/properties/CustomerGatewayId"],
  });

export const AWSCustomerGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.String.annotate({
      description:
        "The type of VPN connection that this customer gateway supports (``ipsec.1``).",
    }),
    IpAddress: Schema.Union([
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
                source: ["PublicIp"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The IP address for the customer gateway device's outside interface. The address must be static. If ``OutsideIpAddressType`` in your VPN connection options is set to ``PrivateIpv4``, you can use an RFC6598 or RFC1918 private IPv4 address. If ``OutsideIpAddressType`` is set to ``Ipv6``, you can use an IPv6 address.",
      }),
    ]),
    BgpAsnExtended: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "For customer gateway devices that support BGP, specify the device's ASN. You must specify either ``BgpAsn`` or ``BgpAsnExtended`` when creating the customer gateway. If the ASN is larger than ``2,147,483,647``, you must use ``BgpAsnExtended``.\n Valid values: ``2,147,483,648`` to ``4,294,967,295``",
      }).check(
        Schema.isFinite(),
        Schema.isGreaterThanOrEqualTo(2147483648),
        Schema.isLessThanOrEqualTo(4294967294),
        Schema.isMultipleOf(1),
      ),
    ),
    BgpAsn: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "For customer gateway devices that support BGP, specify the device's ASN. You must specify either ``BgpAsn`` or ``BgpAsnExtended`` when creating the customer gateway. If the ASN is larger than ``2,147,483,647``, you must use ``BgpAsnExtended``.\n Default: 65000\n Valid values: ``1`` to ``2,147,483,647``",
      }).check(Schema.isInt()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    CertificateArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) for the customer gateway certificate.",
      }).check(resourcePattern_1),
    ),
    DeviceName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of customer gateway device.",
      }),
    ),
  }),
  AWSCustomerGatewayResourceSchema,
);

export type AWSCustomerGatewayOutputs =
  typeof AWSCustomerGatewayOutputsSchema.Type;

export const AWSCustomerGatewayOutputsSchema = Schema.Struct({
  CustomerGatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSCustomerGatewayRequest =
  typeof AWSCustomerGatewayRequestSchema.Type;

export const AWSCustomerGatewayRequestSchema = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of VPN connection that this customer gateway supports (``ipsec.1``).",
  }),
  IpAddress: Schema.String.annotate({
    description:
      "The IP address for the customer gateway device's outside interface. The address must be static. If ``OutsideIpAddressType`` in your VPN connection options is set to ``PrivateIpv4``, you can use an RFC6598 or RFC1918 private IPv4 address. If ``OutsideIpAddressType`` is set to ``Ipv6``, you can use an IPv6 address.",
  }),
  BgpAsnExtended: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For customer gateway devices that support BGP, specify the device's ASN. You must specify either ``BgpAsn`` or ``BgpAsnExtended`` when creating the customer gateway. If the ASN is larger than ``2,147,483,647``, you must use ``BgpAsnExtended``.\n Valid values: ``2,147,483,648`` to ``4,294,967,295``",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(2147483648),
      Schema.isLessThanOrEqualTo(4294967294),
      Schema.isMultipleOf(1),
    ),
  ),
  BgpAsn: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For customer gateway devices that support BGP, specify the device's ASN. You must specify either ``BgpAsn`` or ``BgpAsnExtended`` when creating the customer gateway. If the ASN is larger than ``2,147,483,647``, you must use ``BgpAsnExtended``.\n Default: 65000\n Valid values: ``1`` to ``2,147,483,647``",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  CertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the customer gateway certificate.",
    }).check(resourcePattern_1),
  ),
  DeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of customer gateway device.",
    }),
  ),
});

/**
 * The AWSCustomerGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomerGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("customergateway"),
});

/**
 * The AWSCustomerGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomerGatewayResource<
  Props = AWSCustomerGatewayProps,
> extends ResourceDeclaration<
  typeof AWSCustomerGatewayResourceTypeSchema.Type,
  Props
> {
  /**
   * The CustomerGatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomerGatewayId() {
    return this.readOutput(
      "CustomerGatewayId",
      Schema.requiredKey(
        AWSCustomerGatewayOutputsSchema.fields.CustomerGatewayId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomerGatewayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomerGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomerGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomerGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomerGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomerGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomerGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomerGatewayResource(fields);
}

/**
 * The AWSCustomerGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomerGateway = Effect.fn("AWSCustomerGateway")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomerGatewayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCustomerGatewayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomerGatewayResourceTypeSchema,
      {
        propsSchema: AWSCustomerGatewayPropsSchema,
        requestSchema: AWSCustomerGatewayRequestSchema,
        outputsSchema: AWSCustomerGatewayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomerGatewayResource =
      createAWSCustomerGatewayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
