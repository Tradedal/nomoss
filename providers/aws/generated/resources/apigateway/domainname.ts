// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const EndpointConfiguration = Schema.Struct({
  Types: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``EndpointConfiguration`` property type specifies the endpoint types and IP address types of an Amazon API Gateway domain name.\n ``EndpointConfiguration`` is a property of the [AWS::ApiGateway::DomainName](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-domainname.html) resource.",
  identifier: "EndpointConfiguration",
});

const MutualTlsAuthentication = Schema.Struct({
  TruststoreUri: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  TruststoreVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "MutualTlsAuthentication" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value for the specified tag key.",
    }),
  ),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  EndpointConfiguration: Schema.optionalKey(EndpointConfiguration),
  MutualTlsAuthentication: Schema.optionalKey(MutualTlsAuthentication),
  CertificateArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RegionalCertificateArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  OwnershipVerificationCertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the RegionalCertificateArn.",
    }),
  ),
  SecurityPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  EndpointAccessMode: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RoutingMode: Schema.optionalKey(
    Schema.Literals([
      "BASE_PATH_MAPPING_ONLY",
      "ROUTING_RULE_THEN_BASE_PATH_MAPPING",
      "ROUTING_RULE_ONLY",
    ]).annotate({ description: "" }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).annotate({ description: "" })),
});

export type AWSDomainNameProps = typeof AWSDomainNamePropsSchema.Type;

export const AWSDomainNameResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "domainname",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"]],
  },
  primaryIdentifier: ["/properties/DomainName"],
});

export const AWSDomainNamePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainNameResourceSchema,
);

export type AWSDomainNameOutputs = typeof AWSDomainNameOutputsSchema.Type;

export const AWSDomainNameOutputsSchema = Schema.Struct({
  DomainNameArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RegionalHostedZoneId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DistributionDomainName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RegionalDomainName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DistributionHostedZoneId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DomainName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSDomainNameRequest = typeof AWSDomainNameRequestSchema.Type;

export const AWSDomainNameRequestSchema = ResourceInputProperties;

export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("domainname"),
});

/**
 * The AWSDomainNameResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDomainNameResource<
  Props = AWSDomainNameProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "domainname";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "apigateway",
        resource: "domainname",
      },
    });
  }
  /**
   * The DomainNameArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainNameArn(): Required<AWSDomainNameOutputs>["DomainNameArn"] {
    const value: Required<AWSDomainNameOutputs>["DomainNameArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainNameArn",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainNameArn),
      );
    return value;
  }
  /**
   * The RegionalHostedZoneId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RegionalHostedZoneId(): Required<AWSDomainNameOutputs>["RegionalHostedZoneId"] {
    const value: Required<AWSDomainNameOutputs>["RegionalHostedZoneId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RegionalHostedZoneId",
        Schema.requiredKey(
          AWSDomainNameOutputsSchema.fields.RegionalHostedZoneId,
        ),
      );
    return value;
  }
  /**
   * The DistributionDomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DistributionDomainName(): Required<AWSDomainNameOutputs>["DistributionDomainName"] {
    const value: Required<AWSDomainNameOutputs>["DistributionDomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DistributionDomainName",
        Schema.requiredKey(
          AWSDomainNameOutputsSchema.fields.DistributionDomainName,
        ),
      );
    return value;
  }
  /**
   * The RegionalDomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RegionalDomainName(): Required<AWSDomainNameOutputs>["RegionalDomainName"] {
    const value: Required<AWSDomainNameOutputs>["RegionalDomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RegionalDomainName",
        Schema.requiredKey(
          AWSDomainNameOutputsSchema.fields.RegionalDomainName,
        ),
      );
    return value;
  }
  /**
   * The DistributionHostedZoneId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DistributionHostedZoneId(): Required<AWSDomainNameOutputs>["DistributionHostedZoneId"] {
    const value: Required<AWSDomainNameOutputs>["DistributionHostedZoneId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DistributionHostedZoneId",
        Schema.requiredKey(
          AWSDomainNameOutputsSchema.fields.DistributionHostedZoneId,
        ),
      );
    return value;
  }
  /**
   * The DomainName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DomainName(): Required<AWSDomainNameOutputs>["DomainName"] {
    const value: Required<AWSDomainNameOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainName),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSDomainNameOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDomainNameOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDomainNameDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDomainNameDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameResource<Props> {
  const resource: AWSDomainNameResource<Props> =
    new AWSDomainNameResource<Props>(key, props, binding);
  return resource;
}

export const AWSDomainName = Effect.fn("AWSDomainName")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDomainNameProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDomainNamePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDomainNameResourceTypeSchema, {
    propsSchema: AWSDomainNamePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDomainNameRequestSchema,
    outputsSchema: AWSDomainNameOutputsSchema,
    props,
  });
  const resource: AWSDomainNameResource = createAWSDomainNameDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
