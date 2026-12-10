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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^(none|whitelist|allExcept|all)$", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(none|whitelist)$", "u"),
);
interface CookiesConfig {
  readonly CookieBehavior: string;
  readonly Cookies?: globalThis.ReadonlyArray<string>;
}
const CookiesConfig = Schema.Struct({
  CookieBehavior: Schema.String.annotate({
    description:
      "Determines whether any cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No cookies in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any cookies that are listed in an ``OriginRequestPolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the cookies in viewer requests that are listed in the ``CookieNames`` type are included in the cache key and in requests that CloudFront sends to the origin.\n  +  ``allExcept`` – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, *except* for those that are listed in the ``CookieNames`` type, which are not included.\n  +  ``all`` – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.",
  }).check(
    resourcePattern_1.annotate({
      expected: "a string matching the RegExp ^(none|whitelist|allExcept|all)$",
    }),
  ),
  Cookies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Contains a list of cookie names.",
    }),
  ),
}).annotate({
  description:
    "An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.",
  identifier: "CookiesConfig",
});
interface HeadersConfig {
  readonly HeaderBehavior: string;
  readonly Headers?: globalThis.ReadonlyArray<string>;
}
const HeadersConfig = Schema.Struct({
  HeaderBehavior: Schema.String.annotate({
    description:
      "Determines whether any HTTP headers are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No HTTP headers are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any headers that are listed in an ``OriginRequestPolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the HTTP headers that are listed in the ``Headers`` type are included in the cache key and in requests that CloudFront sends to the origin.",
  }).check(
    resourcePattern_2.annotate({
      expected: "a string matching the RegExp ^(none|whitelist)$",
    }),
  ),
  Headers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Contains a list of HTTP header names.",
    }),
  ),
}).annotate({
  description:
    "An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.",
  identifier: "HeadersConfig",
});
interface QueryStringsConfig {
  readonly QueryStringBehavior: string;
  readonly QueryStrings?: globalThis.ReadonlyArray<string>;
}
const QueryStringsConfig = Schema.Struct({
  QueryStringBehavior: Schema.String.annotate({
    description:
      "Determines whether any URL query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No query strings in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any query strings that are listed in an ``OriginRequestPolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the query strings in viewer requests that are listed in the ``QueryStringNames`` type are included in the cache key and in requests that CloudFront sends to the origin.\n  +  ``allExcept`` – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, *except* those that are listed in the ``QueryStringNames`` type, which are not included.\n  +  ``all`` – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.",
  }).check(
    resourcePattern_1.annotate({
      expected: "a string matching the RegExp ^(none|whitelist|allExcept|all)$",
    }),
  ),
  QueryStrings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Contains a list of query string names.",
    }),
  ),
}).annotate({
  description:
    "An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.",
  identifier: "QueryStringsConfig",
});
interface ParametersInCacheKeyAndForwardedToOrigin {
  readonly CookiesConfig: CookiesConfig;
  readonly EnableAcceptEncodingBrotli?: boolean;
  readonly EnableAcceptEncodingGzip: boolean;
  readonly HeadersConfig: HeadersConfig;
  readonly QueryStringsConfig: QueryStringsConfig;
}
const ParametersInCacheKeyAndForwardedToOrigin = Schema.Struct({
  CookiesConfig: CookiesConfig,
  EnableAcceptEncodingBrotli: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that can affect whether the ``Accept-Encoding`` HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.\n This field is related to the ``EnableAcceptEncodingGzip`` field. If one or both of these fields is ``true``*and* the viewer request includes the ``Accept-Encoding`` header, then CloudFront does the following:\n  +  Normalizes the value of the viewer's ``Accept-Encoding`` header\n  +  Includes the normalized header in the cache key\n  +  Includes the normalized header in the request to the origin, if a request is necessary\n  \n For more information, see [Compression support](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects) in the *Amazon CloudFront Developer Guide*.\n If you set this value to ``true``, and this cache behavior also has an origin request policy attached, do not include the ``Accept-Encoding`` header in the origin request policy. CloudFront always includes the ``Accept-Encoding`` header in origin requests when the value of this field is ``true``, so including this header in an origin request policy has no effect.\n If both of these fields are ``false``, then CloudFront treats the ``Accept-Encoding`` header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add ``Accept-Encoding`` to the headers whitelist like any other HTTP header.",
    }),
  ),
  EnableAcceptEncodingGzip: Schema.Boolean.annotate({
    description:
      "A flag that can affect whether the ``Accept-Encoding`` HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.\n This field is related to the ``EnableAcceptEncodingBrotli`` field. If one or both of these fields is ``true``*and* the viewer request includes the ``Accept-Encoding`` header, then CloudFront does the following:\n  +  Normalizes the value of the viewer's ``Accept-Encoding`` header\n  +  Includes the normalized header in the cache key\n  +  Includes the normalized header in the request to the origin, if a request is necessary\n  \n For more information, see [Compression support](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects) in the *Amazon CloudFront Developer Guide*.\n If you set this value to ``true``, and this cache behavior also has an origin request policy attached, do not include the ``Accept-Encoding`` header in the origin request policy. CloudFront always includes the ``Accept-Encoding`` header in origin requests when the value of this field is ``true``, so including this header in an origin request policy has no effect.\n If both of these fields are ``false``, then CloudFront treats the ``Accept-Encoding`` header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add ``Accept-Encoding`` to the headers whitelist like any other HTTP header.",
  }),
  HeadersConfig: HeadersConfig,
  QueryStringsConfig: QueryStringsConfig,
}).annotate({
  description:
    "This object determines the values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.\n The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but *not* include them in the cache key, use ``OriginRequestPolicy``.",
  identifier: "ParametersInCacheKeyAndForwardedToOrigin",
});
interface CachePolicyConfig {
  readonly Comment?: string;
  readonly DefaultTTL: number;
  readonly MaxTTL: number;
  readonly MinTTL: number;
  readonly Name: string;
  readonly ParametersInCacheKeyAndForwardedToOrigin: ParametersInCacheKeyAndForwardedToOrigin;
}
const CachePolicyConfig = Schema.Struct({
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the cache policy. The comment cannot be longer than 128 characters.",
    }),
  ),
  DefaultTTL: Schema.Number.annotate({
    description:
      "The default amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value as the object's time to live (TTL) only when the origin does *not* send ``Cache-Control`` or ``Expires`` headers with the object. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.\n The default value for this field is 86400 seconds (one day). If the value of ``MinTTL`` is more than 86400 seconds, then the default value for this field is the same as the value of ``MinTTL``.",
  })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isMultipleOf(1).annotate({
        expected: "a value that is a multiple of 1",
      }),
    ),
  MaxTTL: Schema.Number.annotate({
    description:
      "The maximum amount of time, in seconds, that objects stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value only when the origin sends ``Cache-Control`` or ``Expires`` headers with the object. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.\n The default value for this field is 31536000 seconds (one year). If the value of ``MinTTL`` or ``DefaultTTL`` is more than 31536000 seconds, then the default value for this field is the same as the value of ``DefaultTTL``.",
  })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isMultipleOf(1).annotate({
        expected: "a value that is a multiple of 1",
      }),
    ),
  MinTTL: Schema.Number.annotate({
    description:
      "The minimum amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
  })
    .check(Schema.isFinite().annotate({ expected: "a finite number" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    )
    .check(
      Schema.isMultipleOf(1).annotate({
        expected: "a value that is a multiple of 1",
      }),
    ),
  Name: Schema.String.annotate({
    description: "A unique name to identify the cache policy.",
  }),
  ParametersInCacheKeyAndForwardedToOrigin:
    ParametersInCacheKeyAndForwardedToOrigin,
}).annotate({
  description:
    "A cache policy configuration.\n This configuration determines the following:\n  +  The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.\n  +  The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.\n  If your minimum TTL is greater than 0, CloudFront will cache content for at least the duration specified in the cache policy's minimum TTL, even if the ``Cache-Control: no-cache``, ``no-store``, or ``private`` directives are present in the origin headers.\n   \n The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but *not* include them in the cache key, use ``OriginRequestPolicy``.",
  identifier: "CachePolicyConfig",
});
interface ResourceInputProperties {
  readonly CachePolicyConfig: CachePolicyConfig;
}
const ResourceInputProperties = Schema.Struct({
  CachePolicyConfig: CachePolicyConfig,
});
export type AWSCachePolicyProps = ResourceInputProperties;
export const AWSCachePolicyResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "cloudfront",
    resource: "cachepolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);
export const AWSCachePolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCachePolicyResourceSchema,
);
export interface AWSCachePolicyOutputs {
  readonly Id?: string;
  readonly LastModifiedTime?: string;
}
export const AWSCachePolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});
export type AWSCachePolicyRequest = ResourceInputProperties;
export const AWSCachePolicyRequestSchema = ResourceInputProperties;
/**
 * The AWSCachePolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSCachePolicyRelationshipIssues = [];
export const AWSCachePolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudfront"),
  resource: Schema.Literal("cachepolicy"),
});
/**
 * The AWSCachePolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSCachePolicyResource<
  Props = AWSCachePolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudfront";
  readonly resource: "cachepolicy";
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
        service: "cloudfront",
        resource: "cachepolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSCachePolicyOutputs>["Id"] {
    const value: Required<AWSCachePolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSCachePolicyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime(): Required<AWSCachePolicyOutputs>["LastModifiedTime"] {
    const value: Required<AWSCachePolicyOutputs>["LastModifiedTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastModifiedTime",
        Schema.requiredKey(AWSCachePolicyOutputsSchema.fields.LastModifiedTime),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSCachePolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSCachePolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSCachePolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCachePolicyResource<Props> {
  const resource: AWSCachePolicyResource<Props> =
    new AWSCachePolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSCachePolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSCachePolicy = Effect.fn("AWSCachePolicy")(function* (input: {
  logicalId: string;
  props: AWSCachePolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSCachePolicyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSCachePolicyResourceTypeSchema, {
    propsSchema: AWSCachePolicyPropsSchema,
    requestSchema: AWSCachePolicyRequestSchema,
    outputsSchema: AWSCachePolicyOutputsSchema,
    props,
  });
  const resource: AWSCachePolicyResource = createAWSCachePolicyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
