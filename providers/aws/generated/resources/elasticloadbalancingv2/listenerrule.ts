// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const FixedResponseConfig = Schema.Struct({
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The content type.\n Valid Values: text/plain | text/css | text/html | application/javascript | application/json",
    }),
  ),
  StatusCode: Schema.String.annotate({
    description: "The HTTP response code (2XX, 4XX, or 5XX).",
  }),
  MessageBody: Schema.optionalKey(
    Schema.String.annotate({ description: "The message." }),
  ),
}).annotate({
  description:
    "Specifies information required when returning a custom HTTP response.",
  identifier: "FixedResponseConfig",
});

const AuthenticateCognitoConfig = Schema.Struct({
  OnUnauthenticatedRequest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
    }),
  ),
  UserPoolClientId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cognito"),
          resource: Schema.Literal("userpoolclient"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["ClientId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description: "The ID of the Amazon Cognito user pool client.",
    }),
  ]),
  UserPoolDomain: Schema.String.annotate({
    description:
      "The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.",
  }),
  SessionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
    }).check(Schema.isInt()),
  ),
  Scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The set of user claims to be requested from the IdP. The default is ``openid``.\n To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
    }),
  ),
  SessionCookieName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
    }),
  ),
  UserPoolArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cognito"),
          resource: Schema.Literal("userpool"),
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
        "The Amazon Resource Name (ARN) of the Amazon Cognito user pool.",
    }),
  ]),
  AuthenticationRequestExtraParams: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
    }),
  ),
}).annotate({
  description:
    "Specifies information required when integrating with Amazon Cognito to authenticate users.",
  identifier: "AuthenticateCognitoConfig",
});

const RedirectConfig = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The absolute path, starting with the leading "/". This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.',
    }),
  ),
  Query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading "?", as it is automatically added. You can specify any of the reserved keywords.',
    }),
  ),
  Port: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The port. You can specify a value from 1 to 65535 or #{port}.",
    }),
  ),
  Host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The hostname. This component is not percent-encoded. The hostname can contain #{host}.",
    }),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You can't redirect HTTPS to HTTP.",
    }),
  ),
  StatusCode: Schema.String.annotate({
    description:
      "The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).",
  }),
}).annotate({
  description:
    'Information about a redirect action.\n A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.\n You can reuse URI components using the following reserved keywords:\n  +  #{protocol}\n  +  #{host}\n  +  #{port}\n  +  #{path} (the leading "/" is removed)\n  +  #{query}\n  \n For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&value=xyz".',
  identifier: "RedirectConfig",
});

const TargetGroupStickinessConfig = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether target group stickiness is enabled.",
    }),
  ),
  DurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "[Application Load Balancers] The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days). You must specify this value when enabling target group stickiness.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Information about the target group stickiness for a rule.",
  identifier: "TargetGroupStickinessConfig",
});

const TargetGroupTuple = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticloadbalancingv2"),
            resource: Schema.Literal("targetgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TargetGroupArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the target group.",
      }),
    ]),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The weight. The range is 0 to 999.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Information about how traffic will be distributed between multiple target groups in a forward rule.",
  identifier: "TargetGroupTuple",
});

const ForwardConfig = Schema.Struct({
  TargetGroupStickinessConfig: Schema.optionalKey(TargetGroupStickinessConfig),
  TargetGroups: Schema.optionalKey(
    Schema.Array(TargetGroupTuple)
      .annotate({
        description:
          "Information about how traffic will be distributed between multiple target groups in a forward rule.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Information for creating an action that distributes requests among multiple target groups. Specify only when ``Type`` is ``forward``.\n If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``.",
  identifier: "ForwardConfig",
});

const AuthenticateOidcConfig = Schema.Union([
  Schema.Struct({
    ClientSecret: Schema.String.annotate({
      description:
        "The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set ``UseExistingClientSecret`` to true.",
    }),
    OnUnauthenticatedRequest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
      }),
    ),
    TokenEndpoint: Schema.String.annotate({
      description:
        "The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }).check(Schema.isInt()),
    ),
    Scope: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The set of user claims to be requested from the IdP. The default is ``openid``.\n To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
      }),
    ),
    Issuer: Schema.String.annotate({
      description:
        "The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    UserInfoEndpoint: Schema.String.annotate({
      description:
        "The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    ClientId: Schema.String.annotate({
      description: "The OAuth 2.0 client identifier.",
    }),
    AuthorizationEndpoint: Schema.String.annotate({
      description:
        "The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionCookieName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
      }),
    ),
    UseExistingClientSecret: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
      }),
    ),
    AuthenticationRequestExtraParams: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
      }),
    ),
  }).annotate({
    description:
      "Specifies information required using an identity provide (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.",
  }),
  Schema.Struct({
    UseExistingClientSecret: Schema.Boolean.annotate({
      description:
        "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
    }),
    OnUnauthenticatedRequest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
      }),
    ),
    TokenEndpoint: Schema.String.annotate({
      description:
        "The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }).check(Schema.isInt()),
    ),
    Scope: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The set of user claims to be requested from the IdP. The default is ``openid``.\n To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
      }),
    ),
    Issuer: Schema.String.annotate({
      description:
        "The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    ClientSecret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set ``UseExistingClientSecret`` to true.",
      }),
    ),
    UserInfoEndpoint: Schema.String.annotate({
      description:
        "The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    ClientId: Schema.String.annotate({
      description: "The OAuth 2.0 client identifier.",
    }),
    AuthorizationEndpoint: Schema.String.annotate({
      description:
        "The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionCookieName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
      }),
    ),
    AuthenticationRequestExtraParams: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
      }),
    ),
  }).annotate({
    description:
      "Specifies information required using an identity provide (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.",
  }),
]).annotate({ identifier: "AuthenticateOidcConfig" });

const JwtValidationActionAdditionalClaim = Schema.Struct({
  Format: Schema.String.annotate({
    description: "The format of the claim value.",
  }),
  Name: Schema.String.annotate({
    description:
      "The name of the claim. You can't specify ``exp``, ``iss``, ``nbf``, or ``iat`` because we validate them by default.",
  }),
  Values: Schema.Array(Schema.String)
    .annotate({
      description:
        "The claim value. The maximum size of the list is 10. Each value can be up to 256 characters in length. If the format is ``space-separated-values``, the values can't include spaces.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description: "Information about an additional claim to validate.",
  identifier: "JwtValidationActionAdditionalClaim",
});

const JwtValidationConfig = Schema.Struct({
  JwksEndpoint: Schema.String.annotate({ description: "" }),
  Issuer: Schema.String.annotate({ description: "" }),
  AdditionalClaims: Schema.optionalKey(
    Schema.Array(JwtValidationActionAdditionalClaim)
      .annotate({ description: "" })
      .check(Schema.isUnique()),
  ),
}).annotate({ description: "", identifier: "JwtValidationConfig" });

const Action = Schema.Struct({
  Order: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.",
    }).check(Schema.isInt()),
  ),
  TargetGroupArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticloadbalancingv2"),
            resource: Schema.Literal("targetgroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TargetGroupArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the target group. Specify only when ``Type`` is ``forward`` and you want to route to a single target group. To route to multiple target groups, you must use ``ForwardConfig`` instead.",
      }),
    ]),
  ),
  FixedResponseConfig: Schema.optionalKey(FixedResponseConfig),
  AuthenticateCognitoConfig: Schema.optionalKey(AuthenticateCognitoConfig),
  Type: Schema.String.annotate({ description: "The type of action." }),
  RedirectConfig: Schema.optionalKey(RedirectConfig),
  ForwardConfig: Schema.optionalKey(ForwardConfig),
  AuthenticateOidcConfig: Schema.optionalKey(AuthenticateOidcConfig),
  JwtValidationConfig: Schema.optionalKey(JwtValidationConfig),
}).annotate({
  description: "Specifies an action for a listener rule.",
  identifier: "Action",
});

const ListOfStrings = Schema.Array(Schema.String).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "ListOfStrings",
  }),
);

const HttpRequestMethodConfig = Schema.Struct({
  Values: Schema.optionalKey(ListOfStrings),
}).annotate({
  description:
    "Information about an HTTP method condition.\n HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the [HTTP Method Registry](https://docs.aws.amazon.com/https://www.iana.org/assignments/http-methods/http-methods.xhtml). You can also define custom HTTP methods.",
  identifier: "HttpRequestMethodConfig",
});

const PathPatternConfig = Schema.Struct({
  RegexValues: Schema.optionalKey(ListOfStrings),
  Values: Schema.optionalKey(ListOfStrings),
}).annotate({
  description: "Information about a path pattern condition.",
  identifier: "PathPatternConfig",
});

const HttpHeaderConfig = Schema.Struct({
  RegexValues: Schema.optionalKey(ListOfStrings),
  Values: Schema.optionalKey(ListOfStrings),
  HttpHeaderName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.",
    }),
  ),
}).annotate({
  description:
    "Information about an HTTP header condition.\n There is a set of standard HTTP header fields. You can also define custom HTTP header fields.",
  identifier: "HttpHeaderConfig",
});

const SourceIpConfig = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.\n If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Information about a source IP condition.\n You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.",
  identifier: "SourceIpConfig",
});

const HostHeaderConfig = Schema.Struct({
  RegexValues: Schema.optionalKey(ListOfStrings),
  Values: Schema.optionalKey(ListOfStrings),
}).annotate({
  description: "Information about a host header condition.",
  identifier: "HostHeaderConfig",
});

const QueryStringKeyValue = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value." }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({ description: "The key. You can omit the key." }),
  ),
}).annotate({
  description: "Information about a key/value pair.",
  identifier: "QueryStringKeyValue",
});

const QueryStringConfig = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(QueryStringKeyValue)
      .annotate({
        description:
          "The key/value pairs or values to find in the query string. The maximum length of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in ``Values`` using a '\\' character.\n If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Information about a query string condition.\n The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.",
  identifier: "QueryStringConfig",
});

const RuleCondition = Schema.Struct({
  Field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field in the HTTP request. The following are the possible values:\n  +   ``http-header`` \n  +   ``http-request-method`` \n  +   ``host-header`` \n  +   ``path-pattern`` \n  +   ``query-string`` \n  +   ``source-ip``",
    }),
  ),
  RegexValues: Schema.optionalKey(ListOfStrings),
  Values: Schema.optionalKey(ListOfStrings),
  HttpRequestMethodConfig: Schema.optionalKey(HttpRequestMethodConfig),
  PathPatternConfig: Schema.optionalKey(PathPatternConfig),
  HttpHeaderConfig: Schema.optionalKey(HttpHeaderConfig),
  SourceIpConfig: Schema.optionalKey(SourceIpConfig),
  HostHeaderConfig: Schema.optionalKey(HostHeaderConfig),
  QueryStringConfig: Schema.optionalKey(QueryStringConfig),
}).annotate({
  description: "Specifies a condition for a listener rule.",
  identifier: "RuleCondition",
});

const ResourceInputItems = Schema.Array(RuleCondition)
  .annotate({
    description:
      "The conditions.\n The rule can optionally include up to one of each of the following conditions: ``http-request-method``, ``host-header``, ``path-pattern``, and ``source-ip``. A rule can also optionally include one or more of each of the following conditions: ``http-header`` and ``query-string``.",
  })
  .check(Schema.isUnique());

const RewriteConfig = Schema.Struct({
  Regex: Schema.String.annotate({
    description:
      "The regular expression to match in the input string. The maximum length of the string is 1,024 characters.",
  }),
  Replace: Schema.String.annotate({
    description:
      "The replacement string to use when rewriting the matched input. The maximum length of the string is 1,024 characters. You can specify capture groups in the regular expression (for example, $1 and $2).",
  }),
}).annotate({
  description:
    "Information about a rewrite transform. This transform matches a pattern and replaces it with the specified string.",
  identifier: "RewriteConfig",
});

const RewriteConfigList = Schema.Array(RewriteConfig).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "RewriteConfigList",
  }),
);

const RewriteConfigObject = Schema.Struct({
  Rewrites: RewriteConfigList,
}).annotate({ description: "", identifier: "RewriteConfigObject" });

const Transform = Schema.Union(
  [
    Schema.Struct({
      HostHeaderRewriteConfig: RewriteConfigObject,
      Type: Schema.String.annotate({ description: "" }),
      UrlRewriteConfig: Schema.optionalKey(RewriteConfigObject),
    }).annotate({ description: "" }),
    Schema.Struct({
      UrlRewriteConfig: RewriteConfigObject,
      Type: Schema.String.annotate({ description: "" }),
      HostHeaderRewriteConfig: Schema.optionalKey(RewriteConfigObject),
    }).annotate({ description: "" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Transform" });

const ResourceInputItems_1 = Schema.Array(Transform)
  .annotate({ description: "" })
  .check(Schema.isUnique());

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ description: "", identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag).annotate({ description: "" });

const AuthenticateCognitoConfig_1 = Schema.Struct({
  OnUnauthenticatedRequest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
    }),
  ),
  UserPoolClientId: Schema.String.annotate({
    description: "The ID of the Amazon Cognito user pool client.",
  }),
  UserPoolDomain: Schema.String.annotate({
    description:
      "The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.",
  }),
  SessionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
    }).check(Schema.isInt()),
  ),
  Scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The set of user claims to be requested from the IdP. The default is ``openid``.\n To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
    }),
  ),
  SessionCookieName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
    }),
  ),
  UserPoolArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Amazon Cognito user pool.",
  }),
  AuthenticationRequestExtraParams: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
    }),
  ),
}).annotate({
  description:
    "Specifies information required when integrating with Amazon Cognito to authenticate users.",
  identifier: "AuthenticateCognitoConfig_1",
});

const TargetGroupTuple_1 = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the target group.",
    }),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The weight. The range is 0 to 999.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Information about how traffic will be distributed between multiple target groups in a forward rule.",
  identifier: "TargetGroupTuple_1",
});

const ForwardConfig_1 = Schema.Struct({
  TargetGroupStickinessConfig: Schema.optionalKey(TargetGroupStickinessConfig),
  TargetGroups: Schema.optionalKey(
    Schema.Array(TargetGroupTuple_1)
      .annotate({
        description:
          "Information about how traffic will be distributed between multiple target groups in a forward rule.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "Information for creating an action that distributes requests among multiple target groups. Specify only when ``Type`` is ``forward``.\n If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``.",
  identifier: "ForwardConfig_1",
});

const AuthenticateOidcConfig_1 = Schema.Union([
  Schema.Struct({
    ClientSecret: Schema.String.annotate({
      description:
        "The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set ``UseExistingClientSecret`` to true.",
    }),
    OnUnauthenticatedRequest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
      }),
    ),
    TokenEndpoint: Schema.String.annotate({
      description:
        "The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }).check(Schema.isInt()),
    ),
    Scope: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The set of user claims to be requested from the IdP. The default is ``openid``.\n To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
      }),
    ),
    Issuer: Schema.String.annotate({
      description:
        "The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    UserInfoEndpoint: Schema.String.annotate({
      description:
        "The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    ClientId: Schema.String.annotate({
      description: "The OAuth 2.0 client identifier.",
    }),
    AuthorizationEndpoint: Schema.String.annotate({
      description:
        "The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionCookieName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
      }),
    ),
    UseExistingClientSecret: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
      }),
    ),
    AuthenticationRequestExtraParams: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.String,
      ).annotate({
        description:
          "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
      }),
    ),
  }).annotate({
    description:
      "Specifies information required using an identity provide (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.",
  }),
  Schema.Struct({
    UseExistingClientSecret: Schema.Boolean.annotate({
      description:
        "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
    }),
    OnUnauthenticatedRequest: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
      }),
    ),
    TokenEndpoint: Schema.String.annotate({
      description:
        "The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }).check(Schema.isInt()),
    ),
    Scope: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The set of user claims to be requested from the IdP. The default is ``openid``.\n To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
      }),
    ),
    Issuer: Schema.String.annotate({
      description:
        "The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    ClientSecret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set ``UseExistingClientSecret`` to true.",
      }),
    ),
    UserInfoEndpoint: Schema.String.annotate({
      description:
        "The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    ClientId: Schema.String.annotate({
      description: "The OAuth 2.0 client identifier.",
    }),
    AuthorizationEndpoint: Schema.String.annotate({
      description:
        "The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
    }),
    SessionCookieName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
      }),
    ),
    AuthenticationRequestExtraParams: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.String,
      ).annotate({
        description:
          "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
      }),
    ),
  }).annotate({
    description:
      "Specifies information required using an identity provide (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.",
  }),
]).annotate({ identifier: "AuthenticateOidcConfig_1" });

const Action_1 = Schema.Struct({
  Order: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.",
    }).check(Schema.isInt()),
  ),
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the target group. Specify only when ``Type`` is ``forward`` and you want to route to a single target group. To route to multiple target groups, you must use ``ForwardConfig`` instead.",
    }),
  ),
  FixedResponseConfig: Schema.optionalKey(FixedResponseConfig),
  AuthenticateCognitoConfig: Schema.optionalKey(AuthenticateCognitoConfig_1),
  Type: Schema.String.annotate({ description: "The type of action." }),
  RedirectConfig: Schema.optionalKey(RedirectConfig),
  ForwardConfig: Schema.optionalKey(ForwardConfig_1),
  AuthenticateOidcConfig: Schema.optionalKey(AuthenticateOidcConfig_1),
  JwtValidationConfig: Schema.optionalKey(JwtValidationConfig),
}).annotate({
  description: "Specifies an action for a listener rule.",
  identifier: "Action_1",
});

export type AWSListenerRuleProps = typeof AWSListenerRulePropsSchema.Type;

export const AWSListenerRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticloadbalancingv2",
    resource: "listenerrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ListenerArn"]],
    },
    primaryIdentifier: ["/properties/RuleArn"],
  });

export const AWSListenerRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ListenerArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("elasticloadbalancingv2"),
              resource: Schema.Literal("listener"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ListenerArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The Amazon Resource Name (ARN) of the listener.",
        }),
      ]),
    ),
    Actions: Schema.Array(Action)
      .annotate({
        description:
          "The actions.\n The rule must include exactly one of the following types of actions: ``forward``, ``fixed-response``, or ``redirect``, and it must be the last action to be performed. If the rule is for an HTTPS listener, it can also optionally include an authentication action.",
      })
      .check(Schema.isUnique()),
    Priority: Schema.Number.annotate({
      description:
        "The rule priority. A listener can't have multiple rules with the same priority.\n If you try to reorder rules by updating their priorities, do not specify a new priority if an existing rule already uses this priority, as this can cause an error. If you need to reuse a priority with a different rule, you must remove it as a priority first, and then specify it in a subsequent update.",
    }).check(Schema.isInt()),
    Conditions: ResourceInputItems,
    Transforms: Schema.optionalKey(ResourceInputItems_1),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSListenerRuleResourceSchema,
);

export type AWSListenerRuleOutputs = typeof AWSListenerRuleOutputsSchema.Type;

export const AWSListenerRuleOutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  IsDefault: Schema.optionalKey(Schema.Boolean.annotate({ description: "" })),
});

export type AWSListenerRuleRequest = typeof AWSListenerRuleRequestSchema.Type;

export const AWSListenerRuleRequestSchema = Schema.Struct({
  ListenerArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the listener.",
    }),
  ),
  Actions: Schema.Array(Action_1)
    .annotate({
      description:
        "The actions.\n The rule must include exactly one of the following types of actions: ``forward``, ``fixed-response``, or ``redirect``, and it must be the last action to be performed. If the rule is for an HTTPS listener, it can also optionally include an authentication action.",
    })
    .check(Schema.isUnique()),
  Priority: Schema.Number.annotate({
    description:
      "The rule priority. A listener can't have multiple rules with the same priority.\n If you try to reorder rules by updating their priorities, do not specify a new priority if an existing rule already uses this priority, as this can cause an error. If you need to reuse a priority with a different rule, you must remove it as a priority first, and then specify it in a subsequent update.",
  }).check(Schema.isInt()),
  Conditions: ResourceInputItems,
  Transforms: Schema.optionalKey(ResourceInputItems_1),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

export const AWSListenerRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("elasticloadbalancingv2"),
  resource: Schema.Literal("listenerrule"),
});

/**
 * The AWSListenerRuleResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSListenerRuleResource<
  Props = AWSListenerRuleProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "elasticloadbalancingv2";
  readonly resource: "listenerrule";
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
        service: "elasticloadbalancingv2",
        resource: "listenerrule",
      },
    });
  }
  /**
   * The RuleArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RuleArn(): Required<AWSListenerRuleOutputs>["RuleArn"] {
    const value: Required<AWSListenerRuleOutputs>["RuleArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RuleArn",
        Schema.requiredKey(AWSListenerRuleOutputsSchema.fields.RuleArn),
      );
    return value;
  }
  /**
   * The IsDefault getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get IsDefault(): Required<AWSListenerRuleOutputs>["IsDefault"] {
    const value: Required<AWSListenerRuleOutputs>["IsDefault"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "IsDefault",
        Schema.requiredKey(AWSListenerRuleOutputsSchema.fields.IsDefault),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSListenerRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSListenerRuleOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSListenerRuleDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSListenerRuleDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListenerRuleResource<Props> {
  const resource: AWSListenerRuleResource<Props> =
    new AWSListenerRuleResource<Props>(key, props, binding);
  return resource;
}

export const AWSListenerRule = Effect.fn("AWSListenerRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSListenerRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSListenerRulePropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSListenerRuleResourceTypeSchema, {
    propsSchema: AWSListenerRulePropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSListenerRuleRequestSchema,
    outputsSchema: AWSListenerRuleOutputsSchema,
    props,
  });
  const resource: AWSListenerRuleResource = createAWSListenerRuleDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
