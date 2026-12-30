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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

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

const ResourceInputAlternatives = Schema.Literals([
  "API_MAPPING_ONLY",
  "ROUTING_RULE_THEN_API_MAPPING",
  "ROUTING_RULE_ONLY",
]).annotate({
  description:
    "The routing mode API Gateway uses to route traffic to your APIs.",
});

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

export type AWSDomainNameProps = typeof AWSDomainNamePropsSchema.Type;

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
        Schema.String.check(resourcePattern_1),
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

export type AWSDomainNameOutputs = typeof AWSDomainNameOutputsSchema.Type;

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

export type AWSDomainNameRequest = typeof AWSDomainNameRequestSchema.Type;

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
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "The collection of tags associated with a domain name.",
    }),
  ),
});

/**
 * The AWSDomainNameResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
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
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSDomainNameOutputsSchema.fields.DomainName,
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
