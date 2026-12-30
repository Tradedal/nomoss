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
  new globalThis.RegExp("^(none|whitelist|all|allExcept)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(none|whitelist|allViewer|allViewerAndWhitelistCloudFront|allExcept)$",
    "u",
  ),
);

const CookiesConfig = Schema.Struct({
  CookieBehavior: Schema.String.annotate({
    description:
      "Determines whether cookies in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No cookies in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any cookies that are listed in a ``CachePolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the cookies in viewer requests that are listed in the ``CookieNames`` type are included in requests that CloudFront sends to the origin.\n  +  ``all`` – All cookies in viewer requests are included in requests that CloudFront sends to the origin.\n  +  ``allExcept`` – All cookies in viewer requests are included in requests that CloudFront sends to the origin, *except* for those listed in the ``CookieNames`` type, which are not included.",
  }).check(resourcePattern_1),
  Cookies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Contains a list of cookie names.",
    }),
  ),
}).annotate({
  description:
    "An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in requests that CloudFront sends to the origin.",
  identifier: "CookiesConfig",
});

const HeadersConfig = Schema.Struct({
  HeaderBehavior: Schema.String.annotate({
    description:
      "Determines whether any HTTP headers are included in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No HTTP headers in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any headers that are listed in a ``CachePolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the HTTP headers that are listed in the ``Headers`` type are included in requests that CloudFront sends to the origin.\n  +  ``allViewer`` – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin.\n  +  ``allViewerAndWhitelistCloudFront`` – All HTTP headers in viewer requests and the additional CloudFront headers that are listed in the ``Headers`` type are included in requests that CloudFront sends to the origin. The additional headers are added by CloudFront.\n  +  ``allExcept`` – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin, *except* for those listed in the ``Headers`` type, which are not included.",
  }).check(resourcePattern_2),
  Headers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Contains a list of HTTP header names.",
    }),
  ),
}).annotate({
  description:
    "An object that determines whether any HTTP headers (and if so, which headers) are included in requests that CloudFront sends to the origin.",
  identifier: "HeadersConfig",
});

const QueryStringsConfig = Schema.Struct({
  QueryStringBehavior: Schema.String.annotate({
    description:
      "Determines whether any URL query strings in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No query strings in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any query strings that are listed in a ``CachePolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the query strings in viewer requests that are listed in the ``QueryStringNames`` type are included in requests that CloudFront sends to the origin.\n  +  ``all`` – All query strings in viewer requests are included in requests that CloudFront sends to the origin.\n  +  ``allExcept`` – All query strings in viewer requests are included in requests that CloudFront sends to the origin, *except* for those listed in the ``QueryStringNames`` type, which are not included.",
  }).check(resourcePattern_1),
  QueryStrings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Contains a list of query string names.",
    }),
  ),
}).annotate({
  description:
    "An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in requests that CloudFront sends to the origin.",
  identifier: "QueryStringsConfig",
});

const OriginRequestPolicyConfig = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the origin request policy. The comment cannot be longer than 128 characters.",
    }),
  ),
  CookiesConfig: CookiesConfig,
  HeadersConfig: HeadersConfig,
  Name: Schema.String.annotate({
    description: "A unique name to identify the origin request policy.",
  }),
  QueryStringsConfig: QueryStringsConfig,
}).annotate({
  description:
    "An origin request policy configuration.\n This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:\n  +  The request body and the URL path (without the domain name) from the viewer request.\n  +  The headers that CloudFront automatically includes in every origin request, including ``Host``, ``User-Agent``, and ``X-Amz-Cf-Id``.\n  +  All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.\n\n CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use ``CachePolicy``.",
  identifier: "OriginRequestPolicyConfig",
});

const ResourceInputProperties = Schema.Struct({
  OriginRequestPolicyConfig: OriginRequestPolicyConfig,
});

export type AWSOriginRequestPolicyProps =
  typeof AWSOriginRequestPolicyPropsSchema.Type;

export const AWSOriginRequestPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "originrequestpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSOriginRequestPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOriginRequestPolicyResourceSchema,
);

export type AWSOriginRequestPolicyOutputs =
  typeof AWSOriginRequestPolicyOutputsSchema.Type;

export const AWSOriginRequestPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSOriginRequestPolicyRequest =
  typeof AWSOriginRequestPolicyRequestSchema.Type;

export const AWSOriginRequestPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSOriginRequestPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOriginRequestPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("originrequestpolicy"),
});

/**
 * The AWSOriginRequestPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOriginRequestPolicyResource<
  Props = AWSOriginRequestPolicyProps,
> extends ResourceDeclaration<
  typeof AWSOriginRequestPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSOriginRequestPolicyOutputsSchema.fields.Id),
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
        AWSOriginRequestPolicyOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOriginRequestPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSOriginRequestPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOriginRequestPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOriginRequestPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOriginRequestPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOriginRequestPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOriginRequestPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOriginRequestPolicyResource(fields);
}

/**
 * The AWSOriginRequestPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOriginRequestPolicy = Effect.fn("AWSOriginRequestPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOriginRequestPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOriginRequestPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOriginRequestPolicyResourceTypeSchema,
      {
        propsSchema: AWSOriginRequestPolicyPropsSchema,
        requestSchema: AWSOriginRequestPolicyRequestSchema,
        outputsSchema: AWSOriginRequestPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOriginRequestPolicyResource =
      createAWSOriginRequestPolicyDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
