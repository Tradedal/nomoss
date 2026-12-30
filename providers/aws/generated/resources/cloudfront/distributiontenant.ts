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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }),
  Value: Schema.String.annotate({
    description:
      "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "A complex type that contains zero or more ``Tag`` elements.",
});

const WebAclCustomization = Schema.Struct({
  Action: Schema.optionalKey(
    Schema.Literals(["override", "disable"]).annotate({
      description:
        "The action for the WAF web ACL customization. You can specify ``override`` to specify a separate WAF web ACL for the distribution tenant. If you specify ``disable``, the distribution tenant won't have WAF web ACL protections and won't inherit from the multi-tenant distribution.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the WAF web ACL.",
    }),
  ),
}).annotate({
  description:
    "The WAF web ACL customization specified for the distribution tenant.",
  identifier: "WebAclCustomization",
});

const Certificate = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the ACM certificate.",
    }),
  ),
}).annotate({
  description:
    "The ACMlong (ACM) certificate associated with your distribution.",
  identifier: "Certificate",
});

const GeoRestrictionCustomization = Schema.Struct({
  RestrictionType: Schema.optionalKey(
    Schema.Literals(["blacklist", "whitelist", "none"]).annotate({
      description:
        "The method that you want to use to restrict distribution of your content by country:\n  +  ``none``: No geographic restriction is enabled, meaning access to content is not restricted by client geo location.\n  +  ``blacklist``: The ``Location`` elements specify the countries in which you don't want CloudFront to distribute your content.\n  +  ``whitelist``: The ``Location`` elements specify the countries in which you want CloudFront to distribute your content.",
    }),
  ),
  Locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The locations for geographic restrictions.",
    }),
  ),
}).annotate({
  description:
    "The customizations that you specified for the distribution tenant for geographic restrictions.",
  identifier: "GeoRestrictionCustomization",
});

const Customizations = Schema.Struct({
  WebAcl: Schema.optionalKey(WebAclCustomization),
  Certificate: Schema.optionalKey(Certificate),
  GeoRestrictions: Schema.optionalKey(GeoRestrictionCustomization),
}).annotate({
  description:
    "Customizations for the distribution tenant. For each distribution tenant, you can specify the geographic restrictions, and the Amazon Resource Names (ARNs) for the ACM certificate and WAF web ACL. These are specific values that you can override or disable from the multi-tenant distribution that was used to create the distribution tenant.",
  identifier: "Customizations",
});

const Parameter = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The parameter name." }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The parameter value." }),
  ),
}).annotate({
  description:
    "A list of parameter values to add to the resource. A parameter is specified as a key-value pair. A valid parameter value must exist for any parameter that is marked as required in the multi-tenant distribution.",
  identifier: "Parameter",
});

const ResourceInputItems_1 = Schema.Array(Parameter).annotate({
  description:
    "A list of parameter values to add to the resource. A parameter is specified as a key-value pair. A valid parameter value must exist for any parameter that is marked as required in the multi-tenant distribution.",
});

const ResourceInputItems_2 = Schema.Array(Schema.String).annotate({
  description: "The domains associated with the distribution tenant.",
});

const ManagedCertificateRequest = Schema.Struct({
  ValidationTokenHost: Schema.optionalKey(
    Schema.Literals(["cloudfront", "self-hosted"]).annotate({
      description:
        "Specify how the HTTP validation token will be served when requesting the CloudFront managed ACM certificate.\n  +  For ``cloudfront``, CloudFront will automatically serve the validation token. Choose this mode if you can point the domain's DNS to CloudFront immediately.\n  +  For ``self-hosted``, you serve the validation token from your existing infrastructure. Choose this mode when you need to maintain current traffic flow while your certificate is being issued. You can place the validation token at the well-known path on your existing web server, wait for ACM to validate and issue the certificate, and then update your DNS to point to CloudFront.",
    }),
  ),
  PrimaryDomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The primary domain name associated with the CloudFront managed ACM certificate.",
    }),
  ),
  CertificateTransparencyLoggingPreference: Schema.optionalKey(
    Schema.Literals(["enabled", "disabled"]).annotate({
      description:
        "You can opt out of certificate transparency logging by specifying the ``disabled`` option. Opt in by specifying ``enabled``. For more information, see [Certificate Transparency Logging](https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency) in the *User Guide*.",
    }),
  ),
}).annotate({
  description:
    "An object that represents the request for the Amazon CloudFront managed ACM certificate.",
  identifier: "ManagedCertificateRequest",
});

const DomainResult = Schema.Struct({
  Domain: Schema.optionalKey(
    Schema.String.annotate({ description: "The specified domain." }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["active", "inactive"]).annotate({
      description: "Whether the domain is active or inactive.",
    }),
  ),
}).annotate({
  description: "The details about the domain result.",
  identifier: "DomainResult",
});

export type AWSDistributionTenantProps =
  typeof AWSDistributionTenantPropsSchema.Type;

export const AWSDistributionTenantResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "distributiontenant",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDistributionTenantPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DistributionId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("distribution"),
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
        description: "The ID of the multi-tenant distribution.",
      }),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the distribution tenant.",
    }),
    Tags: Schema.optionalKey(ResourceInputItems),
    Customizations: Schema.optionalKey(Customizations),
    Parameters: Schema.optionalKey(ResourceInputItems_1),
    ConnectionGroupId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudfront"),
              resource: Schema.Literal("connectiongroup"),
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
            "The ID of the connection group for the distribution tenant. If you don't specify a connection group, CloudFront uses the default connection group.",
        }),
      ]),
    ),
    Enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the distribution tenant is in an enabled state. If disabled, the distribution tenant won't serve traffic.",
      }),
    ),
    Domains: ResourceInputItems_2,
    ManagedCertificateRequest: Schema.optionalKey(ManagedCertificateRequest),
  }),
  AWSDistributionTenantResourceSchema,
);

export type AWSDistributionTenantOutputs =
  typeof AWSDistributionTenantOutputsSchema.Type;

export const AWSDistributionTenantOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DomainResults: Schema.optionalKey(
    Schema.Array(DomainResult).annotate({ description: "" }),
  ),
  ETag: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Status: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "", format: "date-time" }),
  ),
});

export type AWSDistributionTenantRequest =
  typeof AWSDistributionTenantRequestSchema.Type;

export const AWSDistributionTenantRequestSchema = Schema.Struct({
  DistributionId: Schema.String.annotate({
    description: "The ID of the multi-tenant distribution.",
  }),
  Name: Schema.String.annotate({
    description: "The name of the distribution tenant.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
  Customizations: Schema.optionalKey(Customizations),
  Parameters: Schema.optionalKey(ResourceInputItems_1),
  ConnectionGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the connection group for the distribution tenant. If you don't specify a connection group, CloudFront uses the default connection group.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the distribution tenant is in an enabled state. If disabled, the distribution tenant won't serve traffic.",
    }),
  ),
  Domains: ResourceInputItems_2,
  ManagedCertificateRequest: Schema.optionalKey(ManagedCertificateRequest),
});

/**
 * The AWSDistributionTenantResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDistributionTenantResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("distributiontenant"),
});

/**
 * The AWSDistributionTenantResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDistributionTenantResource<
  Props = AWSDistributionTenantProps,
> extends ResourceDeclaration<
  typeof AWSDistributionTenantResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSDistributionTenantOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDistributionTenantOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DomainResults getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainResults() {
    return this.readOutput(
      "DomainResults",
      Schema.requiredKey(
        AWSDistributionTenantOutputsSchema.fields.DomainResults,
      ),
    );
  }
  /**
   * The ETag getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ETag() {
    return this.readOutput(
      "ETag",
      Schema.requiredKey(AWSDistributionTenantOutputsSchema.fields.ETag),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDistributionTenantOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSDistributionTenantOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSDistributionTenantOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDistributionTenantOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDistributionTenantOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDistributionTenantDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDistributionTenantDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDistributionTenantResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDistributionTenantResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDistributionTenantResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDistributionTenantResource(fields);
}

/**
 * The AWSDistributionTenant function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDistributionTenant = Effect.fn("AWSDistributionTenant")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDistributionTenantProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDistributionTenantPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDistributionTenantResourceTypeSchema,
      {
        propsSchema: AWSDistributionTenantPropsSchema,
        requestSchema: AWSDistributionTenantRequestSchema,
        outputsSchema: AWSDistributionTenantOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDistributionTenantResource =
      createAWSDistributionTenantDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
