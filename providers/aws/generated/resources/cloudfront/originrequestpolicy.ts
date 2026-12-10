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
  new globalThis.RegExp("^(none|whitelist|all|allExcept)$", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(none|whitelist|allViewer|allViewerAndWhitelistCloudFront|allExcept)$",
    "u",
  ),
);
interface CookiesConfig {
  readonly CookieBehavior: string;
  readonly Cookies?: globalThis.ReadonlyArray<string>;
}
const CookiesConfig = Schema.Struct({
  CookieBehavior: Schema.String.annotate({
    description:
      "Determines whether cookies in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No cookies in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any cookies that are listed in a ``CachePolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the cookies in viewer requests that are listed in the ``CookieNames`` type are included in requests that CloudFront sends to the origin.\n  +  ``all`` – All cookies in viewer requests are included in requests that CloudFront sends to the origin.\n  +  ``allExcept`` – All cookies in viewer requests are included in requests that CloudFront sends to the origin, *except* for those listed in the ``CookieNames`` type, which are not included.",
  }).check(
    resourcePattern_1.annotate({
      expected: "a string matching the RegExp ^(none|whitelist|all|allExcept)$",
    }),
  ),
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
interface HeadersConfig {
  readonly HeaderBehavior: string;
  readonly Headers?: globalThis.ReadonlyArray<string>;
}
const HeadersConfig = Schema.Struct({
  HeaderBehavior: Schema.String.annotate({
    description:
      "Determines whether any HTTP headers are included in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No HTTP headers in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any headers that are listed in a ``CachePolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the HTTP headers that are listed in the ``Headers`` type are included in requests that CloudFront sends to the origin.\n  +  ``allViewer`` – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin.\n  +  ``allViewerAndWhitelistCloudFront`` – All HTTP headers in viewer requests and the additional CloudFront headers that are listed in the ``Headers`` type are included in requests that CloudFront sends to the origin. The additional headers are added by CloudFront.\n  +  ``allExcept`` – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin, *except* for those listed in the ``Headers`` type, which are not included.",
  }).check(
    resourcePattern_2.annotate({
      expected:
        "a string matching the RegExp ^(none|whitelist|allViewer|allViewerAndWhitelistCloudFront|allExcept)$",
    }),
  ),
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
interface QueryStringsConfig {
  readonly QueryStringBehavior: string;
  readonly QueryStrings?: globalThis.ReadonlyArray<string>;
}
const QueryStringsConfig = Schema.Struct({
  QueryStringBehavior: Schema.String.annotate({
    description:
      "Determines whether any URL query strings in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:\n  +  ``none`` – No query strings in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to ``none``, any query strings that are listed in a ``CachePolicy``*are* included in origin requests.\n  +  ``whitelist`` – Only the query strings in viewer requests that are listed in the ``QueryStringNames`` type are included in requests that CloudFront sends to the origin.\n  +  ``all`` – All query strings in viewer requests are included in requests that CloudFront sends to the origin.\n  +  ``allExcept`` – All query strings in viewer requests are included in requests that CloudFront sends to the origin, *except* for those listed in the ``QueryStringNames`` type, which are not included.",
  }).check(
    resourcePattern_1.annotate({
      expected: "a string matching the RegExp ^(none|whitelist|all|allExcept)$",
    }),
  ),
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
interface OriginRequestPolicyConfig {
  readonly Comment?: string;
  readonly CookiesConfig: CookiesConfig;
  readonly HeadersConfig: HeadersConfig;
  readonly Name: string;
  readonly QueryStringsConfig: QueryStringsConfig;
}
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
    "An origin request policy configuration.\n This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:\n  +  The request body and the URL path (without the domain name) from the viewer request.\n  +  The headers that CloudFront automatically includes in every origin request, including ``Host``, ``User-Agent``, and ``X-Amz-Cf-Id``.\n  +  All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.\n  \n CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use ``CachePolicy``.",
  identifier: "OriginRequestPolicyConfig",
});
interface ResourceInputProperties {
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
}
const ResourceInputProperties = Schema.Struct({
  OriginRequestPolicyConfig: OriginRequestPolicyConfig,
});
export type AWSOriginRequestPolicyProps = ResourceInputProperties;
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
export interface AWSOriginRequestPolicyOutputs {
  readonly Id?: string;
  readonly LastModifiedTime?: string;
}
export const AWSOriginRequestPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});
export type AWSOriginRequestPolicyRequest = ResourceInputProperties;
export const AWSOriginRequestPolicyRequestSchema = ResourceInputProperties;
/**
 * The AWSOriginRequestPolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSOriginRequestPolicyRelationshipIssues = [];
export const AWSOriginRequestPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudfront"),
  resource: Schema.Literal("originrequestpolicy"),
});
/**
 * The AWSOriginRequestPolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSOriginRequestPolicyResource<
  Props = AWSOriginRequestPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudfront";
  readonly resource: "originrequestpolicy";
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
        resource: "originrequestpolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSOriginRequestPolicyOutputs>["Id"] {
    const value: Required<AWSOriginRequestPolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSOriginRequestPolicyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime(): Required<AWSOriginRequestPolicyOutputs>["LastModifiedTime"] {
    const value: Required<AWSOriginRequestPolicyOutputs>["LastModifiedTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastModifiedTime",
        Schema.requiredKey(
          AWSOriginRequestPolicyOutputsSchema.fields.LastModifiedTime,
        ),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSOriginRequestPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSOriginRequestPolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSOriginRequestPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOriginRequestPolicyResource<Props> {
  const resource: AWSOriginRequestPolicyResource<Props> =
    new AWSOriginRequestPolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSOriginRequestPolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSOriginRequestPolicy = Effect.fn("AWSOriginRequestPolicy")(
  function* (input: { logicalId: string; props: AWSOriginRequestPolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSOriginRequestPolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSOriginRequestPolicyResourceTypeSchema,
      {
        propsSchema: AWSOriginRequestPolicyPropsSchema,
        requestSchema: AWSOriginRequestPolicyRequestSchema,
        outputsSchema: AWSOriginRequestPolicyOutputsSchema,
        props,
      },
    );
    const resource: AWSOriginRequestPolicyResource =
      createAWSOriginRequestPolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
