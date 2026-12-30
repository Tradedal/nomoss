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
  new globalThis.RegExp("\\w[\\w\\-]*\\w", "u"),
);

const ResourceInputProperties = Schema.Struct({
  LoadBalancerName: Schema.String.annotate({
    description: "The name of your load balancer.",
  }).check(resourcePattern_1),
  CertificateName: Schema.String.annotate({
    description: "The SSL/TLS certificate name.",
  }),
  CertificateDomainName: Schema.String.annotate({
    description:
      "The domain name (e.g., example.com ) for your SSL/TLS certificate.",
  }),
  CertificateAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "An array of strings listing alternative domains and subdomains for your SSL/TLS certificate.",
      })
      .check(Schema.isUnique()),
  ),
  IsAttached: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When true, the SSL/TLS certificate is attached to the Lightsail load balancer.",
    }),
  ),
  HttpsRedirectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean value that indicates whether HTTPS redirection is enabled for the load balancer.",
    }),
  ),
});

export type AWSLoadBalancerTlsCertificateProps =
  typeof AWSLoadBalancerTlsCertificatePropsSchema.Type;

export const AWSLoadBalancerTlsCertificateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lightsail",
    resource: "loadbalancertlscertificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["LoadBalancerName"],
        ["CertificateName"],
        ["CertificateDomainName"],
        ["CertificateAlternativeNames"],
      ],
    },
    primaryIdentifier: [
      "/properties/CertificateName",
      "/properties/LoadBalancerName",
    ],
  });

export const AWSLoadBalancerTlsCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLoadBalancerTlsCertificateResourceSchema,
);

export type AWSLoadBalancerTlsCertificateOutputs =
  typeof AWSLoadBalancerTlsCertificateOutputsSchema.Type;

export const AWSLoadBalancerTlsCertificateOutputsSchema = Schema.Struct({
  LoadBalancerTlsCertificateArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The validation status of the SSL/TLS certificate.",
    }),
  ),
  CertificateName: Schema.String.annotate({
    description: "The SSL/TLS certificate name.",
  }),
  LoadBalancerName: Schema.String.annotate({
    description: "The name of your load balancer.",
  }).check(resourcePattern_1),
});

export type AWSLoadBalancerTlsCertificateRequest =
  typeof AWSLoadBalancerTlsCertificateRequestSchema.Type;

export const AWSLoadBalancerTlsCertificateRequestSchema =
  ResourceInputProperties;

/**
 * The AWSLoadBalancerTlsCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLoadBalancerTlsCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("loadbalancertlscertificate"),
});

/**
 * The AWSLoadBalancerTlsCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLoadBalancerTlsCertificateResource<
  Props = AWSLoadBalancerTlsCertificateProps,
> extends ResourceDeclaration<
  typeof AWSLoadBalancerTlsCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The LoadBalancerTlsCertificateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerTlsCertificateArn() {
    return this.readOutput(
      "LoadBalancerTlsCertificateArn",
      Schema.requiredKey(
        AWSLoadBalancerTlsCertificateOutputsSchema.fields
          .LoadBalancerTlsCertificateArn,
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
        AWSLoadBalancerTlsCertificateOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The CertificateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateName() {
    return this.readOutput(
      "CertificateName",
      AWSLoadBalancerTlsCertificateOutputsSchema.fields.CertificateName,
    );
  }
  /**
   * The LoadBalancerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LoadBalancerName() {
    return this.readOutput(
      "LoadBalancerName",
      AWSLoadBalancerTlsCertificateOutputsSchema.fields.LoadBalancerName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSLoadBalancerTlsCertificateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSLoadBalancerTlsCertificateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSLoadBalancerTlsCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLoadBalancerTlsCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSLoadBalancerTlsCertificateResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLoadBalancerTlsCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLoadBalancerTlsCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLoadBalancerTlsCertificateResource(fields);
}

/**
 * The AWSLoadBalancerTlsCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLoadBalancerTlsCertificate = Effect.fn(
  "AWSLoadBalancerTlsCertificate",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLoadBalancerTlsCertificateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSLoadBalancerTlsCertificatePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLoadBalancerTlsCertificateResourceTypeSchema,
    {
      propsSchema: AWSLoadBalancerTlsCertificatePropsSchema,
      requestSchema: AWSLoadBalancerTlsCertificateRequestSchema,
      outputsSchema: AWSLoadBalancerTlsCertificateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLoadBalancerTlsCertificateResource =
    createAWSLoadBalancerTlsCertificateDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
