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
  new globalThis.RegExp("^(DENY|SAMEORIGIN)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(no-referrer|no-referrer-when-downgrade|origin|origin-when-cross-origin|same-origin|strict-origin|strict-origin-when-cross-origin|unsafe-url)$",
    "u",
  ),
);

const AccessControlAllowHeaders = Schema.Struct({
  Items: Schema.Array(Schema.String).annotate({
    description:
      "The list of HTTP header names. You can specify ``*`` to allow all headers.",
  }),
}).annotate({
  description:
    "A list of HTTP header names that CloudFront includes as values for the ``Access-Control-Allow-Headers`` HTTP response header.\n For more information about the ``Access-Control-Allow-Headers`` HTTP response header, see [Access-Control-Allow-Headers](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers) in the MDN Web Docs.",
  identifier: "AccessControlAllowHeaders",
});

const AccessControlAllowMethods = Schema.Struct({
  Items: Schema.Array(Schema.String).annotate({
    description:
      "The list of HTTP methods. Valid values are:\n  +   ``GET``\n  +   ``DELETE``\n  +   ``HEAD``\n  +   ``OPTIONS``\n  +   ``PATCH``\n  +   ``POST``\n  +   ``PUT``\n  +   ``ALL``\n\n ``ALL`` is a special value that includes all of the listed HTTP methods.",
  }),
}).annotate({
  description:
    "A list of HTTP methods that CloudFront includes as values for the ``Access-Control-Allow-Methods`` HTTP response header.\n For more information about the ``Access-Control-Allow-Methods`` HTTP response header, see [Access-Control-Allow-Methods](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods) in the MDN Web Docs.",
  identifier: "AccessControlAllowMethods",
});

const AccessControlAllowOrigins = Schema.Struct({
  Items: Schema.Array(Schema.String).annotate({
    description:
      "The list of origins (domain names). You can specify ``*`` to allow all origins.",
  }),
}).annotate({
  description:
    "A list of origins (domain names) that CloudFront can use as the value for the ``Access-Control-Allow-Origin`` HTTP response header.\n For more information about the ``Access-Control-Allow-Origin`` HTTP response header, see [Access-Control-Allow-Origin](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin) in the MDN Web Docs.",
  identifier: "AccessControlAllowOrigins",
});

const AccessControlExposeHeaders = Schema.Struct({
  Items: Schema.Array(Schema.String).annotate({
    description:
      "The list of HTTP headers. You can specify ``*`` to expose all headers.",
  }),
}).annotate({
  description:
    "A list of HTTP headers that CloudFront includes as values for the ``Access-Control-Expose-Headers`` HTTP response header.\n For more information about the ``Access-Control-Expose-Headers`` HTTP response header, see [Access-Control-Expose-Headers](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers) in the MDN Web Docs.",
  identifier: "AccessControlExposeHeaders",
});

const CorsConfig = Schema.Struct({
  AccessControlAllowCredentials: Schema.Boolean.annotate({
    description:
      "A Boolean that CloudFront uses as the value for the ``Access-Control-Allow-Credentials`` HTTP response header.\n For more information about the ``Access-Control-Allow-Credentials`` HTTP response header, see [Access-Control-Allow-Credentials](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials) in the MDN Web Docs.",
  }),
  AccessControlAllowHeaders: AccessControlAllowHeaders,
  AccessControlAllowMethods: AccessControlAllowMethods,
  AccessControlAllowOrigins: AccessControlAllowOrigins,
  AccessControlExposeHeaders: Schema.optionalKey(AccessControlExposeHeaders),
  AccessControlMaxAgeSec: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A number that CloudFront uses as the value for the ``Access-Control-Max-Age`` HTTP response header.\n For more information about the ``Access-Control-Max-Age`` HTTP response header, see [Access-Control-Max-Age](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Max-Age) in the MDN Web Docs.",
    }).check(Schema.isInt()),
  ),
  OriginOverride: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides HTTP response headers received from the origin with the ones specified in this response headers policy.",
  }),
}).annotate({
  description:
    "A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS). CloudFront adds these headers to HTTP responses that it sends for CORS requests that match a cache behavior associated with this response headers policy.\n For more information about CORS, see [Cross-Origin Resource Sharing (CORS)](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) in the MDN Web Docs.",
  identifier: "CorsConfig",
});

const CustomHeader = Schema.Struct({
  Header: Schema.String.annotate({
    description: "The HTTP response header name.",
  }),
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides a response header with the same name received from the origin with the header specified here.",
  }),
  Value: Schema.String.annotate({
    description: "The value for the HTTP response header.",
  }),
}).annotate({
  description:
    "An HTTP response header name and its value. CloudFront includes this header in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  identifier: "CustomHeader",
});

const CustomHeadersConfig = Schema.Struct({
  Items: Schema.Array(CustomHeader).annotate({
    description: "The list of HTTP response headers and their values.",
  }),
}).annotate({
  description:
    "A list of HTTP response header names and their values. CloudFront includes these headers in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  identifier: "CustomHeadersConfig",
});

const RemoveHeader = Schema.Struct({
  Header: Schema.String.annotate({ description: "The HTTP header name." }),
}).annotate({
  description:
    "The name of an HTTP header that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.",
  identifier: "RemoveHeader",
});

const RemoveHeadersConfig = Schema.Struct({
  Items: Schema.Array(RemoveHeader)
    .annotate({ description: "The list of HTTP header names." })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "A list of HTTP header names that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.",
  identifier: "RemoveHeadersConfig",
});

const ContentSecurityPolicy = Schema.Struct({
  ContentSecurityPolicy: Schema.String.annotate({
    description:
      "The policy directives and their values that CloudFront includes as values for the ``Content-Security-Policy`` HTTP response header.\n For more information about the ``Content-Security-Policy`` HTTP response header, see [Content-Security-Policy](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy) in the MDN Web Docs.",
  }),
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides the ``Content-Security-Policy`` HTTP response header received from the origin with the one specified in this response headers policy.",
  }),
}).annotate({
  description:
    "The policy directives and their values that CloudFront includes as values for the ``Content-Security-Policy`` HTTP response header.\n For more information about the ``Content-Security-Policy`` HTTP response header, see [Content-Security-Policy](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy) in the MDN Web Docs.",
  identifier: "ContentSecurityPolicy",
});

const ContentTypeOptions = Schema.Struct({
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides the ``X-Content-Type-Options`` HTTP response header received from the origin with the one specified in this response headers policy.",
  }),
}).annotate({
  description:
    "Determines whether CloudFront includes the ``X-Content-Type-Options`` HTTP response header with its value set to ``nosniff``.\n For more information about the ``X-Content-Type-Options`` HTTP response header, see [X-Content-Type-Options](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options) in the MDN Web Docs.",
  identifier: "ContentTypeOptions",
});

const FrameOptions = Schema.Struct({
  FrameOption: Schema.String.annotate({
    description:
      "The value of the ``X-Frame-Options`` HTTP response header. Valid values are ``DENY`` and ``SAMEORIGIN``.\n For more information about these values, see [X-Frame-Options](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options) in the MDN Web Docs.",
  }).check(resourcePattern_1),
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides the ``X-Frame-Options`` HTTP response header received from the origin with the one specified in this response headers policy.",
  }),
}).annotate({
  description:
    "Determines whether CloudFront includes the ``X-Frame-Options`` HTTP response header and the header's value.\n For more information about the ``X-Frame-Options`` HTTP response header, see [X-Frame-Options](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options) in the MDN Web Docs.",
  identifier: "FrameOptions",
});

const ReferrerPolicy = Schema.Struct({
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides the ``Referrer-Policy`` HTTP response header received from the origin with the one specified in this response headers policy.",
  }),
  ReferrerPolicy: Schema.String.annotate({
    description:
      "Determines whether CloudFront includes the ``Referrer-Policy`` HTTP response header and the header's value.\n For more information about the ``Referrer-Policy`` HTTP response header, see [Referrer-Policy](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy) in the MDN Web Docs.",
  }).check(resourcePattern_2),
}).annotate({
  description:
    "Determines whether CloudFront includes the ``Referrer-Policy`` HTTP response header and the header's value.\n For more information about the ``Referrer-Policy`` HTTP response header, see [Referrer-Policy](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy) in the MDN Web Docs.",
  identifier: "ReferrerPolicy",
});

const StrictTransportSecurity = Schema.Struct({
  AccessControlMaxAgeSec: Schema.Number.annotate({
    description:
      "A number that CloudFront uses as the value for the ``max-age`` directive in the ``Strict-Transport-Security`` HTTP response header.",
  }).check(Schema.isInt()),
  IncludeSubdomains: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean that determines whether CloudFront includes the ``includeSubDomains`` directive in the ``Strict-Transport-Security`` HTTP response header.",
    }),
  ),
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides the ``Strict-Transport-Security`` HTTP response header received from the origin with the one specified in this response headers policy.",
  }),
  Preload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean that determines whether CloudFront includes the ``preload`` directive in the ``Strict-Transport-Security`` HTTP response header.",
    }),
  ),
}).annotate({
  description:
    "Determines whether CloudFront includes the ``Strict-Transport-Security`` HTTP response header and the header's value.\n For more information about the ``Strict-Transport-Security`` HTTP response header, see [Strict-Transport-Security](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security) in the MDN Web Docs.",
  identifier: "StrictTransportSecurity",
});

const XSSProtection = Schema.Struct({
  ModeBlock: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean that determines whether CloudFront includes the ``mode=block`` directive in the ``X-XSS-Protection`` header.\n For more information about this directive, see [X-XSS-Protection](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection) in the MDN Web Docs.",
    }),
  ),
  Override: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront overrides the ``X-XSS-Protection`` HTTP response header received from the origin with the one specified in this response headers policy.",
  }),
  Protection: Schema.Boolean.annotate({
    description:
      "A Boolean that determines the value of the ``X-XSS-Protection`` HTTP response header. When this setting is ``true``, the value of the ``X-XSS-Protection`` header is ``1``. When this setting is ``false``, the value of the ``X-XSS-Protection`` header is ``0``.\n For more information about these settings, see [X-XSS-Protection](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection) in the MDN Web Docs.",
  }),
  ReportUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A reporting URI, which CloudFront uses as the value of the ``report`` directive in the ``X-XSS-Protection`` header.\n You cannot specify a ``ReportUri`` when ``ModeBlock`` is ``true``.\n For more information about using a reporting URL, see [X-XSS-Protection](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection) in the MDN Web Docs.",
    }),
  ),
}).annotate({
  description:
    "Determines whether CloudFront includes the ``X-XSS-Protection`` HTTP response header and the header's value.\n For more information about the ``X-XSS-Protection`` HTTP response header, see [X-XSS-Protection](https://docs.aws.amazon.com/https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection) in the MDN Web Docs.",
  identifier: "XSSProtection",
});

const SecurityHeadersConfig = Schema.Struct({
  ContentSecurityPolicy: Schema.optionalKey(ContentSecurityPolicy),
  ContentTypeOptions: Schema.optionalKey(ContentTypeOptions),
  FrameOptions: Schema.optionalKey(FrameOptions),
  ReferrerPolicy: Schema.optionalKey(ReferrerPolicy),
  StrictTransportSecurity: Schema.optionalKey(StrictTransportSecurity),
  XSSProtection: Schema.optionalKey(XSSProtection),
}).annotate({
  description:
    "A configuration for a set of security-related HTTP response headers. CloudFront adds these headers to HTTP responses that it sends for requests that match a cache behavior associated with this response headers policy.",
  identifier: "SecurityHeadersConfig",
});

const ServerTimingHeadersConfig = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "A Boolean that determines whether CloudFront adds the ``Server-Timing`` header to HTTP responses that it sends in response to requests that match a cache behavior that's associated with this response headers policy.",
  }),
  SamplingRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A number 0–100 (inclusive) that specifies the percentage of responses that you want CloudFront to add the ``Server-Timing`` header to. When you set the sampling rate to 100, CloudFront adds the ``Server-Timing`` header to the HTTP response for every request that matches the cache behavior that this response headers policy is attached to. When you set it to 50, CloudFront adds the header to 50% of the responses for requests that match the cache behavior. You can set the sampling rate to any number 0–100 with up to four decimal places.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
      Schema.isMultipleOf(0.0001),
    ),
  ),
}).annotate({
  description:
    "A configuration for enabling the ``Server-Timing`` header in HTTP responses sent from CloudFront.",
  identifier: "ServerTimingHeadersConfig",
});

const ResponseHeadersPolicyConfig = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the response headers policy.\n The comment cannot be longer than 128 characters.",
    }),
  ),
  CorsConfig: Schema.optionalKey(CorsConfig),
  CustomHeadersConfig: Schema.optionalKey(CustomHeadersConfig),
  Name: Schema.String.annotate({
    description:
      "A name to identify the response headers policy.\n The name must be unique for response headers policies in this AWS-account.",
  }),
  RemoveHeadersConfig: Schema.optionalKey(RemoveHeadersConfig),
  SecurityHeadersConfig: Schema.optionalKey(SecurityHeadersConfig),
  ServerTimingHeadersConfig: Schema.optionalKey(ServerTimingHeadersConfig),
}).annotate({
  description:
    "A response headers policy configuration.\n A response headers policy configuration contains metadata about the response headers policy, and configurations for sets of HTTP response headers.",
  identifier: "ResponseHeadersPolicyConfig",
});

const ResourceInputProperties = Schema.Struct({
  ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
});

export type AWSResponseHeadersPolicyProps =
  typeof AWSResponseHeadersPolicyPropsSchema.Type;

export const AWSResponseHeadersPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "responseheaderspolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSResponseHeadersPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResponseHeadersPolicyResourceSchema,
);

export type AWSResponseHeadersPolicyOutputs =
  typeof AWSResponseHeadersPolicyOutputsSchema.Type;

export const AWSResponseHeadersPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSResponseHeadersPolicyRequest =
  typeof AWSResponseHeadersPolicyRequestSchema.Type;

export const AWSResponseHeadersPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSResponseHeadersPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResponseHeadersPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("responseheaderspolicy"),
});

/**
 * The AWSResponseHeadersPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResponseHeadersPolicyResource<
  Props = AWSResponseHeadersPolicyProps,
> extends ResourceDeclaration<
  typeof AWSResponseHeadersPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResponseHeadersPolicyOutputsSchema.fields.Id),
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
        AWSResponseHeadersPolicyOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResponseHeadersPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResponseHeadersPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResponseHeadersPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResponseHeadersPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResponseHeadersPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResponseHeadersPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResponseHeadersPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResponseHeadersPolicyResource(fields);
}

/**
 * The AWSResponseHeadersPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResponseHeadersPolicy = Effect.fn("AWSResponseHeadersPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResponseHeadersPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSResponseHeadersPolicyPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResponseHeadersPolicyResourceTypeSchema,
      {
        propsSchema: AWSResponseHeadersPolicyPropsSchema,
        requestSchema: AWSResponseHeadersPolicyRequestSchema,
        outputsSchema: AWSResponseHeadersPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResponseHeadersPolicyResource =
      createAWSResponseHeadersPolicyDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
