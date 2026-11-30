// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface EndpointConfiguration {
  readonly Types?: ReadonlyArray<string>;
  readonly IpAddressType?: string;
}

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

interface MutualTlsAuthentication {
  readonly TruststoreUri?: string;
  readonly TruststoreVersion?: string;
}

const MutualTlsAuthentication = Schema.Struct({
  TruststoreUri: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  TruststoreVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "MutualTlsAuthentication" });

interface Tag {
  readonly Key?: string;
  readonly Value?: string;
}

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

export interface AWSDomainNameProps {
  readonly DomainName?: string;
  readonly EndpointConfiguration?: EndpointConfiguration;
  readonly MutualTlsAuthentication?: MutualTlsAuthentication;
  readonly CertificateArn?: string;
  readonly RegionalCertificateArn?: string;
  readonly OwnershipVerificationCertificateArn?: string;
  readonly SecurityPolicy?: string;
  readonly EndpointAccessMode?: string;
  readonly RoutingMode?:
    | "BASE_PATH_MAPPING_ONLY"
    | "ROUTING_RULE_THEN_BASE_PATH_MAPPING"
    | "ROUTING_RULE_ONLY";
  readonly Tags?: ReadonlyArray<Tag>;
}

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
  Schema.Struct({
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
  }),
  AWSDomainNameResourceSchema,
);

export interface AWSDomainNameOutputs {
  readonly DomainNameArn?: string;
  readonly RegionalHostedZoneId?: string;
  readonly DistributionDomainName?: string;
  readonly RegionalDomainName?: string;
  readonly DistributionHostedZoneId?: string;
  readonly DomainName?: string;
}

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

export interface AWSDomainNameRequest {
  readonly DomainName?: string;
  readonly EndpointConfiguration?: EndpointConfiguration;
  readonly MutualTlsAuthentication?: MutualTlsAuthentication;
  readonly CertificateArn?: string;
  readonly RegionalCertificateArn?: string;
  readonly OwnershipVerificationCertificateArn?: string;
  readonly SecurityPolicy?: string;
  readonly EndpointAccessMode?: string;
  readonly RoutingMode?:
    | "BASE_PATH_MAPPING_ONLY"
    | "ROUTING_RULE_THEN_BASE_PATH_MAPPING"
    | "ROUTING_RULE_ONLY";
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSDomainNameRequestSchema = Schema.Struct({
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

/**
 * The AWSDomainNameRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDomainNameRelationshipIssues = [];

export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("domainname"),
});

/**
 * The AWSDomainNameResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSDomainName resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDomainName = Effect.fn("AWSDomainName")(function* (input: {
  logicalId: string;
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
