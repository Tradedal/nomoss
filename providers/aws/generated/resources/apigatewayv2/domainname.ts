// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));
interface MutualTlsAuthentication {
  readonly TruststoreVersion?: string;
  readonly TruststoreUri?: string;
}
const MutualTlsAuthentication = Schema.Struct({
  TruststoreVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.",
    }),
  ),
  TruststoreUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, ``s3://bucket-name/key-name``. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.",
    }),
  ),
}).annotate({
  description:
    "If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.",
  identifier: "MutualTlsAuthentication",
});
interface DomainNameConfiguration {
  readonly OwnershipVerificationCertificateArn?: string;
  readonly EndpointType?: string;
  readonly CertificateName?: string;
  readonly SecurityPolicy?: string;
  readonly CertificateArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "certificatemanager";
        readonly resource: "certificate";
      }>
    | string;
  readonly IpAddressType?: string;
}
const DomainNameConfiguration = Schema.Struct({
  OwnershipVerificationCertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon resource name (ARN) for the public certificate issued by ACMlong. This ARN is used to validate custom domain ownership. It's required only if you configure mutual TLS and use either an ACM-imported or a private CA certificate ARN as the regionalCertificateArn.",
    }),
  ),
  EndpointType: Schema.optionalKey(
    Schema.String.annotate({ description: "The endpoint type." }),
  ),
  CertificateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user-friendly name of the certificate that will be used by the edge-optimized endpoint for this domain name.",
    }),
  ),
  SecurityPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are ``TLS_1_0`` and ``TLS_1_2``.",
    }),
  ),
  CertificateArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("certificatemanager"),
            resource: Schema.Literal("certificate"),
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
          "An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.",
      }),
    ]),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address types that can invoke the domain name. Use ``ipv4`` to allow only IPv4 addresses to invoke your domain name, or use ``dualstack`` to allow both IPv4 and IPv6 addresses to invoke your domain name.",
    }),
  ),
}).annotate({
  description:
    "The ``DomainNameConfiguration`` property type specifies the configuration for an API's domain name.\n ``DomainNameConfiguration`` is a property of the [AWS::ApiGatewayV2::DomainName](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigatewayv2-domainname.html) resource.",
  identifier: "DomainNameConfiguration",
});
type ResourceInputAlternatives =
  | "API_MAPPING_ONLY"
  | "ROUTING_RULE_THEN_API_MAPPING"
  | "ROUTING_RULE_ONLY";
const ResourceInputAlternatives = Schema.Literals([
  "API_MAPPING_ONLY",
  "ROUTING_RULE_THEN_API_MAPPING",
  "ROUTING_RULE_ONLY",
]).annotate({
  description:
    "The routing mode API Gateway uses to route traffic to your APIs.",
});
interface DomainNameConfiguration_1 {
  readonly OwnershipVerificationCertificateArn?: string;
  readonly EndpointType?: string;
  readonly CertificateName?: string;
  readonly SecurityPolicy?: string;
  readonly CertificateArn?: string;
  readonly IpAddressType?: string;
}
const DomainNameConfiguration_1 = Schema.Struct({
  OwnershipVerificationCertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon resource name (ARN) for the public certificate issued by ACMlong. This ARN is used to validate custom domain ownership. It's required only if you configure mutual TLS and use either an ACM-imported or a private CA certificate ARN as the regionalCertificateArn.",
    }),
  ),
  EndpointType: Schema.optionalKey(
    Schema.String.annotate({ description: "The endpoint type." }),
  ),
  CertificateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user-friendly name of the certificate that will be used by the edge-optimized endpoint for this domain name.",
    }),
  ),
  SecurityPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Transport Layer Security (TLS) version of the security policy for this domain name. The valid values are ``TLS_1_0`` and ``TLS_1_2``.",
    }),
  ),
  CertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An AWS-managed certificate that will be used by the edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.",
    }),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The IP address types that can invoke the domain name. Use ``ipv4`` to allow only IPv4 addresses to invoke your domain name, or use ``dualstack`` to allow both IPv4 and IPv6 addresses to invoke your domain name.",
    }),
  ),
}).annotate({
  description:
    "The ``DomainNameConfiguration`` property type specifies the configuration for an API's domain name.\n ``DomainNameConfiguration`` is a property of the [AWS::ApiGatewayV2::DomainName](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigatewayv2-domainname.html) resource.",
  identifier: "DomainNameConfiguration_1",
});
export interface AWSDomainNameProps {
  readonly MutualTlsAuthentication?: MutualTlsAuthentication;
  readonly DomainName: string;
  readonly DomainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration>;
  readonly RoutingMode?: ResourceInputAlternatives;
  readonly Tags?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
}
export const AWSDomainNameResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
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
    MutualTlsAuthentication: Schema.optionalKey(MutualTlsAuthentication),
    DomainName: Schema.String.annotate({
      description:
        "The custom domain name for your API in Amazon API Gateway. Uppercase letters and the underscore (``_``) character are not supported.",
    }),
    DomainNameConfigurations: Schema.optionalKey(
      Schema.Array(DomainNameConfiguration).annotate({
        description: "The domain name configurations.",
      }),
    ),
    RoutingMode: Schema.optionalKey(ResourceInputAlternatives),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp .*",
          }),
        ),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description: "The collection of tags associated with a domain name.",
      }),
    ),
  }),
  AWSDomainNameResourceSchema,
);
export interface AWSDomainNameOutputs {
  readonly RegionalDomainName?: string;
  readonly RegionalHostedZoneId?: string;
  readonly DomainNameArn?: string;
  readonly DomainName: string;
}
export const AWSDomainNameOutputsSchema = Schema.Struct({
  RegionalDomainName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RegionalHostedZoneId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DomainNameArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DomainName: Schema.String.annotate({
    description:
      "The custom domain name for your API in Amazon API Gateway. Uppercase letters and the underscore (``_``) character are not supported.",
  }),
});
export interface AWSDomainNameRequest {
  readonly MutualTlsAuthentication?: MutualTlsAuthentication;
  readonly DomainName: string;
  readonly DomainNameConfigurations?: globalThis.ReadonlyArray<DomainNameConfiguration_1>;
  readonly RoutingMode?: ResourceInputAlternatives;
  readonly Tags?: {
    readonly [x: string]: string;
  };
}
export const AWSDomainNameRequestSchema = Schema.Struct({
  MutualTlsAuthentication: Schema.optionalKey(MutualTlsAuthentication),
  DomainName: Schema.String.annotate({
    description:
      "The custom domain name for your API in Amazon API Gateway. Uppercase letters and the underscore (``_``) character are not supported.",
  }),
  DomainNameConfigurations: Schema.optionalKey(
    Schema.Array(DomainNameConfiguration_1).annotate({
      description: "The domain name configurations.",
    }),
  ),
  RoutingMode: Schema.optionalKey(ResourceInputAlternatives),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
      Schema.String,
    ).annotate({
      description: "The collection of tags associated with a domain name.",
    }),
  ),
});
/**
 * The AWSDomainNameRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDomainNameRelationshipIssues = [];
export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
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
  readonly service: "apigatewayv2";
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
        service: "apigatewayv2",
        resource: "domainname",
      },
    });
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
  get DomainName(): Required<AWSDomainNameOutputs>["DomainName"] {
    const value: Required<AWSDomainNameOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSDomainNameOutputsSchema.fields.DomainName,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
