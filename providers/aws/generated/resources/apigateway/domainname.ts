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

/**
 * The AWSDomainNameResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("domainname"),
});

/**
 * The AWSDomainNameResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainNameResource<
  Props = AWSDomainNameProps,
> extends ResourceDeclaration<
  typeof AWSDomainNameResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainNameArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainNameArn() {
    return this.readOutput(
      "DomainNameArn",
      Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainNameArn),
    );
  }
  /**
   * The RegionalHostedZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegionalHostedZoneId() {
    return this.readOutput(
      "RegionalHostedZoneId",
      Schema.requiredKey(
        AWSDomainNameOutputsSchema.fields.RegionalHostedZoneId,
      ),
    );
  }
  /**
   * The DistributionDomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DistributionDomainName() {
    return this.readOutput(
      "DistributionDomainName",
      Schema.requiredKey(
        AWSDomainNameOutputsSchema.fields.DistributionDomainName,
      ),
    );
  }
  /**
   * The RegionalDomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegionalDomainName() {
    return this.readOutput(
      "RegionalDomainName",
      Schema.requiredKey(AWSDomainNameOutputsSchema.fields.RegionalDomainName),
    );
  }
  /**
   * The DistributionHostedZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DistributionHostedZoneId() {
    return this.readOutput(
      "DistributionHostedZoneId",
      Schema.requiredKey(
        AWSDomainNameOutputsSchema.fields.DistributionHostedZoneId,
      ),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainNameOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDomainNameOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainNameDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainNameDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainNameResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainNameResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainNameResource(fields);
}

/**
 * The AWSDomainName function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainName = Effect.fn("AWSDomainName")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainNameProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainNamePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainNameResourceTypeSchema,
    {
      propsSchema: AWSDomainNamePropsSchema,
      requestSchema: AWSDomainNameRequestSchema,
      outputsSchema: AWSDomainNameOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainNameResource = createAWSDomainNameDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
