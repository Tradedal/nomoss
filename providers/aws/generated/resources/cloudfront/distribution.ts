// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Cookies {
  readonly Forward: string;
  readonly WhitelistedNames?: ReadonlyArray<string>;
}

const Cookies = Schema.Struct({
  Forward: Schema.String.annotate({
    description:
      "This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the ``WhitelistedNames`` complex type.\n Amazon S3 doesn't process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the ``Forward`` element.",
  }),
  WhitelistedNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n Required if you specify ``whitelist`` for the value of ``Forward``. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.\n If you specify ``all`` or ``none`` for the value of ``Forward``, omit ``WhitelistedNames``. If you change the value of ``Forward`` from ``whitelist`` to ``all`` or ``none`` and you don't delete the ``WhitelistedNames`` element and its child elements, CloudFront deletes them automatically.\n For the current limit on the number of cookie names that you can whitelist for each cache behavior, see [CloudFront Limits](https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront) in the *General Reference*.",
    }),
  ),
}).annotate({
  description:
    "This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include cookies in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see [How CloudFront Forwards, Caches, and Logs Cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "Cookies",
});

interface FunctionAssociation {
  readonly EventType?: string;
  readonly FunctionARN?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "function";
      }>
    | string;
}

const FunctionAssociation = Schema.Struct({
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The event type of the function, either ``viewer-request`` or ``viewer-response``. You cannot use origin-facing event types (``origin-request`` and ``origin-response``) with a CloudFront function.",
    }),
  ),
  FunctionARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionARN"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the function.",
      }),
    ]),
  ),
}).annotate({
  description:
    "A CloudFront function that is associated with a cache behavior in a CloudFront distribution.",
  identifier: "FunctionAssociation",
});

interface GrpcConfig {
  readonly Enabled: boolean;
}

const GrpcConfig = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "Enables your CloudFront distribution to receive gRPC requests and to proxy them directly to your origins.",
  }),
}).annotate({
  description:
    "Amazon CloudFront supports gRPC, an open-source remote procedure call (RPC) framework built on HTTP/2. gRPC offers bi-directional streaming and binary protocol that buffers payloads, making it suitable for applications that require low latency communications.\n To enable your distribution to handle gRPC requests, you must include HTTP/2 as one of the supported ``HTTP`` versions and allow ``HTTP`` methods, including ``POST``.\n For more information, see [Using gRPC with CloudFront distributions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-using-grpc.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "GrpcConfig",
});

interface LambdaFunctionAssociation {
  readonly EventType?: string;
  readonly IncludeBody?: boolean;
  readonly LambdaFunctionARN?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | string;
}

const LambdaFunctionAssociation = Schema.Struct({
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:\n  +  ``viewer-request``: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.\n  +  ``origin-request``: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.\n  +  ``origin-response``: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.\n  +  ``viewer-response``: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.\n If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.",
    }),
  ),
  IncludeBody: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see [Accessing the Request Body by Choosing the Include Body Option](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html) in the Amazon CloudFront Developer Guide.",
    }),
  ),
  LambdaFunctionARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
      }),
    ]),
  ),
}).annotate({
  description:
    "A complex type that contains a Lambda@Edge function association.",
  identifier: "LambdaFunctionAssociation",
});

type ConnectionMode = "direct" | "tenant-only";

const ConnectionMode = Schema.Literals(["direct", "tenant-only"]).annotate({
  identifier: "ConnectionMode",
});

interface ConnectionFunctionAssociation {
  readonly Id: string;
}

const ConnectionFunctionAssociation = Schema.Struct({
  Id: Schema.String.annotate({ description: "The association's ID." }),
}).annotate({
  description: "A connection function association.",
  identifier: "ConnectionFunctionAssociation",
});

interface CustomErrorResponse {
  readonly ErrorCachingMinTTL?: number;
  readonly ErrorCode: number;
  readonly ResponseCode?: number;
  readonly ResponsePagePath?: string;
}

const CustomErrorResponse = Schema.Struct({
  ErrorCachingMinTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum amount of time, in seconds, that you want CloudFront to cache the HTTP status code specified in ``ErrorCode``. When this time period has elapsed, CloudFront queries your origin to see whether the problem that caused the error has been resolved and the requested object is now available.\n For more information, see [Customizing Error Responses](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  ErrorCode: Schema.Number.annotate({
    description:
      "The HTTP status code for which you want to specify a custom error page and/or a caching duration.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ResponseCode: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTP status code that you want CloudFront to return to the viewer along with the custom error page. There are a variety of reasons that you might want CloudFront to return a status code different from the status code that your origin returned to CloudFront, for example:\n  +  Some Internet devices (some firewalls and corporate proxies, for example) intercept HTTP 4xx and 5xx and prevent the response from being returned to the viewer. If you substitute ``200``, the response typically won't be intercepted.\n  +  If you don't care about distinguishing among different client errors or server errors, you can specify ``400`` or ``500`` as the ``ResponseCode`` for all 4xx or 5xx errors.\n  +  You might want to return a ``200`` status code (OK) and static website so your customers don't know that your website is down.\n  \n If you specify a value for ``ResponseCode``, you must also specify a value for ``ResponsePagePath``.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ResponsePagePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path to the custom error page that you want CloudFront to return to a viewer when your origin returns the HTTP status code specified by ``ErrorCode``, for example, ``/4xx-errors/403-forbidden.html``. If you want to store your objects and your custom error pages in different locations, your distribution must include a cache behavior for which the following is true:\n  +  The value of ``PathPattern`` matches the path to your custom error messages. For example, suppose you saved custom error pages for 4xx errors in an Amazon S3 bucket in a directory named ``/4xx-errors``. Your distribution must include a cache behavior for which the path pattern routes requests for your custom error pages to that location, for example, ``/4xx-errors/*``.\n  +  The value of ``TargetOriginId`` specifies the value of the ``ID`` element for the origin that contains your custom error pages.\n  \n If you specify a value for ``ResponsePagePath``, you must also specify a value for ``ResponseCode``.\n We recommend that you store custom error pages in an Amazon S3 bucket. If you store custom error pages on an HTTP server and the server starts to return 5xx errors, CloudFront can't get the files that you want to return to viewers because the origin server is unavailable.",
    }),
  ),
}).annotate({
  description:
    "A complex type that controls:\n  +  Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.\n  +  How long CloudFront caches HTTP status codes in the 4xx and 5xx range.\n  \n For more information about custom error pages, see [Customizing Error Responses](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "CustomErrorResponse",
});

interface LegacyCustomOrigin {
  readonly DNSName: string;
  readonly HTTPPort?: number;
  readonly HTTPSPort?: number;
  readonly OriginProtocolPolicy: string;
  readonly OriginSSLProtocols: ReadonlyArray<string>;
}

const LegacyCustomOrigin = Schema.Struct({
  DNSName: Schema.String.annotate({
    description: "The domain name assigned to your CF distribution.",
  }),
  HTTPPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTP port that CF uses to connect to the origin. Specify the HTTP port that the origin listens on.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  HTTPSPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTPS port that CF uses to connect to the origin. Specify the HTTPS port that the origin listens on.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OriginProtocolPolicy: Schema.String.annotate({
    description:
      "Specifies the protocol (HTTP or HTTPS) that CF uses to connect to the origin.",
  }),
  OriginSSLProtocols: Schema.Array(Schema.String).annotate({
    description:
      "The minimum SSL/TLS protocol version that CF uses when communicating with your origin server over HTTPs.\n For more information, see [Minimum Origin SSL Protocol](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginSSLProtocols) in the *Developer Guide*.",
  }),
}).annotate({
  description:
    "A custom origin. A custom origin is any origin that is *not* an S3 bucket, with one exception. An S3 bucket that is [configured with static website hosting](https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html)*is* a custom origin.\n  This property is legacy. We recommend that you use [Origin](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-origin.html) instead.",
  identifier: "LegacyCustomOrigin",
});

interface FunctionAssociation_1 {
  readonly EventType?: string;
  readonly FunctionARN?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "function";
      }>
    | string;
}

const FunctionAssociation_1 = Schema.Struct({
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The event type of the function, either ``viewer-request`` or ``viewer-response``. You cannot use origin-facing event types (``origin-request`` and ``origin-response``) with a CloudFront function.",
    }),
  ),
  FunctionARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("function"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionARN"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the function.",
      }),
    ]),
  ),
}).annotate({
  description:
    "A CloudFront function that is associated with a cache behavior in a CloudFront distribution.",
  identifier: "FunctionAssociation_1",
});

interface LambdaFunctionAssociation_1 {
  readonly EventType?: string;
  readonly IncludeBody?: boolean;
  readonly LambdaFunctionARN?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | string;
}

const LambdaFunctionAssociation_1 = Schema.Struct({
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:\n  +  ``viewer-request``: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.\n  +  ``origin-request``: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.\n  +  ``origin-response``: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.\n  +  ``viewer-response``: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.\n If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.",
    }),
  ),
  IncludeBody: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see [Accessing the Request Body by Choosing the Include Body Option](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html) in the Amazon CloudFront Developer Guide.",
    }),
  ),
  LambdaFunctionARN: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("version"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["FunctionArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
      }),
    ]),
  ),
}).annotate({
  description:
    "A complex type that contains a Lambda@Edge function association.",
  identifier: "LambdaFunctionAssociation_1",
});

interface Logging {
  readonly Bucket?: string;
  readonly IncludeCookies?: boolean;
  readonly Prefix?: string;
}

const Logging = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 bucket to store the access logs in, for example, ``amzn-s3-demo-bucket.s3.amazonaws.com``.",
    }),
  ),
  IncludeCookies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether you want CloudFront to include cookies in access logs, specify ``true`` for ``IncludeCookies``. If you choose to include cookies in logs, CloudFront logs all cookies regardless of how you configure the cache behaviors for this distribution. If you don't want to include cookies when you create a distribution or if you want to disable include cookies for an existing distribution, specify ``false`` for ``IncludeCookies``.",
    }),
  ),
  Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional string that you want CloudFront to prefix to the access log ``filenames`` for this distribution, for example, ``myprefix/``. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty ``Prefix`` element in the ``Logging`` element.",
    }),
  ),
}).annotate({
  description:
    "A complex type that specifies whether access logs are written for the distribution.\n  If you already enabled standard logging (legacy) and you want to enable standard logging (v2) to send your access logs to Amazon S3, we recommend that you specify a *different* Amazon S3 bucket or use a *separate path* in the same bucket (for example, use a log prefix or partitioning). This helps you keep track of which log files are associated with which logging subscription and prevents log files from overwriting each other. For more information, see [Standard logging (access logs)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "Logging",
});

interface StatusCodes {
  readonly Items: ReadonlyArray<number>;
  readonly Quantity: number;
}

const StatusCodes = Schema.Struct({
  Items: Schema.Array(Schema.Int).annotate({
    description: "The items (status codes) for an origin group.",
  }),
  Quantity: Schema.Number.annotate({
    description: "The number of status codes.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    "A complex data type for the status codes that you specify that, when returned by a primary origin, trigger CloudFront to failover to a second origin.",
  identifier: "StatusCodes",
});

interface OriginGroupMember {
  readonly OriginId: string;
}

const OriginGroupMember = Schema.Struct({
  OriginId: Schema.String.annotate({
    description: "The ID for an origin in an origin group.",
  }),
}).annotate({
  description: "An origin in an origin group.",
  identifier: "OriginGroupMember",
});

type OriginGroupSelectionCriteria = "default" | "media-quality-based";

const OriginGroupSelectionCriteria = Schema.Literals([
  "default",
  "media-quality-based",
]).annotate({ identifier: "OriginGroupSelectionCriteria" });

interface OriginMtlsConfig {
  readonly ClientCertificateArn: string;
}

const OriginMtlsConfig = Schema.Struct({
  ClientCertificateArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the client certificate stored in AWS Certificate Manager (ACM) that CloudFront uses to authenticate with your origin using Mutual TLS.",
  }),
}).annotate({
  description:
    "Configures mutual TLS authentication between CloudFront and your origin server.",
  identifier: "OriginMtlsConfig",
});

interface OriginCustomHeader {
  readonly HeaderName: string;
  readonly HeaderValue: string;
}

const OriginCustomHeader = Schema.Struct({
  HeaderName: Schema.String.annotate({
    description:
      "The name of a header that you want CloudFront to send to your origin. For more information, see [Adding Custom Headers to Origin Requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/forward-custom-headers.html) in the *Amazon CloudFront Developer Guide*.",
  }),
  HeaderValue: Schema.String.annotate({
    description:
      "The value for the header that you specified in the ``HeaderName`` field.",
  }),
}).annotate({
  description:
    "A complex type that contains ``HeaderName`` and ``HeaderValue`` elements, if any, for this distribution.",
  identifier: "OriginCustomHeader",
});

interface OriginShield {
  readonly Enabled?: boolean;
  readonly OriginShieldRegion?: string;
}

const OriginShield = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that specifies whether Origin Shield is enabled.\n When it's enabled, CloudFront routes all requests through Origin Shield, which can help protect your origin. When it's disabled, CloudFront might send requests directly to your origin from multiple edge locations or regional edge caches.",
    }),
  ),
  OriginShieldRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS-Region for Origin Shield.\n Specify the AWS-Region that has the lowest latency to your origin. To specify a region, use the region code, not the region name. For example, specify the US East (Ohio) region as ``us-east-2``.\n When you enable CloudFront Origin Shield, you must specify the AWS-Region for Origin Shield. For the list of AWS-Regions that you can specify, and for help choosing the best Region for your origin, see [Choosing the for Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html#choose-origin-shield-region) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
}).annotate({
  description:
    "CloudFront Origin Shield.\n Using Origin Shield can help reduce the load on your origin. For more information, see [Using Origin Shield](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "OriginShield",
});

interface S3OriginConfig {
  readonly OriginAccessIdentity?: string;
  readonly OriginReadTimeout?: number;
}

const S3OriginConfig = Schema.Struct({
  OriginAccessIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If you're using origin access control (OAC) instead of origin access identity, specify an empty ``OriginAccessIdentity`` element. For more information, see [Restricting access to an](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-origin.html) in the *Amazon CloudFront Developer Guide*.\n  The CloudFront origin access identity to associate with the origin. Use an origin access identity to configure the origin so that viewers can *only* access objects in an Amazon S3 bucket through CloudFront. The format of the value is:\n  ``origin-access-identity/cloudfront/ID-of-origin-access-identity`` \n The ``ID-of-origin-access-identity`` is the value that CloudFront returned in the ``ID`` element when you created the origin access identity.\n If you want viewers to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty ``OriginAccessIdentity`` element.\n To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty ``OriginAccessIdentity`` element.\n To replace the origin access identity, update the distribution configuration and specify the new origin access identity.\n For more information about the origin access identity, see [Serving Private Content through CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  OriginReadTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the *origin response timeout*. The minimum timeout is 1 second, the maximum is 120 seconds, and the default (if you don't specify otherwise) is 30 seconds.\n For more information, see [Response timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginResponseTimeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "A complex type that contains information about the Amazon S3 origin. If the origin is a custom origin or an S3 bucket that is configured as a website endpoint, use the ``CustomOriginConfig`` element instead.",
  identifier: "S3OriginConfig",
});

interface VpcOriginConfig {
  readonly OriginKeepaliveTimeout?: number;
  readonly OriginReadTimeout?: number;
  readonly OwnerAccountId?: string;
  readonly VpcOriginId: string;
}

const VpcOriginConfig = Schema.Struct({
  OriginKeepaliveTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 300 seconds, and the default (if you don't specify otherwise) is 5 seconds.\n For more information, see [Keep-alive timeout (custom origins only)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginKeepaliveTimeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OriginReadTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the *origin response timeout*. The minimum timeout is 1 second, the maximum is 120 seconds, and the default (if you don't specify otherwise) is 30 seconds.\n For more information, see [Response timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginResponseTimeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The account ID of the AWS-account that owns the VPC origin.",
    }),
  ),
  VpcOriginId: Schema.String.annotate({ description: "The VPC origin ID." }),
}).annotate({
  description: "An Amazon CloudFront VPC origin configuration.",
  identifier: "VpcOriginConfig",
});

interface GeoRestriction {
  readonly Locations?: ReadonlyArray<string>;
  readonly RestrictionType: string;
}

const GeoRestriction = Schema.Struct({
  Locations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that contains a ``Location`` element for each country in which you want CloudFront either to distribute your content (``whitelist``) or not distribute your content (``blacklist``).\n The ``Location`` element is a two-letter, uppercase country code for a country that you want to include in your ``blacklist`` or ``whitelist``. Include one ``Location`` element for each country.\n CloudFront and ``MaxMind`` both use ``ISO 3166`` country codes. For the current list of countries and the corresponding codes, see ``ISO 3166-1-alpha-2`` code on the *International Organization for Standardization* website. You can also refer to the country list on the CloudFront console, which includes both country names and codes.",
    }),
  ),
  RestrictionType: Schema.String.annotate({
    description:
      "The method that you want to use to restrict distribution of your content by country:\n  +  ``none``: No geo restriction is enabled, meaning access to content is not restricted by client geo location.\n  +  ``blacklist``: The ``Location`` elements specify the countries in which you don't want CloudFront to distribute your content.\n  +  ``whitelist``: The ``Location`` elements specify the countries in which you want CloudFront to distribute your content.",
  }),
}).annotate({
  description:
    "A complex type that controls the countries in which your content is distributed. CF determines the location of your users using ``MaxMind`` GeoIP databases. To disable geo restriction, remove the [Restrictions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-distributionconfig.html#cfn-cloudfront-distribution-distributionconfig-restrictions) property from your stack template.",
  identifier: "GeoRestriction",
});

interface LegacyS3Origin {
  readonly DNSName: string;
  readonly OriginAccessIdentity?: string;
}

const LegacyS3Origin = Schema.Struct({
  DNSName: Schema.String.annotate({
    description: "The domain name assigned to your CF distribution.",
  }),
  OriginAccessIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CF origin access identity to associate with the distribution. Use an origin access identity to configure the distribution so that end users can only access objects in an S3 through CF.\n  This property is legacy. We recommend that you use [OriginAccessControl](https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-cloudfront-originaccesscontrol.html) instead.",
    }),
  ),
}).annotate({
  description:
    "The origin as an S3 bucket. \n  This property is legacy. We recommend that you use [Origin](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-origin.html) instead.",
  identifier: "LegacyS3Origin",
});

interface ParameterDefinition {
  readonly Name: string;
  readonly Definition: {
    readonly StringSchema?: {
      readonly Comment?: string;
      readonly DefaultValue?: string;
      readonly Required: boolean;
    };
  };
}

const ParameterDefinition = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the parameter." }),
  Definition: Schema.Struct({
    StringSchema: Schema.optionalKey(
      Schema.Struct({
        Comment: Schema.optionalKey(Schema.String),
        DefaultValue: Schema.optionalKey(Schema.String),
        Required: Schema.Boolean,
      }),
    ),
  }).annotate({ description: "The value that you assigned to the parameter." }),
}).annotate({
  description:
    "A list of parameter values to add to the resource. A parameter is specified as a key-value pair. A valid parameter value must exist for any parameter that is marked as required in the multi-tenant distribution.",
  identifier: "ParameterDefinition",
});

interface CacheTagConfig {
  readonly HeaderName: string;
}

const CacheTagConfig = Schema.Struct({
  HeaderName: Schema.String.annotate({
    description:
      "The name of the HTTP header that your origin includes in responses. CloudFront uses this header to extract cache tags. The header value must contain comma-separated tag values (for example, ``product:electronics, category:tv, brand:example``).",
  }),
}).annotate({
  description:
    "A complex type that specifies the HTTP header name from which CloudFront extracts cache tags from origin responses. When you add ``CacheTagConfig`` to a distribution, CloudFront reads the specified header from origin responses, parses the comma-separated tag values, and stores them with the cached object. You can then invalidate cached objects by tag using the ``CreateInvalidation`` API.",
  identifier: "CacheTagConfig",
});

type ViewerMtlsMode = "required" | "optional" | "passthrough";

const ViewerMtlsMode = Schema.Literals([
  "required",
  "optional",
  "passthrough",
]).annotate({ identifier: "ViewerMtlsMode" });

interface TrustStoreConfig {
  readonly TrustStoreId: string;
  readonly AdvertiseTrustStoreCaNames?: boolean;
  readonly IgnoreCertificateExpiry?: boolean;
}

const TrustStoreConfig = Schema.Struct({
  TrustStoreId: Schema.String.annotate({ description: "The trust store ID." }),
  AdvertiseTrustStoreCaNames: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The configuration to use to advertise trust store CA names.",
    }),
  ),
  IgnoreCertificateExpiry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "The configuration to use to ignore certificate expiration.",
    }),
  ),
}).annotate({
  description: "A trust store configuration.",
  identifier: "TrustStoreConfig",
});

interface ViewerCertificate {
  readonly AcmCertificateArn?: string;
  readonly CloudFrontDefaultCertificate?: boolean;
  readonly IamCertificateId?: string;
  readonly MinimumProtocolVersion?: string;
  readonly SslSupportMethod?: string;
}

const ViewerCertificate = Schema.Struct({
  AcmCertificateArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "In CloudFormation, this field name is ``AcmCertificateArn``. Note the different capitalization.\n  If the distribution uses ``Aliases`` (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in [(ACM)](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html), provide the Amazon Resource Name (ARN) of the ACM certificate. CloudFront only supports ACM certificates in the US East (N. Virginia) Region (``us-east-1``).\n If you specify an ACM certificate ARN, you must also specify values for ``MinimumProtocolVersion`` and ``SSLSupportMethod``. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)",
    }),
  ),
  CloudFrontDefaultCertificate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net``, set this field to ``true``.\n If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), omit this field and specify values for the following fields:\n  +  ``AcmCertificateArn`` or ``IamCertificateId`` (specify a value for one, not both) \n  +   ``MinimumProtocolVersion`` \n  +   ``SslSupportMethod``",
    }),
  ),
  IamCertificateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n   In CloudFormation, this field name is ``IamCertificateId``. Note the different capitalization.\n  If the distribution uses ``Aliases`` (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in [(IAM)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html), provide the ID of the IAM certificate.\n If you specify an IAM certificate ID, you must also specify values for ``MinimumProtocolVersion`` and ``SSLSupportMethod``. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)",
    }),
  ),
  MinimumProtocolVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), specify the security policy that you want CloudFront to use for HTTPS connections with viewers. The security policy determines two settings:\n  +  The minimum SSL/TLS protocol that CloudFront can use to communicate with viewers.\n  +  The ciphers that CloudFront can use to encrypt the content that it returns to viewers.\n  \n For more information, see [Security Policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy) and [Supported Protocols and Ciphers Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html#secure-connections-supported-ciphers) in the *Amazon CloudFront Developer Guide*.\n  On the CloudFront console, this setting is called *Security Policy*.\n  When you're using SNI only (you set ``SSLSupportMethod`` to ``sni-only``), you must specify ``TLSv1`` or higher. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)\n If the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net`` (you set ``CloudFrontDefaultCertificate`` to ``true``), CloudFront automatically sets the security policy to ``TLSv1`` regardless of the value that you set here.",
    }),
  ),
  SslSupportMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "In CloudFormation, this field name is ``SslSupportMethod``. Note the different capitalization.\n  If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), specify which viewers the distribution accepts HTTPS connections from.\n  +  ``sni-only`` – The distribution accepts HTTPS connections from only viewers that support [server name indication (SNI)](https://docs.aws.amazon.com/https://en.wikipedia.org/wiki/Server_Name_Indication). This is recommended. Most browsers and clients support SNI.\n  +  ``vip`` – The distribution accepts HTTPS connections from all viewers including those that don't support SNI. This is not recommended, and results in additional monthly charges from CloudFront.\n  +  ``static-ip`` - Do not specify this value unless your distribution has been enabled for this feature by the CloudFront team. If you have a use case that requires static IP addresses for a distribution, contact CloudFront through the [Center](https://docs.aws.amazon.com/support/home).\n  \n If the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net``, don't set a value for this field.",
    }),
  ),
}).annotate({
  description:
    "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.\n If the distribution doesn't use ``Aliases`` (also known as alternate domain names or CNAMEs)—that is, if the distribution uses the CloudFront domain name such as ``d111111abcdef8.cloudfront.net``—set ``CloudFrontDefaultCertificate`` to ``true`` and leave all other fields empty.\n If the distribution uses ``Aliases`` (alternate domain names or CNAMEs), use the fields in this type to specify the following settings:\n  +  Which viewers the distribution accepts HTTPS connections from: only viewers that support [server name indication (SNI)](https://docs.aws.amazon.com/https://en.wikipedia.org/wiki/Server_Name_Indication) (recommended), or all viewers including those that don't support SNI.\n  +  To accept HTTPS connections from only viewers that support SNI, set ``SSLSupportMethod`` to ``sni-only``. This is recommended. Most browsers and clients support SNI. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)\n  +  To accept HTTPS connections from all viewers, including those that don't support SNI, set ``SSLSupportMethod`` to ``vip``. This is not recommended, and results in additional monthly charges from CloudFront. (In CloudFormation, the field name is ``SslSupportMethod``. Note the different capitalization.)\n  \n  +  The minimum SSL/TLS protocol version that the distribution can use to communicate with viewers. To specify a minimum version, choose a value for ``MinimumProtocolVersion``. For more information, see [Security Policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy) in the *Amazon CloudFront Developer Guide*.\n  +  The location of the SSL/TLS certificate, [(ACM)](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html) (recommended) or [(IAM)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html). You specify the location by setting a value in one of the following fields (not both):\n  +  ``ACMCertificateArn`` (In CloudFormation, this field name is ``AcmCertificateArn``. Note the different capitalization.)\n  +  ``IAMCertificateId`` (In CloudFormation, this field name is ``IamCertificateId``. Note the different capitalization.)\n  \n  \n All distributions support HTTPS connections from viewers. To require viewers to use HTTPS only, or to redirect them from HTTP to HTTPS, use ``ViewerProtocolPolicy`` in the ``CacheBehavior`` or ``DefaultCacheBehavior``. To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use ``CustomOriginConfig``.\n For more information, see [Using HTTPS with CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html) and [Using Alternate Domain Names and HTTPS](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-alternate-domain-names.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "ViewerCertificate",
});

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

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

interface FunctionAssociation_2 {
  readonly EventType?: string;
  readonly FunctionARN?: string;
}

const FunctionAssociation_2 = Schema.Struct({
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The event type of the function, either ``viewer-request`` or ``viewer-response``. You cannot use origin-facing event types (``origin-request`` and ``origin-response``) with a CloudFront function.",
    }),
  ),
  FunctionARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the function.",
    }),
  ),
}).annotate({
  description:
    "A CloudFront function that is associated with a cache behavior in a CloudFront distribution.",
  identifier: "FunctionAssociation_2",
});

interface LambdaFunctionAssociation_2 {
  readonly EventType?: string;
  readonly IncludeBody?: boolean;
  readonly LambdaFunctionARN?: string;
}

const LambdaFunctionAssociation_2 = Schema.Struct({
  EventType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:\n  +  ``viewer-request``: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.\n  +  ``origin-request``: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.\n  +  ``origin-response``: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.\n  +  ``viewer-response``: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.\n If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.",
    }),
  ),
  IncludeBody: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see [Accessing the Request Body by Choosing the Include Body Option](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html) in the Amazon CloudFront Developer Guide.",
    }),
  ),
  LambdaFunctionARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
    }),
  ),
}).annotate({
  description:
    "A complex type that contains a Lambda@Edge function association.",
  identifier: "LambdaFunctionAssociation_2",
});

interface ForwardedValues {
  readonly Cookies?: Cookies;
  readonly Headers?: ReadonlyArray<string>;
  readonly QueryString: boolean;
  readonly QueryStringCacheKeys?: ReadonlyArray<string>;
}

const ForwardedValues = Schema.Struct({
  Cookies: Schema.optionalKey(Cookies),
  Headers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include headers in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n A complex type that specifies the ``Headers``, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.\n For more information, see [Caching Content Based on Request Headers](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  QueryString: Schema.Boolean.annotate({
    description:
      "This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include query strings in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of ``QueryString`` and on the values that you specify for ``QueryStringCacheKeys``, if any:\n If you specify true for ``QueryString`` and you don't specify any values for ``QueryStringCacheKeys``, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.\n If you specify true for ``QueryString`` and you specify one or more values for ``QueryStringCacheKeys``, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.\n If you specify false for ``QueryString``, CloudFront doesn't forward any query string parameters to the origin, and doesn't cache based on query string parameters.\n For more information, see [Configuring CloudFront to Cache Based on Query String Parameters](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html) in the *Amazon CloudFront Developer Guide*.",
  }),
  QueryStringCacheKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include query strings in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.",
    }),
  ),
}).annotate({
  description:
    "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.\n If you want to include values in the cache key, use a cache policy. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) in the *Amazon CloudFront Developer Guide*.\n If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) in the *Amazon CloudFront Developer Guide*.\n A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.",
  identifier: "ForwardedValues",
});

interface OriginGroupFailoverCriteria {
  readonly StatusCodes: StatusCodes;
}

const OriginGroupFailoverCriteria = Schema.Struct({
  StatusCodes: StatusCodes,
}).annotate({
  description:
    "A complex data type that includes information about the failover criteria for an origin group, including the status codes for which CloudFront will failover from the primary origin to the second origin.",
  identifier: "OriginGroupFailoverCriteria",
});

interface OriginGroupMembers {
  readonly Items: ReadonlyArray<OriginGroupMember>;
  readonly Quantity: number;
}

const OriginGroupMembers = Schema.Struct({
  Items: Schema.Array(OriginGroupMember).annotate({
    description: "Items (origins) in an origin group.",
  }),
  Quantity: Schema.Number.annotate({
    description: "The number of origins in an origin group.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    "A complex data type for the origins included in an origin group.",
  identifier: "OriginGroupMembers",
});

interface CustomOriginConfig {
  readonly HTTPPort?: number;
  readonly HTTPSPort?: number;
  readonly OriginKeepaliveTimeout?: number;
  readonly OriginProtocolPolicy: string;
  readonly OriginReadTimeout?: number;
  readonly OriginSSLProtocols?: ReadonlyArray<string>;
  readonly IpAddressType?: "ipv4" | "ipv6" | "dualstack";
  readonly OriginMtlsConfig?: OriginMtlsConfig;
}

const CustomOriginConfig = Schema.Struct({
  HTTPPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTP port that CloudFront uses to connect to the origin. Specify the HTTP port that the origin listens on.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  HTTPSPort: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The HTTPS port that CloudFront uses to connect to the origin. Specify the HTTPS port that the origin listens on.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OriginKeepaliveTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 300 seconds, and the default (if you don't specify otherwise) is 5 seconds.\n For more information, see [Keep-alive timeout (custom origins only)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginKeepaliveTimeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OriginProtocolPolicy: Schema.String.annotate({
    description:
      "Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. Valid values are:\n  +  ``http-only`` – CloudFront always uses HTTP to connect to the origin.\n  +  ``match-viewer`` – CloudFront connects to the origin using the same protocol that the viewer used to connect to CloudFront.\n  +  ``https-only`` – CloudFront always uses HTTPS to connect to the origin.",
  }),
  OriginReadTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the *origin response timeout*. The minimum timeout is 1 second, the maximum is 120 seconds, and the default (if you don't specify otherwise) is 30 seconds.\n For more information, see [Response timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginResponseTimeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  OriginSSLProtocols: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include ``SSLv3``, ``TLSv1``, ``TLSv1.1``, and ``TLSv1.2``.\n For more information, see [Minimum Origin SSL Protocol](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#DownloadDistValuesOriginSSLProtocols) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.Literals(["ipv4", "ipv6", "dualstack"]).annotate({
      description:
        "Specifies which IP protocol CloudFront uses when connecting to your origin. If your origin uses both IPv4 and IPv6 protocols, you can choose ``dualstack`` to help optimize reliability.",
    }),
  ),
  OriginMtlsConfig: Schema.optionalKey(OriginMtlsConfig),
}).annotate({
  description:
    "A custom origin. A custom origin is any origin that is *not* an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is [configured with static website hosting](https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html)*is* a custom origin.",
  identifier: "CustomOriginConfig",
});

interface Restrictions {
  readonly GeoRestriction: GeoRestriction;
}

const Restrictions = Schema.Struct({ GeoRestriction: GeoRestriction }).annotate(
  {
    description:
      "A complex type that identifies ways in which you want to restrict distribution of your content.",
    identifier: "Restrictions",
  },
);

interface ViewerMtlsConfig {
  readonly Mode?: ViewerMtlsMode;
  readonly TrustStoreConfig?: TrustStoreConfig;
}

const ViewerMtlsConfig = Schema.Struct({
  Mode: Schema.optionalKey(ViewerMtlsMode),
  TrustStoreConfig: Schema.optionalKey(TrustStoreConfig),
}).annotate({
  description: "A viewer mTLS configuration.",
  identifier: "ViewerMtlsConfig",
});

interface CacheBehavior {
  readonly AllowedMethods?: ReadonlyArray<string>;
  readonly CachePolicyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "cachepolicy";
      }>
    | string;
  readonly CachedMethods?: ReadonlyArray<string>;
  readonly Compress?: boolean;
  readonly DefaultTTL?: number;
  readonly FieldLevelEncryptionId?: string;
  readonly ForwardedValues?: ForwardedValues;
  readonly FunctionAssociations?: ReadonlyArray<FunctionAssociation>;
  readonly GrpcConfig?: GrpcConfig;
  readonly LambdaFunctionAssociations?: ReadonlyArray<LambdaFunctionAssociation>;
  readonly MaxTTL?: number;
  readonly MinTTL?: number;
  readonly OriginRequestPolicyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "originrequestpolicy";
      }>
    | string;
  readonly PathPattern: string;
  readonly RealtimeLogConfigArn?: string;
  readonly ResponseHeadersPolicyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "responseheaderspolicy";
      }>
    | string;
  readonly SmoothStreaming?: boolean;
  readonly TargetOriginId: string;
  readonly TrustedKeyGroups?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "keygroup";
      }>
    | string
  >;
  readonly TrustedSigners?: ReadonlyArray<string>;
  readonly ViewerProtocolPolicy: string;
}

const CacheBehavior = Schema.Struct({
  AllowedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:\n  +  CloudFront forwards only ``GET`` and ``HEAD`` requests.\n  +  CloudFront forwards only ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  +  CloudFront forwards ``GET, HEAD, OPTIONS, PUT, PATCH, POST``, and ``DELETE`` requests.\n  \n If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.",
    }),
  ),
  CachePolicyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("cachepolicy"),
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
          "The unique identifier of the cache policy that is attached to this cache behavior. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n A ``CacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.",
      }),
    ]),
  ),
  CachedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:\n  +  CloudFront caches responses to ``GET`` and ``HEAD`` requests.\n  +  CloudFront caches responses to ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  \n If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.",
    }),
  ),
  Compress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see [Serving Compressed Files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  DefaultTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``DefaultTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  FieldLevelEncryptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of ``ID`` for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.",
    }),
  ),
  ForwardedValues: Schema.optionalKey(ForwardedValues),
  FunctionAssociations: Schema.optionalKey(
    Schema.Array(FunctionAssociation).annotate({
      description:
        "A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the ``LIVE`` stage to associate them with a cache behavior.",
    }),
  ),
  GrpcConfig: Schema.optionalKey(GrpcConfig),
  LambdaFunctionAssociations: Schema.optionalKey(
    Schema.Array(LambdaFunctionAssociation).annotate({
      description:
        "A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.",
    }),
  ),
  MaxTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MaxTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  MinTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MinTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.\n You must specify ``0`` for ``MinTTL`` if you configure CloudFront to forward all headers to your origin (under ``Headers``, if you specify ``1`` for ``Quantity`` and ``*`` for ``Name``).",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  OriginRequestPolicyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("originrequestpolicy"),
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
          "The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.",
      }),
    ]),
  ),
  PathPattern: Schema.String.annotate({
    description:
      "The pattern (for example, ``images/*.jpg``) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.\n  You can optionally include a slash (``/``) at the beginning of the path pattern. For example, ``/images/*.jpg``. CloudFront behavior is the same with or without the leading ``/``.\n  The path pattern for the default cache behavior is ``*`` and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.\n For more information, see [Path Pattern](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern) in the *Amazon CloudFront Developer Guide*.",
  }),
  RealtimeLogConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see [Real-time logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ResponseHeadersPolicyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("responseheaderspolicy"),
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
        description: "The identifier for a response headers policy.",
      }),
    ]),
  ),
  SmoothStreaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify ``true``; if not, specify ``false``. If you specify ``true`` for ``SmoothStreaming``, you can still distribute other content using this cache behavior if the content matches the value of ``PathPattern``.",
    }),
  ),
  TargetOriginId: Schema.String.annotate({
    description:
      "The value of ``ID`` for the origin that you want CloudFront to route requests to when they match this cache behavior.",
  }),
  TrustedKeyGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudfront"),
              resource: Schema.Literal("keygroup"),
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
        Schema.String,
      ]),
    ).annotate({
      description:
        "A list of key groups that CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  TrustedSigners: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "We recommend using ``TrustedKeyGroups`` instead of ``TrustedSigners``.\n   This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A list of AWS-account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer's AWS-account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ViewerProtocolPolicy: Schema.String.annotate({
    description:
      "The protocol that viewers can use to access the files in the origin specified by ``TargetOriginId`` when a request matches the path pattern in ``PathPattern``. You can specify the following options:\n  +  ``allow-all``: Viewers can use HTTP or HTTPS.\n  +  ``redirect-to-https``: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.\n  +  ``https-only``: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).\n  \n For more information about requiring the HTTPS protocol, see [Requiring HTTPS Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) in the *Amazon CloudFront Developer Guide*.\n  The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see [Managing Cache Expiration](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
  }),
}).annotate({
  description:
    "A complex type that describes how CloudFront processes requests.\n You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.\n For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see [Quotas](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html) in the *Amazon CloudFront Developer Guide*.\n If you don't want to specify any cache behaviors, include only an empty ``CacheBehaviors`` element. Don't specify an empty individual ``CacheBehavior`` element, because this is invalid. For more information, see [CacheBehaviors](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CacheBehaviors.html). \n To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty ``CacheBehaviors`` element.\n To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.\n  If your minimum TTL is greater than 0, CloudFront will cache content for at least the duration specified in the cache policy's minimum TTL, even if the ``Cache-Control: no-cache``, ``no-store``, or ``private`` directives are present in the origin headers.\n  For more information about cache behaviors, see [Cache Behavior Settings](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior) in the *Amazon CloudFront Developer Guide*.",
  identifier: "CacheBehavior",
});

interface DefaultCacheBehavior {
  readonly AllowedMethods?: ReadonlyArray<string>;
  readonly CachePolicyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "cachepolicy";
      }>
    | string;
  readonly CachedMethods?: ReadonlyArray<string>;
  readonly Compress?: boolean;
  readonly DefaultTTL?: number;
  readonly FieldLevelEncryptionId?: string;
  readonly ForwardedValues?: ForwardedValues;
  readonly FunctionAssociations?: ReadonlyArray<FunctionAssociation_1>;
  readonly GrpcConfig?: GrpcConfig;
  readonly LambdaFunctionAssociations?: ReadonlyArray<LambdaFunctionAssociation_1>;
  readonly MaxTTL?: number;
  readonly MinTTL?: number;
  readonly OriginRequestPolicyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "originrequestpolicy";
      }>
    | string;
  readonly RealtimeLogConfigArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "realtimelogconfig";
      }>
    | string;
  readonly ResponseHeadersPolicyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "responseheaderspolicy";
      }>
    | string;
  readonly SmoothStreaming?: boolean;
  readonly TargetOriginId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | string;
  readonly TrustedKeyGroups?: ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "keygroup";
      }>
    | string
  >;
  readonly TrustedSigners?: ReadonlyArray<string>;
  readonly ViewerProtocolPolicy: string;
}

const DefaultCacheBehavior = Schema.Struct({
  AllowedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:\n  +  CloudFront forwards only ``GET`` and ``HEAD`` requests.\n  +  CloudFront forwards only ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  +  CloudFront forwards ``GET, HEAD, OPTIONS, PUT, PATCH, POST``, and ``DELETE`` requests.\n  \n If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.",
    }),
  ),
  CachePolicyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("cachepolicy"),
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
          "The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n A ``DefaultCacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.",
      }),
    ]),
  ),
  CachedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:\n  +  CloudFront caches responses to ``GET`` and ``HEAD`` requests.\n  +  CloudFront caches responses to ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  \n If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.",
    }),
  ),
  Compress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify ``true``; if not, specify ``false``. For more information, see [Serving Compressed Files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  DefaultTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``DefaultTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  FieldLevelEncryptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of ``ID`` for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.",
    }),
  ),
  ForwardedValues: Schema.optionalKey(ForwardedValues),
  FunctionAssociations: Schema.optionalKey(
    Schema.Array(FunctionAssociation_1).annotate({
      description:
        "A list of CloudFront functions that are associated with this cache behavior. Your functions must be published to the ``LIVE`` stage to associate them with a cache behavior.",
    }),
  ),
  GrpcConfig: Schema.optionalKey(GrpcConfig),
  LambdaFunctionAssociations: Schema.optionalKey(
    Schema.Array(LambdaFunctionAssociation_1).annotate({
      description:
        "A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.",
    }),
  ),
  MaxTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MaxTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  MinTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MinTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.\n You must specify ``0`` for ``MinTTL`` if you configure CloudFront to forward all headers to your origin (under ``Headers``, if you specify ``1`` for ``Quantity`` and ``*`` for ``Name``).",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  OriginRequestPolicyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("originrequestpolicy"),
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
          "The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.",
      }),
    ]),
  ),
  RealtimeLogConfigArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("realtimelogconfig"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see [Real-time logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html) in the *Amazon CloudFront Developer Guide*.",
      }),
    ]),
  ),
  ResponseHeadersPolicyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("responseheaderspolicy"),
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
        description: "The identifier for a response headers policy.",
      }),
    ]),
  ),
  SmoothStreaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify ``true``; if not, specify ``false``. If you specify ``true`` for ``SmoothStreaming``, you can still distribute other content using this cache behavior if the content matches the value of ``PathPattern``.",
    }),
  ),
  TargetOriginId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LoadBalancerArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The value of ``ID`` for the origin that you want CloudFront to route requests to when they use the default cache behavior.",
    }),
  ]),
  TrustedKeyGroups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudfront"),
              resource: Schema.Literal("keygroup"),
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
        Schema.String,
      ]),
    ).annotate({
      description:
        "A list of key groups that CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  TrustedSigners: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "We recommend using ``TrustedKeyGroups`` instead of ``TrustedSigners``.\n   This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A list of AWS-account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer's AWS-account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ViewerProtocolPolicy: Schema.String.annotate({
    description:
      "The protocol that viewers can use to access the files in the origin specified by ``TargetOriginId`` when a request matches the path pattern in ``PathPattern``. You can specify the following options:\n  +  ``allow-all``: Viewers can use HTTP or HTTPS.\n  +  ``redirect-to-https``: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.\n  +  ``https-only``: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).\n  \n For more information about requiring the HTTPS protocol, see [Requiring HTTPS Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) in the *Amazon CloudFront Developer Guide*.\n  The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see [Managing Cache Expiration](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
  }),
}).annotate({
  description:
    "A complex type that describes the default cache behavior if you don't specify a ``CacheBehavior`` element or if request URLs don't match any of the values of ``PathPattern`` in ``CacheBehavior`` elements. You must create exactly one default cache behavior.\n  If your minimum TTL is greater than 0, CloudFront will cache content for at least the duration specified in the cache policy's minimum TTL, even if the ``Cache-Control: no-cache``, ``no-store``, or ``private`` directives are present in the origin headers.",
  identifier: "DefaultCacheBehavior",
});

interface CacheBehavior_1 {
  readonly AllowedMethods?: ReadonlyArray<string>;
  readonly CachePolicyId?: string;
  readonly CachedMethods?: ReadonlyArray<string>;
  readonly Compress?: boolean;
  readonly DefaultTTL?: number;
  readonly FieldLevelEncryptionId?: string;
  readonly ForwardedValues?: ForwardedValues;
  readonly FunctionAssociations?: ReadonlyArray<FunctionAssociation_2>;
  readonly GrpcConfig?: GrpcConfig;
  readonly LambdaFunctionAssociations?: ReadonlyArray<LambdaFunctionAssociation_2>;
  readonly MaxTTL?: number;
  readonly MinTTL?: number;
  readonly OriginRequestPolicyId?: string;
  readonly PathPattern: string;
  readonly RealtimeLogConfigArn?: string;
  readonly ResponseHeadersPolicyId?: string;
  readonly SmoothStreaming?: boolean;
  readonly TargetOriginId: string;
  readonly TrustedKeyGroups?: ReadonlyArray<string>;
  readonly TrustedSigners?: ReadonlyArray<string>;
  readonly ViewerProtocolPolicy: string;
}

const CacheBehavior_1 = Schema.Struct({
  AllowedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:\n  +  CloudFront forwards only ``GET`` and ``HEAD`` requests.\n  +  CloudFront forwards only ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  +  CloudFront forwards ``GET, HEAD, OPTIONS, PUT, PATCH, POST``, and ``DELETE`` requests.\n  \n If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.",
    }),
  ),
  CachePolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the cache policy that is attached to this cache behavior. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n A ``CacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.",
    }),
  ),
  CachedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:\n  +  CloudFront caches responses to ``GET`` and ``HEAD`` requests.\n  +  CloudFront caches responses to ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  \n If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.",
    }),
  ),
  Compress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see [Serving Compressed Files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  DefaultTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``DefaultTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  FieldLevelEncryptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of ``ID`` for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.",
    }),
  ),
  ForwardedValues: Schema.optionalKey(ForwardedValues),
  FunctionAssociations: Schema.optionalKey(
    Schema.Array(FunctionAssociation_2).annotate({
      description:
        "A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the ``LIVE`` stage to associate them with a cache behavior.",
    }),
  ),
  GrpcConfig: Schema.optionalKey(GrpcConfig),
  LambdaFunctionAssociations: Schema.optionalKey(
    Schema.Array(LambdaFunctionAssociation_2).annotate({
      description:
        "A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.",
    }),
  ),
  MaxTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MaxTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  MinTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MinTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.\n You must specify ``0`` for ``MinTTL`` if you configure CloudFront to forward all headers to your origin (under ``Headers``, if you specify ``1`` for ``Quantity`` and ``*`` for ``Name``).",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  OriginRequestPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  PathPattern: Schema.String.annotate({
    description:
      "The pattern (for example, ``images/*.jpg``) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.\n  You can optionally include a slash (``/``) at the beginning of the path pattern. For example, ``/images/*.jpg``. CloudFront behavior is the same with or without the leading ``/``.\n  The path pattern for the default cache behavior is ``*`` and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.\n For more information, see [Path Pattern](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern) in the *Amazon CloudFront Developer Guide*.",
  }),
  RealtimeLogConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see [Real-time logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ResponseHeadersPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for a response headers policy.",
    }),
  ),
  SmoothStreaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify ``true``; if not, specify ``false``. If you specify ``true`` for ``SmoothStreaming``, you can still distribute other content using this cache behavior if the content matches the value of ``PathPattern``.",
    }),
  ),
  TargetOriginId: Schema.String.annotate({
    description:
      "The value of ``ID`` for the origin that you want CloudFront to route requests to when they match this cache behavior.",
  }),
  TrustedKeyGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of key groups that CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  TrustedSigners: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "We recommend using ``TrustedKeyGroups`` instead of ``TrustedSigners``.\n   This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A list of AWS-account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer's AWS-account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ViewerProtocolPolicy: Schema.String.annotate({
    description:
      "The protocol that viewers can use to access the files in the origin specified by ``TargetOriginId`` when a request matches the path pattern in ``PathPattern``. You can specify the following options:\n  +  ``allow-all``: Viewers can use HTTP or HTTPS.\n  +  ``redirect-to-https``: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.\n  +  ``https-only``: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).\n  \n For more information about requiring the HTTPS protocol, see [Requiring HTTPS Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) in the *Amazon CloudFront Developer Guide*.\n  The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see [Managing Cache Expiration](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
  }),
}).annotate({
  description:
    "A complex type that describes how CloudFront processes requests.\n You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.\n For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see [Quotas](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html) in the *Amazon CloudFront Developer Guide*.\n If you don't want to specify any cache behaviors, include only an empty ``CacheBehaviors`` element. Don't specify an empty individual ``CacheBehavior`` element, because this is invalid. For more information, see [CacheBehaviors](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CacheBehaviors.html). \n To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty ``CacheBehaviors`` element.\n To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.\n  If your minimum TTL is greater than 0, CloudFront will cache content for at least the duration specified in the cache policy's minimum TTL, even if the ``Cache-Control: no-cache``, ``no-store``, or ``private`` directives are present in the origin headers.\n  For more information about cache behaviors, see [Cache Behavior Settings](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior) in the *Amazon CloudFront Developer Guide*.",
  identifier: "CacheBehavior_1",
});

interface DefaultCacheBehavior_1 {
  readonly AllowedMethods?: ReadonlyArray<string>;
  readonly CachePolicyId?: string;
  readonly CachedMethods?: ReadonlyArray<string>;
  readonly Compress?: boolean;
  readonly DefaultTTL?: number;
  readonly FieldLevelEncryptionId?: string;
  readonly ForwardedValues?: ForwardedValues;
  readonly FunctionAssociations?: ReadonlyArray<FunctionAssociation_2>;
  readonly GrpcConfig?: GrpcConfig;
  readonly LambdaFunctionAssociations?: ReadonlyArray<LambdaFunctionAssociation_2>;
  readonly MaxTTL?: number;
  readonly MinTTL?: number;
  readonly OriginRequestPolicyId?: string;
  readonly RealtimeLogConfigArn?: string;
  readonly ResponseHeadersPolicyId?: string;
  readonly SmoothStreaming?: boolean;
  readonly TargetOriginId: string;
  readonly TrustedKeyGroups?: ReadonlyArray<string>;
  readonly TrustedSigners?: ReadonlyArray<string>;
  readonly ViewerProtocolPolicy: string;
}

const DefaultCacheBehavior_1 = Schema.Struct({
  AllowedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:\n  +  CloudFront forwards only ``GET`` and ``HEAD`` requests.\n  +  CloudFront forwards only ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  +  CloudFront forwards ``GET, HEAD, OPTIONS, PUT, PATCH, POST``, and ``DELETE`` requests.\n  \n If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.",
    }),
  ),
  CachePolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n A ``DefaultCacheBehavior`` must include either a ``CachePolicyId`` or ``ForwardedValues``. We recommend that you use a ``CachePolicyId``.",
    }),
  ),
  CachedMethods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:\n  +  CloudFront caches responses to ``GET`` and ``HEAD`` requests.\n  +  CloudFront caches responses to ``GET``, ``HEAD``, and ``OPTIONS`` requests.\n  \n If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.",
    }),
  ),
  Compress: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify ``true``; if not, specify ``false``. For more information, see [Serving Compressed Files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  DefaultTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``DefaultTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  FieldLevelEncryptionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of ``ID`` for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.",
    }),
  ),
  ForwardedValues: Schema.optionalKey(ForwardedValues),
  FunctionAssociations: Schema.optionalKey(
    Schema.Array(FunctionAssociation_2).annotate({
      description:
        "A list of CloudFront functions that are associated with this cache behavior. Your functions must be published to the ``LIVE`` stage to associate them with a cache behavior.",
    }),
  ),
  GrpcConfig: Schema.optionalKey(GrpcConfig),
  LambdaFunctionAssociations: Schema.optionalKey(
    Schema.Array(LambdaFunctionAssociation_2).annotate({
      description:
        "A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.",
    }),
  ),
  MaxTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MaxTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as ``Cache-Control max-age``, ``Cache-Control s-maxage``, and ``Expires`` to objects. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  MinTTL: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  This field is deprecated. We recommend that you use the ``MinTTL`` field in a cache policy instead of this field. For more information, see [Creating cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy) or [Using the managed cache policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html) in the *Amazon CloudFront Developer Guide*.\n The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see [Managing How Long Content Stays in an Edge Cache (Expiration)](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.\n You must specify ``0`` for ``MinTTL`` if you configure CloudFront to forward all headers to your origin (under ``Headers``, if you specify ``1`` for ``Quantity`` and ``*`` for ``Name``).",
    }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
  ),
  OriginRequestPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see [Creating origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy) or [Using the managed origin request policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  RealtimeLogConfigArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see [Real-time logs](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ResponseHeadersPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for a response headers policy.",
    }),
  ),
  SmoothStreaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify ``true``; if not, specify ``false``. If you specify ``true`` for ``SmoothStreaming``, you can still distribute other content using this cache behavior if the content matches the value of ``PathPattern``.",
    }),
  ),
  TargetOriginId: Schema.String.annotate({
    description:
      "The value of ``ID`` for the origin that you want CloudFront to route requests to when they use the default cache behavior.",
  }),
  TrustedKeyGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of key groups that CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  TrustedSigners: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "We recommend using ``TrustedKeyGroups`` instead of ``TrustedSigners``.\n   This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A list of AWS-account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.\n When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer's AWS-account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see [Serving private content](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  ViewerProtocolPolicy: Schema.String.annotate({
    description:
      "The protocol that viewers can use to access the files in the origin specified by ``TargetOriginId`` when a request matches the path pattern in ``PathPattern``. You can specify the following options:\n  +  ``allow-all``: Viewers can use HTTP or HTTPS.\n  +  ``redirect-to-https``: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.\n  +  ``https-only``: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).\n  \n For more information about requiring the HTTPS protocol, see [Requiring HTTPS Between Viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html) in the *Amazon CloudFront Developer Guide*.\n  The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see [Managing Cache Expiration](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html) in the *Amazon CloudFront Developer Guide*.",
  }),
}).annotate({
  description:
    "A complex type that describes the default cache behavior if you don't specify a ``CacheBehavior`` element or if request URLs don't match any of the values of ``PathPattern`` in ``CacheBehavior`` elements. You must create exactly one default cache behavior.\n  If your minimum TTL is greater than 0, CloudFront will cache content for at least the duration specified in the cache policy's minimum TTL, even if the ``Cache-Control: no-cache``, ``no-store``, or ``private`` directives are present in the origin headers.",
  identifier: "DefaultCacheBehavior_1",
});

interface OriginGroup {
  readonly FailoverCriteria: OriginGroupFailoverCriteria;
  readonly Id: string;
  readonly Members: OriginGroupMembers;
  readonly SelectionCriteria?: OriginGroupSelectionCriteria;
}

const OriginGroup = Schema.Struct({
  FailoverCriteria: OriginGroupFailoverCriteria,
  Id: Schema.String.annotate({ description: "The origin group's ID." }),
  Members: OriginGroupMembers,
  SelectionCriteria: Schema.optionalKey(OriginGroupSelectionCriteria),
}).annotate({
  description:
    "An origin group includes two origins (a primary origin and a secondary origin to failover to) and a failover criteria that you specify. You create an origin group to support origin failover in CloudFront. When you create or update a distribution, you can specify the origin group instead of a single origin, and CloudFront will failover from the primary origin to the secondary origin under the failover conditions that you've chosen.\n Optionally, you can choose selection criteria for your origin group to specify how your origins are selected when your distribution routes viewer requests.",
  identifier: "OriginGroup",
});

interface Origin {
  readonly ConnectionAttempts?: number;
  readonly ConnectionTimeout?: number;
  readonly ResponseCompletionTimeout?: number;
  readonly CustomOriginConfig?: CustomOriginConfig;
  readonly DomainName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "domainname";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | string;
  readonly Id:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | string;
  readonly OriginAccessControlId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cloudfront";
        readonly resource: "originaccesscontrol";
      }>
    | string;
  readonly OriginCustomHeaders?: ReadonlyArray<OriginCustomHeader>;
  readonly OriginPath?: string;
  readonly OriginShield?: OriginShield;
  readonly S3OriginConfig?: S3OriginConfig;
  readonly VpcOriginConfig?: VpcOriginConfig;
}

const Origin = Schema.Struct({
  ConnectionAttempts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don't specify otherwise) is 3.\n For a custom origin (including an Amazon S3 bucket that's configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an [Origin Response Timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout).\n For more information, see [Origin Connection Attempts](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ConnectionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don't specify otherwise) is 10 seconds.\n For more information, see [Origin Connection Timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ResponseCompletionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time (in seconds) that a request from CloudFront to the origin can stay open and wait for a response. If the complete response isn't received from the origin by this time, CloudFront ends the connection.\n The value for ``ResponseCompletionTimeout`` must be equal to or greater than the value for ``OriginReadTimeout``. If you don't set a value for ``ResponseCompletionTimeout``, CloudFront doesn't enforce a maximum value.\n For more information, see [Response completion timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#response-completion-timeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  CustomOriginConfig: Schema.optionalKey(CustomOriginConfig),
  DomainName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("apigateway"),
          resource: Schema.Literal("domainname"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DomainName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["DNSName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The domain name for the origin.\n For more information, see [Origin Domain Name](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName) in the *Amazon CloudFront Developer Guide*.",
    }),
  ]),
  Id: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("elasticloadbalancingv2"),
          resource: Schema.Literal("loadbalancer"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["LoadBalancerArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "A unique identifier for the origin. This value must be unique within the distribution.\n Use this value to specify the ``TargetOriginId`` in a ``CacheBehavior`` or ``DefaultCacheBehavior``.",
    }),
  ]),
  OriginAccessControlId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("originaccesscontrol"),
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
          "The unique identifier of an origin access control for this origin.\n For more information, see [Restricting access to an Amazon S3 origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) in the *Amazon CloudFront Developer Guide*.",
      }),
    ]),
  ),
  OriginCustomHeaders: Schema.optionalKey(
    Schema.Array(OriginCustomHeader).annotate({
      description:
        "A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.\n For more information, see [Adding Custom Headers to Origin Requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  OriginPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.\n For more information, see [Origin Path](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  OriginShield: Schema.optionalKey(OriginShield),
  S3OriginConfig: Schema.optionalKey(S3OriginConfig),
  VpcOriginConfig: Schema.optionalKey(VpcOriginConfig),
}).annotate({
  description:
    "An origin.\n An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:\n  +  Use ``S3OriginConfig`` to specify an Amazon S3 bucket that is not configured with static website hosting.\n  +  Use ``VpcOriginConfig`` to specify a VPC origin.\n  +  Use ``CustomOriginConfig`` to specify all other kinds of origins, including:\n  +  An Amazon S3 bucket that is configured with static website hosting\n  +  An Elastic Load Balancing load balancer\n  +  An EMPlong endpoint\n  +  An EMSlong container\n  +  Any other HTTP server, running on an Amazon EC2 instance or any other kind of host\n  \n  \n For the current maximum number of origins that you can specify per distribution, see [General Quotas on Web Distributions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions) in the *Amazon CloudFront Developer Guide* (quotas were formerly referred to as limits).",
  identifier: "Origin",
});

interface Origin_1 {
  readonly ConnectionAttempts?: number;
  readonly ConnectionTimeout?: number;
  readonly ResponseCompletionTimeout?: number;
  readonly CustomOriginConfig?: CustomOriginConfig;
  readonly DomainName: string;
  readonly Id: string;
  readonly OriginAccessControlId?: string;
  readonly OriginCustomHeaders?: ReadonlyArray<OriginCustomHeader>;
  readonly OriginPath?: string;
  readonly OriginShield?: OriginShield;
  readonly S3OriginConfig?: S3OriginConfig;
  readonly VpcOriginConfig?: VpcOriginConfig;
}

const Origin_1 = Schema.Struct({
  ConnectionAttempts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don't specify otherwise) is 3.\n For a custom origin (including an Amazon S3 bucket that's configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an [Origin Response Timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout).\n For more information, see [Origin Connection Attempts](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ConnectionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don't specify otherwise) is 10 seconds.\n For more information, see [Origin Connection Timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  ResponseCompletionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time (in seconds) that a request from CloudFront to the origin can stay open and wait for a response. If the complete response isn't received from the origin by this time, CloudFront ends the connection.\n The value for ``ResponseCompletionTimeout`` must be equal to or greater than the value for ``OriginReadTimeout``. If you don't set a value for ``ResponseCompletionTimeout``, CloudFront doesn't enforce a maximum value.\n For more information, see [Response completion timeout](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html#response-completion-timeout) in the *Amazon CloudFront Developer Guide*.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  CustomOriginConfig: Schema.optionalKey(CustomOriginConfig),
  DomainName: Schema.String.annotate({
    description:
      "The domain name for the origin.\n For more information, see [Origin Domain Name](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName) in the *Amazon CloudFront Developer Guide*.",
  }),
  Id: Schema.String.annotate({
    description:
      "A unique identifier for the origin. This value must be unique within the distribution.\n Use this value to specify the ``TargetOriginId`` in a ``CacheBehavior`` or ``DefaultCacheBehavior``.",
  }),
  OriginAccessControlId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier of an origin access control for this origin.\n For more information, see [Restricting access to an Amazon S3 origin](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  OriginCustomHeaders: Schema.optionalKey(
    Schema.Array(OriginCustomHeader).annotate({
      description:
        "A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.\n For more information, see [Adding Custom Headers to Origin Requests](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  OriginPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.\n For more information, see [Origin Path](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  OriginShield: Schema.optionalKey(OriginShield),
  S3OriginConfig: Schema.optionalKey(S3OriginConfig),
  VpcOriginConfig: Schema.optionalKey(VpcOriginConfig),
}).annotate({
  description:
    "An origin.\n An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:\n  +  Use ``S3OriginConfig`` to specify an Amazon S3 bucket that is not configured with static website hosting.\n  +  Use ``VpcOriginConfig`` to specify a VPC origin.\n  +  Use ``CustomOriginConfig`` to specify all other kinds of origins, including:\n  +  An Amazon S3 bucket that is configured with static website hosting\n  +  An Elastic Load Balancing load balancer\n  +  An EMPlong endpoint\n  +  An EMSlong container\n  +  Any other HTTP server, running on an Amazon EC2 instance or any other kind of host\n  \n  \n For the current maximum number of origins that you can specify per distribution, see [General Quotas on Web Distributions](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions) in the *Amazon CloudFront Developer Guide* (quotas were formerly referred to as limits).",
  identifier: "Origin_1",
});

interface OriginGroups {
  readonly Items?: ReadonlyArray<OriginGroup>;
  readonly Quantity: number;
}

const OriginGroups = Schema.Struct({
  Items: Schema.optionalKey(
    Schema.Array(OriginGroup).annotate({
      description: "The items (origin groups) in a distribution.",
    }),
  ),
  Quantity: Schema.Number.annotate({
    description: "The number of origin groups.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    "A complex data type for the origin groups specified for a distribution.",
  identifier: "OriginGroups",
});

interface DistributionConfig {
  readonly Aliases?: ReadonlyArray<string>;
  readonly AnycastIpListId?: string;
  readonly CNAMEs?: ReadonlyArray<string>;
  readonly CacheBehaviors?: ReadonlyArray<CacheBehavior>;
  readonly Comment?: string;
  readonly ConnectionMode?: ConnectionMode;
  readonly ConnectionFunctionAssociation?: ConnectionFunctionAssociation;
  readonly ContinuousDeploymentPolicyId?: string;
  readonly CustomErrorResponses?: ReadonlyArray<CustomErrorResponse>;
  readonly CustomOrigin?: LegacyCustomOrigin;
  readonly DefaultCacheBehavior: DefaultCacheBehavior;
  readonly DefaultRootObject?: string;
  readonly Enabled: boolean;
  readonly HttpVersion?: string;
  readonly IPV6Enabled?: boolean;
  readonly Logging?: Logging;
  readonly OriginGroups?: OriginGroups;
  readonly Origins?: ReadonlyArray<Origin>;
  readonly PriceClass?: string;
  readonly Restrictions?: Restrictions;
  readonly S3Origin?: LegacyS3Origin;
  readonly Staging?: boolean;
  readonly TenantConfig?: {
    readonly ParameterDefinitions?: ReadonlyArray<ParameterDefinition>;
  };
  readonly CacheTagConfig?: CacheTagConfig;
  readonly ViewerMtlsConfig?: ViewerMtlsConfig;
  readonly ViewerCertificate?: ViewerCertificate;
  readonly WebACLId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "wafv2";
        readonly resource: "webacl";
      }>
    | string;
}

const DistributionConfig = Schema.Struct({
  Aliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.",
    }),
  ),
  AnycastIpListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "To use this field for a multi-tenant distribution, use a connection group instead. For more information, see [ConnectionGroup](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ConnectionGroup.html).\n  ID of the Anycast static IP list that is associated with the distribution.",
    }),
  ),
  CNAMEs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An alias for the CF distribution's domain name.\n  This property is legacy. We recommend that you use [Aliases](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-distributionconfig.html#cfn-cloudfront-distribution-distributionconfig-aliases) instead.",
    }),
  ),
  CacheBehaviors: Schema.optionalKey(
    Schema.Array(CacheBehavior).annotate({
      description:
        "A complex type that contains zero or more ``CacheBehavior`` elements.",
    }),
  ),
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the distribution. The comment cannot be longer than 128 characters.",
    }),
  ),
  ConnectionMode: Schema.optionalKey(ConnectionMode),
  ConnectionFunctionAssociation: Schema.optionalKey(
    ConnectionFunctionAssociation,
  ),
  ContinuousDeploymentPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  The identifier of a continuous deployment policy. For more information, see ``CreateContinuousDeploymentPolicy``.",
    }),
  ),
  CustomErrorResponses: Schema.optionalKey(
    Schema.Array(CustomErrorResponse).annotate({
      description:
        "A complex type that controls the following:\n  +  Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.\n  +  How long CloudFront caches HTTP status codes in the 4xx and 5xx range.\n  \n For more information about custom error pages, see [Customizing Error Responses](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  CustomOrigin: Schema.optionalKey(LegacyCustomOrigin),
  DefaultCacheBehavior: DefaultCacheBehavior,
  DefaultRootObject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When a viewer requests the root URL for your distribution, the default root object is the object that you want CloudFront to request from your origin. For example, if your root URL is ``https://www.example.com``, you can specify CloudFront to return the ``index.html`` file as the default root object. You can specify a default root object so that viewers see a specific file or object, instead of another object in your distribution (for example, ``https://www.example.com/product-description.html``). A default root object avoids exposing the contents of your distribution.\n You can specify the object name or a path to the object name (for example, ``index.html`` or ``exampleFolderName/index.html``). Your string can't begin with a forward slash (``/``). Only specify the object name or the path to the object.\n If you don't want to specify a default root object when you create a distribution, include an empty ``DefaultRootObject`` element.\n To delete the default root object from an existing distribution, update the distribution configuration and include an empty ``DefaultRootObject`` element.\n To replace the default root object, update the distribution configuration and specify the new object.\n For more information about the default root object, see [Specify a default root object](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  Enabled: Schema.Boolean.annotate({
    description:
      "From this field, you can enable or disable the selected distribution.",
  }),
  HttpVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "(Optional) Specify the HTTP version(s) that you want viewers to use to communicate with CF. The default value for new distributions is ``http1.1``.\n For viewers and CF to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).\n For viewers and CF to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CF supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see [Connection Migration](https://docs.aws.amazon.com/https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration) at RFC 9000. For more information about supported TLSv1.3 ciphers, see [Supported protocols and ciphers between viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html).",
    }),
  ),
  IPV6Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "To use this field for a multi-tenant distribution, use a connection group instead. For more information, see [ConnectionGroup](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ConnectionGroup.html).\n  If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify ``true``. If you specify ``false``, CloudFront responds to IPv6 DNS requests with the DNS response code ``NOERROR`` and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.\n In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the ``IpAddress`` parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see [Creating a Signed URL Using a Custom Policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html) in the *Amazon CloudFront Developer Guide*.\n If you're using an R53AWSIntlong alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:\n  +  You enable IPv6 for the distribution\n  +  You're using alternate domain names in the URLs for your objects\n  \n For more information, see [Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html) in the *Developer Guide*.\n If you created a CNAME resource record set, either with R53AWSIntlong or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.",
    }),
  ),
  Logging: Schema.optionalKey(Logging),
  OriginGroups: Schema.optionalKey(OriginGroups),
  Origins: Schema.optionalKey(
    Schema.Array(Origin).annotate({
      description:
        "A complex type that contains information about origins for this distribution.\n Specify a value for either the ``Origins`` or ``OriginGroups`` property.",
    }),
  ),
  PriceClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify ``PriceClass_All``, CloudFront responds to requests for your objects from all CloudFront edge locations.\n If you specify a price class other than ``PriceClass_All``, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.\n For more information about price classes, see [Choosing the Price Class for a CloudFront Distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html) in the *Amazon CloudFront Developer Guide*. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see [Amazon CloudFront Pricing](https://docs.aws.amazon.com/cloudfront/pricing/).",
    }),
  ),
  Restrictions: Schema.optionalKey(Restrictions),
  S3Origin: Schema.optionalKey(LegacyS3Origin),
  Staging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A Boolean that indicates whether this is a staging distribution. When this value is ``true``, this is a staging distribution. When this value is ``false``, this is not a staging distribution.",
    }),
  ),
  TenantConfig: Schema.optionalKey(
    Schema.Struct({
      ParameterDefinitions: Schema.optionalKey(
        Schema.Array(ParameterDefinition),
      ),
    }).annotate({
      description:
        "This field only supports multi-tenant distributions. You can't specify this field for standard distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A distribution tenant configuration.",
    }),
  ),
  CacheTagConfig: Schema.optionalKey(CacheTagConfig),
  ViewerMtlsConfig: Schema.optionalKey(ViewerMtlsConfig),
  ViewerCertificate: Schema.optionalKey(ViewerCertificate),
  WebACLId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("wafv2"),
            resource: Schema.Literal("webacl"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Multi-tenant distributions only support WAF V2 web ACLs.\n  A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example ``arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111``. To specify a web ACL created using WAF Classic, use the ACL ID, for example ``a1b2c3d4-5678-90ab-cdef-EXAMPLE11111``.\n WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the [Developer Guide](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html).",
      }),
    ]),
  ),
}).annotate({
  description: "A distribution configuration.",
  identifier: "DistributionConfig",
});

interface DistributionConfig_1 {
  readonly Aliases?: ReadonlyArray<string>;
  readonly AnycastIpListId?: string;
  readonly CNAMEs?: ReadonlyArray<string>;
  readonly CacheBehaviors?: ReadonlyArray<CacheBehavior_1>;
  readonly Comment?: string;
  readonly ConnectionMode?: ConnectionMode;
  readonly ConnectionFunctionAssociation?: ConnectionFunctionAssociation;
  readonly ContinuousDeploymentPolicyId?: string;
  readonly CustomErrorResponses?: ReadonlyArray<CustomErrorResponse>;
  readonly CustomOrigin?: LegacyCustomOrigin;
  readonly DefaultCacheBehavior: DefaultCacheBehavior_1;
  readonly DefaultRootObject?: string;
  readonly Enabled: boolean;
  readonly HttpVersion?: string;
  readonly IPV6Enabled?: boolean;
  readonly Logging?: Logging;
  readonly OriginGroups?: OriginGroups;
  readonly Origins?: ReadonlyArray<Origin_1>;
  readonly PriceClass?: string;
  readonly Restrictions?: Restrictions;
  readonly S3Origin?: LegacyS3Origin;
  readonly Staging?: boolean;
  readonly TenantConfig?: {
    readonly ParameterDefinitions?: ReadonlyArray<ParameterDefinition>;
  };
  readonly CacheTagConfig?: CacheTagConfig;
  readonly ViewerMtlsConfig?: ViewerMtlsConfig;
  readonly ViewerCertificate?: ViewerCertificate;
  readonly WebACLId?: string;
}

const DistributionConfig_1 = Schema.Struct({
  Aliases: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.",
    }),
  ),
  AnycastIpListId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "To use this field for a multi-tenant distribution, use a connection group instead. For more information, see [ConnectionGroup](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ConnectionGroup.html).\n  ID of the Anycast static IP list that is associated with the distribution.",
    }),
  ),
  CNAMEs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "An alias for the CF distribution's domain name.\n  This property is legacy. We recommend that you use [Aliases](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-cloudfront-distribution-distributionconfig.html#cfn-cloudfront-distribution-distributionconfig-aliases) instead.",
    }),
  ),
  CacheBehaviors: Schema.optionalKey(
    Schema.Array(CacheBehavior_1).annotate({
      description:
        "A complex type that contains zero or more ``CacheBehavior`` elements.",
    }),
  ),
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the distribution. The comment cannot be longer than 128 characters.",
    }),
  ),
  ConnectionMode: Schema.optionalKey(ConnectionMode),
  ConnectionFunctionAssociation: Schema.optionalKey(
    ConnectionFunctionAssociation,
  ),
  ContinuousDeploymentPolicyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  The identifier of a continuous deployment policy. For more information, see ``CreateContinuousDeploymentPolicy``.",
    }),
  ),
  CustomErrorResponses: Schema.optionalKey(
    Schema.Array(CustomErrorResponse).annotate({
      description:
        "A complex type that controls the following:\n  +  Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.\n  +  How long CloudFront caches HTTP status codes in the 4xx and 5xx range.\n  \n For more information about custom error pages, see [Customizing Error Responses](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  CustomOrigin: Schema.optionalKey(LegacyCustomOrigin),
  DefaultCacheBehavior: DefaultCacheBehavior_1,
  DefaultRootObject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "When a viewer requests the root URL for your distribution, the default root object is the object that you want CloudFront to request from your origin. For example, if your root URL is ``https://www.example.com``, you can specify CloudFront to return the ``index.html`` file as the default root object. You can specify a default root object so that viewers see a specific file or object, instead of another object in your distribution (for example, ``https://www.example.com/product-description.html``). A default root object avoids exposing the contents of your distribution.\n You can specify the object name or a path to the object name (for example, ``index.html`` or ``exampleFolderName/index.html``). Your string can't begin with a forward slash (``/``). Only specify the object name or the path to the object.\n If you don't want to specify a default root object when you create a distribution, include an empty ``DefaultRootObject`` element.\n To delete the default root object from an existing distribution, update the distribution configuration and include an empty ``DefaultRootObject`` element.\n To replace the default root object, update the distribution configuration and specify the new object.\n For more information about the default root object, see [Specify a default root object](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html) in the *Amazon CloudFront Developer Guide*.",
    }),
  ),
  Enabled: Schema.Boolean.annotate({
    description:
      "From this field, you can enable or disable the selected distribution.",
  }),
  HttpVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "(Optional) Specify the HTTP version(s) that you want viewers to use to communicate with CF. The default value for new distributions is ``http1.1``.\n For viewers and CF to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).\n For viewers and CF to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CF supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see [Connection Migration](https://docs.aws.amazon.com/https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration) at RFC 9000. For more information about supported TLSv1.3 ciphers, see [Supported protocols and ciphers between viewers and CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html).",
    }),
  ),
  IPV6Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "To use this field for a multi-tenant distribution, use a connection group instead. For more information, see [ConnectionGroup](https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_ConnectionGroup.html).\n  If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify ``true``. If you specify ``false``, CloudFront responds to IPv6 DNS requests with the DNS response code ``NOERROR`` and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.\n In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the ``IpAddress`` parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see [Creating a Signed URL Using a Custom Policy](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html) in the *Amazon CloudFront Developer Guide*.\n If you're using an R53AWSIntlong alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:\n  +  You enable IPv6 for the distribution\n  +  You're using alternate domain names in the URLs for your objects\n  \n For more information, see [Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html) in the *Developer Guide*.\n If you created a CNAME resource record set, either with R53AWSIntlong or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.",
    }),
  ),
  Logging: Schema.optionalKey(Logging),
  OriginGroups: Schema.optionalKey(OriginGroups),
  Origins: Schema.optionalKey(
    Schema.Array(Origin_1).annotate({
      description:
        "A complex type that contains information about origins for this distribution.\n Specify a value for either the ``Origins`` or ``OriginGroups`` property.",
    }),
  ),
  PriceClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify ``PriceClass_All``, CloudFront responds to requests for your objects from all CloudFront edge locations.\n If you specify a price class other than ``PriceClass_All``, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.\n For more information about price classes, see [Choosing the Price Class for a CloudFront Distribution](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html) in the *Amazon CloudFront Developer Guide*. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see [Amazon CloudFront Pricing](https://docs.aws.amazon.com/cloudfront/pricing/).",
    }),
  ),
  Restrictions: Schema.optionalKey(Restrictions),
  S3Origin: Schema.optionalKey(LegacyS3Origin),
  Staging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This field only supports standard distributions. You can't specify this field for multi-tenant distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A Boolean that indicates whether this is a staging distribution. When this value is ``true``, this is a staging distribution. When this value is ``false``, this is not a staging distribution.",
    }),
  ),
  TenantConfig: Schema.optionalKey(
    Schema.Struct({
      ParameterDefinitions: Schema.optionalKey(
        Schema.Array(ParameterDefinition),
      ),
    }).annotate({
      description:
        "This field only supports multi-tenant distributions. You can't specify this field for standard distributions. For more information, see [Unsupported features for SaaS Manager for Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-config-options.html#unsupported-saas) in the *Amazon CloudFront Developer Guide*.\n  A distribution tenant configuration.",
    }),
  ),
  CacheTagConfig: Schema.optionalKey(CacheTagConfig),
  ViewerMtlsConfig: Schema.optionalKey(ViewerMtlsConfig),
  ViewerCertificate: Schema.optionalKey(ViewerCertificate),
  WebACLId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Multi-tenant distributions only support WAF V2 web ACLs.\n  A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example ``arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111``. To specify a web ACL created using WAF Classic, use the ACL ID, for example ``a1b2c3d4-5678-90ab-cdef-EXAMPLE11111``.\n WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the [Developer Guide](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html).",
    }),
  ),
}).annotate({
  description: "A distribution configuration.",
  identifier: "DistributionConfig_1",
});

export interface AWSDistributionProps {
  readonly DistributionConfig: DistributionConfig;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSDistributionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "distribution",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSDistributionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DistributionConfig: DistributionConfig,
    Tags: Schema.optionalKey(
      Schema.Array(Tag).annotate({
        description:
          "A complex type that contains zero or more ``Tag`` elements.",
      }),
    ),
  }),
  AWSDistributionResourceSchema,
);

export interface AWSDistributionOutputs {
  readonly Id?: string;
  readonly DomainName?: string;
}

export const AWSDistributionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DomainName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export interface AWSDistributionRequest {
  readonly DistributionConfig: DistributionConfig_1;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSDistributionRequestSchema = Schema.Struct({
  DistributionConfig: DistributionConfig_1,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A complex type that contains zero or more ``Tag`` elements.",
    }),
  ),
});

/**
 * The AWSDistributionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDistributionRelationshipIssues = [
  {
    propertyPath: ["DistributionConfig", "Logging", "Bucket"],
    sourceType: "AWS::S3::Bucket",
    sourceProperties: [["RegionalDomainName"], ["DomainName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
  {
    propertyPath: ["DistributionConfig", "Origins", "*", "DomainName"],
    sourceType: "AWS::S3::Bucket",
    sourceProperties: [["RegionalDomainName"], ["DomainName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

export const AWSDistributionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudfront"),
  resource: Schema.Literal("distribution"),
});

/**
 * The AWSDistributionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSDistributionResource<
  Props = AWSDistributionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudfront";
  readonly resource: "distribution";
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
        resource: "distribution",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSDistributionOutputs>["Id"] {
    const value: Required<AWSDistributionOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSDistributionOutputsSchema.fields.Id),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DomainName(): Required<AWSDistributionOutputs>["DomainName"] {
    const value: Required<AWSDistributionOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        Schema.requiredKey(AWSDistributionOutputsSchema.fields.DomainName),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSDistributionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDistributionResource<Props> {
  const resource: AWSDistributionResource<Props> =
    new AWSDistributionResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSDistribution resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDistribution = Effect.fn("AWSDistribution")(function* (input: {
  logicalId: string;
  props: AWSDistributionProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSDistributionPropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSDistributionResourceTypeSchema, {
    propsSchema: AWSDistributionPropsSchema,
    requestSchema: AWSDistributionRequestSchema,
    outputsSchema: AWSDistributionOutputsSchema,
    props,
  });

  const resource: AWSDistributionResource = createAWSDistributionDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
