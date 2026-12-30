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

const CacheBehaviorPerPath = Schema.Struct({
  Behavior: Schema.optionalKey(
    Schema.String.annotate({
      description: "The cache behavior for the specified path.",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path to a directory or file to cached, or not cache. Use an asterisk symbol to specify wildcard directories (path/to/assets/*), and file types (*.html, *jpg, *js). Directories and file paths are case-sensitive.",
    }),
  ),
}).annotate({
  description:
    "Describes the per-path cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.",
  identifier: "CacheBehaviorPerPath",
});

const CookieObject = Schema.Struct({
  CookiesAllowList: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The specific cookies to forward to your distribution's origin.",
      })
      .check(Schema.isUnique()),
  ),
  Option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies which cookies to forward to the distribution's origin for a cache behavior: all, none, or allow-list to forward only the cookies specified in the cookiesAllowList parameter.",
    }),
  ),
}).annotate({
  description:
    "Describes whether an Amazon Lightsail content delivery network (CDN) distribution forwards cookies to the origin and, if so, which ones.",
  identifier: "CookieObject",
});

const HeaderObject = Schema.Struct({
  HeadersAllowList: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The specific headers to forward to your distribution's origin.",
      })
      .check(Schema.isUnique()),
  ),
  Option: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The headers that you want your distribution to forward to your origin and base caching on.",
    }),
  ),
}).annotate({
  description:
    "Describes the request headers that a Lightsail distribution bases caching on.",
  identifier: "HeaderObject",
});

const QueryStringObject = Schema.Struct({
  QueryStringsAllowList: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The specific query strings that the distribution forwards to the origin.",
      })
      .check(Schema.isUnique()),
  ),
  Option: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the distribution forwards and caches based on query strings.",
    }),
  ),
}).annotate({
  description:
    "Describes the query string parameters that an Amazon Lightsail content delivery network (CDN) distribution to bases caching on.",
  identifier: "QueryStringObject",
});

const CacheSettings = Schema.Struct({
  AllowedHTTPMethods: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HTTP methods that are processed and forwarded to the distribution's origin.",
    }),
  ),
  CachedHTTPMethods: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HTTP method responses that are cached by your distribution.",
    }),
  ),
  DefaultTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the content has been updated.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  MaximumTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  MinimumTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of time that objects stay in the distribution's cache before the distribution forwards another request to the origin to determine whether the object has been updated.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
  ForwardedCookies: Schema.optionalKey(CookieObject),
  ForwardedHeaders: Schema.optionalKey(HeaderObject),
  ForwardedQueryStrings: Schema.optionalKey(QueryStringObject),
}).annotate({
  description:
    "Describes the cache settings of an Amazon Lightsail content delivery network (CDN) distribution.",
  identifier: "CacheSettings",
});

const CacheBehavior = Schema.Struct({
  Behavior: Schema.optionalKey(
    Schema.String.annotate({
      description: "The cache behavior of the distribution.",
    }),
  ),
}).annotate({
  description:
    "Describes the default cache behavior of an Amazon Lightsail content delivery network (CDN) distribution.",
  identifier: "CacheBehavior",
});

const InputOrigin = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the origin resource." }),
  ),
  ProtocolPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The protocol that your Amazon Lightsail distribution uses when establishing a connection with your origin to pull content.",
    }),
  ),
  RegionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS Region name of the origin resource.",
    }),
  ),
}).annotate({
  description:
    "Describes the origin resource of an Amazon Lightsail content delivery network (CDN) distribution.",
  identifier: "InputOrigin",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DistributionName: Schema.String.annotate({
    description: "The name for the distribution.",
  }).check(resourcePattern_1),
  BundleId: Schema.String.annotate({
    description: "The bundle ID to use for the distribution.",
  }),
  IpAddressType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IP address type for the distribution.",
    }),
  ),
  CacheBehaviors: Schema.optionalKey(
    Schema.Array(CacheBehaviorPerPath)
      .annotate({
        description:
          "An array of objects that describe the per-path cache behavior for the distribution.",
      })
      .check(Schema.isUnique()),
  ),
  CacheBehaviorSettings: Schema.optionalKey(CacheSettings),
  DefaultCacheBehavior: CacheBehavior,
  Origin: InputOrigin,
  IsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the distribution is enabled.",
    }),
  ),
  CertificateName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The certificate attached to the Distribution.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSDistributionProps = typeof AWSDistributionPropsSchema.Type;

export const AWSDistributionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lightsail",
    resource: "distribution",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DistributionName"], ["IpAddressType"]],
    },
    primaryIdentifier: ["/properties/DistributionName"],
  });

export const AWSDistributionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDistributionResourceSchema,
);

export type AWSDistributionOutputs = typeof AWSDistributionOutputsSchema.Type;

export const AWSDistributionOutputsSchema = Schema.Struct({
  DistributionArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the distribution." }),
  ),
  AbleToUpdateBundle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the bundle that is currently applied to your distribution, specified using the distributionName parameter, can be changed to another bundle.",
    }),
  ),
  DistributionName: Schema.String.annotate({
    description: "The name for the distribution.",
  }).check(resourcePattern_1),
});

export type AWSDistributionRequest = typeof AWSDistributionRequestSchema.Type;

export const AWSDistributionRequestSchema = ResourceInputProperties;

/**
 * The AWSDistributionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDistributionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("distribution"),
});

/**
 * The AWSDistributionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDistributionResource<
  Props = AWSDistributionProps,
> extends ResourceDeclaration<
  typeof AWSDistributionResourceTypeSchema.Type,
  Props
> {
  /**
   * The DistributionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DistributionArn() {
    return this.readOutput(
      "DistributionArn",
      Schema.requiredKey(AWSDistributionOutputsSchema.fields.DistributionArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDistributionOutputsSchema.fields.Status),
    );
  }
  /**
   * The AbleToUpdateBundle getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AbleToUpdateBundle() {
    return this.readOutput(
      "AbleToUpdateBundle",
      Schema.requiredKey(
        AWSDistributionOutputsSchema.fields.AbleToUpdateBundle,
      ),
    );
  }
  /**
   * The DistributionName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DistributionName() {
    return this.readOutput(
      "DistributionName",
      AWSDistributionOutputsSchema.fields.DistributionName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDistributionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDistributionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDistributionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDistributionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDistributionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDistributionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDistributionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDistributionResource(fields);
}

/**
 * The AWSDistribution function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDistribution = Effect.fn("AWSDistribution")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDistributionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDistributionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDistributionResourceTypeSchema,
    {
      propsSchema: AWSDistributionPropsSchema,
      requestSchema: AWSDistributionRequestSchema,
      outputsSchema: AWSDistributionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDistributionResource = createAWSDistributionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
