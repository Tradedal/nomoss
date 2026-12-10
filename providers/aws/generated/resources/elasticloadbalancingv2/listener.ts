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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);
interface MutualAuthentication {
  readonly IgnoreClientCertificateExpiry?: boolean;
  readonly Mode?: string;
  readonly TrustStoreArn?: string;
  readonly AdvertiseTrustStoreCaNames?: string;
}
const MutualAuthentication = Schema.Struct({
  IgnoreClientCertificateExpiry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether expired client certificates are ignored.",
    }),
  ),
  Mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The client certificate handling method. Options are ``off``, ``passthrough`` or ``verify``. The default value on initial resource creation is ``off``. After mutual authentication is turned on, you must explicitly set the ``Mode`` to ``off`` to turn it off; removing the property from your template will not turn it off.",
    }),
  ),
  TrustStoreArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the trust store.",
    }),
  ),
  AdvertiseTrustStoreCaNames: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Indicates whether trust store CA certificate names are advertised.",
    }),
  ),
}).annotate({
  description: "The mutual authentication configuration information.",
  identifier: "MutualAuthentication",
});
interface ListenerAttribute {
  readonly Value?: string;
  readonly Key?: string;
}
const ListenerAttribute = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the attribute." }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the attribute.\n The following attribute is supported by Network Load Balancers, and Gateway Load Balancers.\n  +  ``tcp.idle_timeout.seconds`` - The tcp idle timeout value, in seconds. The valid range is 60-6000 seconds. The default is 350 seconds.\n  \n The following attributes are only supported by Application Load Balancers.\n  +  ``routing.http.request.x_amzn_mtls_clientcert_serial_number.header_name`` - Enables you to modify the header name of the *X-Amzn-Mtls-Clientcert-Serial-Number* HTTP request header.\n  +  ``routing.http.request.x_amzn_mtls_clientcert_issuer.header_name`` - Enables you to modify the header name of the *X-Amzn-Mtls-Clientcert-Issuer* HTTP request header.\n  +  ``routing.http.request.x_amzn_mtls_clientcert_subject.header_name`` - Enables you to modify the header name of the *X-Amzn-Mtls-Clientcert-Subject* HTTP request header.\n  +  ``routing.http.request.x_amzn_mtls_clientcert_validity.header_name`` - Enables you to modify the header name of the *X-Amzn-Mtls-Clientcert-Validity* HTTP request header.\n  +  ``routing.http.request.x_amzn_mtls_clientcert_leaf.header_name`` - Enables you to modify the header name of the *X-Amzn-Mtls-Clientcert-Leaf* HTTP request header.\n  +  ``routing.http.request.x_amzn_mtls_clientcert.header_name`` - Enables you to modify the header name of the *X-Amzn-Mtls-Clientcert* HTTP request header.\n  +  ``routing.http.request.x_amzn_tls_version.header_name`` - Enables you to modify the header name of the *X-Amzn-Tls-Version* HTTP request header.\n  +  ``routing.http.request.x_amzn_tls_cipher_suite.header_name`` - Enables you to modify the header name of the *X-Amzn-Tls-Cipher-Suite* HTTP request header.\n  +  ``routing.http.response.server.enabled`` - Enables you to allow or remove the HTTP response server header.\n  +  ``routing.http.response.strict_transport_security.header_value`` - Informs browsers that the site should only be accessed using HTTPS, and that any future attempts to access it using HTTP should automatically be converted to HTTPS.\n  +  ``routing.http.response.access_control_allow_origin.header_value`` - Specifies which origins are allowed to access the server.\n  +  ``routing.http.response.access_control_allow_methods.header_value`` - Returns which HTTP methods are allowed when accessing the server from a different origin.\n  +  ``routing.http.response.access_control_allow_headers.header_value`` - Specifies which headers can be used during the request.\n  +  ``routing.http.response.access_control_allow_credentials.header_value`` - Indicates whether the browser should include credentials such as cookies or authentication when making requests.\n  +  ``routing.http.response.access_control_expose_headers.header_value`` - Returns which headers the browser can expose to the requesting client.\n  +  ``routing.http.response.access_control_max_age.header_value`` - Specifies how long the results of a preflight request can be cached, in seconds.\n  +  ``routing.http.response.content_security_policy.header_value`` - Specifies restrictions enforced by the browser to help minimize the risk of certain types of security threats.\n  +  ``routing.http.response.x_content_type_options.header_value`` - Indicates whether the MIME types advertised in the *Content-Type* headers should be followed and not be changed.\n  +  ``routing.http.response.x_frame_options.header_value`` - Indicates whether the browser is allowed to render a page in a *frame*, *iframe*, *embed* or *object*.",
    }),
  ),
}).annotate({
  description: "Information about a listener attribute.",
  identifier: "ListenerAttribute",
});
type ResourceInputItems = globalThis.ReadonlyArray<ListenerAttribute>;
const ResourceInputItems = Schema.Array(ListenerAttribute)
  .annotate({
    description:
      "The listener attributes. Attributes that you do not modify retain their current values.",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
type ResourceInputItems_1 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description:
    "[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.",
});
interface FixedResponseConfig {
  readonly ContentType?: string;
  readonly StatusCode: string;
  readonly MessageBody?: string;
}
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
type ResourceInputAlternatives = string | string;
const ResourceInputAlternatives = Schema.Union([
  Schema.String.annotate({
    description: "The ID of the Amazon Cognito user pool client.",
  }),
  Schema.String.annotate({
    description: "The ID of the Amazon Cognito user pool client.",
  }),
]);
interface AuthenticateCognitoConfig {
  readonly OnUnauthenticatedRequest?: string;
  readonly UserPoolClientId: ResourceInputAlternatives;
  readonly UserPoolDomain: string;
  readonly SessionTimeout?: string;
  readonly Scope?: string;
  readonly SessionCookieName?: string;
  readonly UserPoolArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly AuthenticationRequestExtraParams?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
}
const AuthenticateCognitoConfig = Schema.Struct({
  OnUnauthenticatedRequest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
    }),
  ),
  UserPoolClientId: ResourceInputAlternatives,
  UserPoolDomain: Schema.String.annotate({
    description:
      "The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.",
  }),
  SessionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
    }),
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
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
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
interface RedirectConfig {
  readonly Path?: string;
  readonly Query?: string;
  readonly Port?: string;
  readonly Host?: string;
  readonly Protocol?: string;
  readonly StatusCode: string;
}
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
interface JwtValidationActionAdditionalClaim {
  readonly Format: string;
  readonly Values: globalThis.ReadonlyArray<string>;
  readonly Name: string;
}
const JwtValidationActionAdditionalClaim = Schema.Struct({
  Format: Schema.String.annotate({
    description: "The format of the claim value.",
  }),
  Values: Schema.Array(Schema.String)
    .annotate({
      description:
        "The claim value. The maximum size of the list is 10. Each value can be up to 256 characters in length. If the format is ``space-separated-values``, the values can't include spaces.",
    })
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  Name: Schema.String.annotate({
    description:
      "The name of the claim. You can't specify ``exp``, ``iss``, ``nbf``, or ``iat`` because we validate them by default.",
  }),
}).annotate({
  description: "Information about an additional claim to validate.",
  identifier: "JwtValidationActionAdditionalClaim",
});
interface JwtValidationConfig {
  readonly JwksEndpoint: string;
  readonly Issuer: string;
  readonly AdditionalClaims?: globalThis.ReadonlyArray<JwtValidationActionAdditionalClaim>;
}
const JwtValidationConfig = Schema.Struct({
  JwksEndpoint: Schema.String.annotate({ description: "" }),
  Issuer: Schema.String.annotate({ description: "" }),
  AdditionalClaims: Schema.optionalKey(
    Schema.Array(JwtValidationActionAdditionalClaim)
      .annotate({ description: "" })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({ description: "", identifier: "JwtValidationConfig" });
interface TargetGroupStickinessConfig {
  readonly Enabled?: boolean;
  readonly DurationSeconds?: number;
}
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
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description: "Information about the target group stickiness for a rule.",
  identifier: "TargetGroupStickinessConfig",
});
interface TargetGroupTuple {
  readonly TargetGroupArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "targetgroup";
      }>
    | string;
  readonly Weight?: number;
}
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
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "Information about how traffic will be distributed between multiple target groups in a forward rule.",
  identifier: "TargetGroupTuple",
});
interface ForwardConfig {
  readonly TargetGroupStickinessConfig?: TargetGroupStickinessConfig;
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroupTuple>;
}
const ForwardConfig = Schema.Struct({
  TargetGroupStickinessConfig: Schema.optionalKey(TargetGroupStickinessConfig),
  TargetGroups: Schema.optionalKey(
    Schema.Array(TargetGroupTuple)
      .annotate({
        description:
          "Information about how traffic will be distributed between multiple target groups in a forward rule.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "Information for creating an action that distributes requests among multiple target groups. Specify only when ``Type`` is ``forward``.\n If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``.",
  identifier: "ForwardConfig",
});
type AuthenticateOidcConfig =
  | {
      readonly ClientSecret: string;
      readonly OnUnauthenticatedRequest?: string;
      readonly TokenEndpoint: string;
      readonly UseExistingClientSecret?: boolean;
      readonly SessionTimeout?: string;
      readonly Scope?: string;
      readonly Issuer: string;
      readonly UserInfoEndpoint: string;
      readonly ClientId: string;
      readonly AuthorizationEndpoint: string;
      readonly SessionCookieName?: string;
      readonly AuthenticationRequestExtraParams?: {
        readonly [x: string]: string | ResourceOutput<string>;
      };
    }
  | {
      readonly UseExistingClientSecret: boolean;
      readonly OnUnauthenticatedRequest?: string;
      readonly TokenEndpoint: string;
      readonly SessionTimeout?: string;
      readonly Scope?: string;
      readonly Issuer: string;
      readonly ClientSecret?: string;
      readonly UserInfoEndpoint: string;
      readonly ClientId: string;
      readonly AuthorizationEndpoint: string;
      readonly SessionCookieName?: string;
      readonly AuthenticationRequestExtraParams?: {
        readonly [x: string]: string | ResourceOutput<string>;
      };
    };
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
    UseExistingClientSecret: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
      }),
    ),
    SessionTimeout: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }),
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
    AuthenticationRequestExtraParams: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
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
      Schema.String.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }),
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
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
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
interface Action {
  readonly Order?: number;
  readonly TargetGroupArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "targetgroup";
      }>
    | string;
  readonly FixedResponseConfig?: FixedResponseConfig;
  readonly AuthenticateCognitoConfig?: AuthenticateCognitoConfig;
  readonly Type: string;
  readonly RedirectConfig?: RedirectConfig;
  readonly JwtValidationConfig?: JwtValidationConfig;
  readonly ForwardConfig?: ForwardConfig;
  readonly AuthenticateOidcConfig?: AuthenticateOidcConfig;
}
const Action = Schema.Struct({
  Order: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
  JwtValidationConfig: Schema.optionalKey(JwtValidationConfig),
  ForwardConfig: Schema.optionalKey(ForwardConfig),
  AuthenticateOidcConfig: Schema.optionalKey(AuthenticateOidcConfig),
}).annotate({
  description: "Specifies an action for a listener rule.",
  identifier: "Action",
});
type ResourceInputAlternatives_1 = string | string;
const ResourceInputAlternatives_1 = Schema.Union([
  Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the certificate.",
  }),
  Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the certificate.",
  }),
]);
interface Certificate {
  readonly CertificateArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "certificatemanager";
        readonly resource: "certificate";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "servercertificate";
      }>
    | ResourceInputAlternatives_1;
}
const Certificate = Schema.Struct({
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("servercertificate"),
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
      ResourceInputAlternatives_1,
    ]),
  ),
}).annotate({
  description:
    "Specifies an SSL server certificate to use as the default certificate for a secure listener.",
  identifier: "Certificate",
});
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ description: "", identifier: "Tag" });
type ResourceInputItems_2 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_2 = Schema.Array(Tag).annotate({ description: "" });
interface AuthenticateCognitoConfig_1 {
  readonly OnUnauthenticatedRequest?: string;
  readonly UserPoolClientId: ResourceInputAlternatives;
  readonly UserPoolDomain: string;
  readonly SessionTimeout?: string;
  readonly Scope?: string;
  readonly SessionCookieName?: string;
  readonly UserPoolArn: string;
  readonly AuthenticationRequestExtraParams?: {
    readonly [x: string]: string;
  };
}
const AuthenticateCognitoConfig_1 = Schema.Struct({
  OnUnauthenticatedRequest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The behavior if the user is not authenticated. The following are possible values:\n  +  deny```` - Return an HTTP 401 Unauthorized error.\n  +  allow```` - Allow the request to be forwarded to the target.\n  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
    }),
  ),
  UserPoolClientId: ResourceInputAlternatives,
  UserPoolDomain: Schema.String.annotate({
    description:
      "The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.",
  }),
  SessionTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
    }),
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
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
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
interface TargetGroupTuple_1 {
  readonly TargetGroupArn?: string;
  readonly Weight?: number;
}
const TargetGroupTuple_1 = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the target group.",
    }),
  ),
  Weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The weight. The range is 0 to 999.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
}).annotate({
  description:
    "Information about how traffic will be distributed between multiple target groups in a forward rule.",
  identifier: "TargetGroupTuple_1",
});
interface ForwardConfig_1 {
  readonly TargetGroupStickinessConfig?: TargetGroupStickinessConfig;
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroupTuple_1>;
}
const ForwardConfig_1 = Schema.Struct({
  TargetGroupStickinessConfig: Schema.optionalKey(TargetGroupStickinessConfig),
  TargetGroups: Schema.optionalKey(
    Schema.Array(TargetGroupTuple_1)
      .annotate({
        description:
          "Information about how traffic will be distributed between multiple target groups in a forward rule.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "Information for creating an action that distributes requests among multiple target groups. Specify only when ``Type`` is ``forward``.\n If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``.",
  identifier: "ForwardConfig_1",
});
type AuthenticateOidcConfig_1 =
  | {
      readonly ClientSecret: string;
      readonly OnUnauthenticatedRequest?: string;
      readonly TokenEndpoint: string;
      readonly UseExistingClientSecret?: boolean;
      readonly SessionTimeout?: string;
      readonly Scope?: string;
      readonly Issuer: string;
      readonly UserInfoEndpoint: string;
      readonly ClientId: string;
      readonly AuthorizationEndpoint: string;
      readonly SessionCookieName?: string;
      readonly AuthenticationRequestExtraParams?: {
        readonly [x: string]: string;
      };
    }
  | {
      readonly UseExistingClientSecret: boolean;
      readonly OnUnauthenticatedRequest?: string;
      readonly TokenEndpoint: string;
      readonly SessionTimeout?: string;
      readonly Scope?: string;
      readonly Issuer: string;
      readonly ClientSecret?: string;
      readonly UserInfoEndpoint: string;
      readonly ClientId: string;
      readonly AuthorizationEndpoint: string;
      readonly SessionCookieName?: string;
      readonly AuthenticationRequestExtraParams?: {
        readonly [x: string]: string;
      };
    };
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
    UseExistingClientSecret: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
      }),
    ),
    SessionTimeout: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }),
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
    AuthenticationRequestExtraParams: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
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
      Schema.String.annotate({
        description:
          "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
      }),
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
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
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
interface Action_1 {
  readonly Order?: number;
  readonly TargetGroupArn?: string;
  readonly FixedResponseConfig?: FixedResponseConfig;
  readonly AuthenticateCognitoConfig?: AuthenticateCognitoConfig_1;
  readonly Type: string;
  readonly RedirectConfig?: RedirectConfig;
  readonly JwtValidationConfig?: JwtValidationConfig;
  readonly ForwardConfig?: ForwardConfig_1;
  readonly AuthenticateOidcConfig?: AuthenticateOidcConfig_1;
}
const Action_1 = Schema.Struct({
  Order: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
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
  JwtValidationConfig: Schema.optionalKey(JwtValidationConfig),
  ForwardConfig: Schema.optionalKey(ForwardConfig_1),
  AuthenticateOidcConfig: Schema.optionalKey(AuthenticateOidcConfig_1),
}).annotate({
  description: "Specifies an action for a listener rule.",
  identifier: "Action_1",
});
interface Certificate_1 {
  readonly CertificateArn?: ResourceInputAlternatives_1;
}
const Certificate_1 = Schema.Struct({
  CertificateArn: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({
  description:
    "Specifies an SSL server certificate to use as the default certificate for a secure listener.",
  identifier: "Certificate_1",
});
export interface AWSListenerProps {
  readonly MutualAuthentication?: MutualAuthentication;
  readonly ListenerAttributes?: ResourceInputItems;
  readonly AlpnPolicy?: ResourceInputItems_1;
  readonly SslPolicy?: string;
  readonly LoadBalancerArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "elasticloadbalancingv2";
        readonly resource: "loadbalancer";
      }>
    | string;
  readonly DefaultActions: globalThis.ReadonlyArray<Action>;
  readonly Port?: number;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly Protocol?: string;
  readonly Tags?: ResourceInputItems_2;
}
export const AWSListenerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "elasticloadbalancingv2",
  resource: "listener",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["LoadBalancerArn"]],
  },
  primaryIdentifier: ["/properties/ListenerArn"],
});
export const AWSListenerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    MutualAuthentication: Schema.optionalKey(MutualAuthentication),
    ListenerAttributes: Schema.optionalKey(ResourceInputItems),
    AlpnPolicy: Schema.optionalKey(ResourceInputItems_1),
    SslPolicy: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported. For more information, see [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html) in the *Application Load Balancers Guide* and [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html) in the *Network Load Balancers Guide*.\n [HTTPS listeners] Updating the security policy can result in interruptions if the load balancer is handling a high volume of traffic. To decrease the possibility of an interruption if your load balancer is handling a high volume of traffic, create an additional load balancer or request an LCU reservation.",
      }),
    ),
    LoadBalancerArn: Schema.Union([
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
        description: "The Amazon Resource Name (ARN) of the load balancer.",
      }),
    ]),
    DefaultActions: Schema.Array(Action)
      .annotate({
        description:
          "The actions for the default rule. You cannot define a condition for a default rule.\n To create additional rules for an Application Load Balancer, use [AWS::ElasticLoadBalancingV2::ListenerRule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenerrule.html).",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    Port: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The port on which the load balancer is listening. You can't specify a port for a Gateway Load Balancer.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    Certificates: Schema.optionalKey(
      Schema.Array(Certificate)
        .annotate({
          description:
            "The default SSL server certificate for a secure listener. You must provide exactly one certificate if the listener protocol is HTTPS or TLS.\n For an HTTPS listener, update requires some interruptions. For a TLS listener, update requires no interruption.\n To create a certificate list for a secure listener, use [AWS::ElasticLoadBalancingV2::ListenerCertificate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenercertificate.html).",
        })
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
    Protocol: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC. You can’t specify the UDP, TCP_UDP, QUIC, or TCP_QUIC protocol if dual-stack mode is enabled. You can't specify a protocol for a Gateway Load Balancer.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSListenerResourceSchema,
);
export interface AWSListenerOutputs {
  readonly ListenerArn?: string;
}
export const AWSListenerOutputsSchema = Schema.Struct({
  ListenerArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSListenerRequest {
  readonly MutualAuthentication?: MutualAuthentication;
  readonly ListenerAttributes?: ResourceInputItems;
  readonly AlpnPolicy?: ResourceInputItems_1;
  readonly SslPolicy?: string;
  readonly LoadBalancerArn: string;
  readonly DefaultActions: globalThis.ReadonlyArray<Action_1>;
  readonly Port?: number;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate_1>;
  readonly Protocol?: string;
  readonly Tags?: ResourceInputItems_2;
}
export const AWSListenerRequestSchema = Schema.Struct({
  MutualAuthentication: Schema.optionalKey(MutualAuthentication),
  ListenerAttributes: Schema.optionalKey(ResourceInputItems),
  AlpnPolicy: Schema.optionalKey(ResourceInputItems_1),
  SslPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported. For more information, see [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html) in the *Application Load Balancers Guide* and [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/describe-ssl-policies.html) in the *Network Load Balancers Guide*.\n [HTTPS listeners] Updating the security policy can result in interruptions if the load balancer is handling a high volume of traffic. To decrease the possibility of an interruption if your load balancer is handling a high volume of traffic, create an additional load balancer or request an LCU reservation.",
    }),
  ),
  LoadBalancerArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the load balancer.",
  }),
  DefaultActions: Schema.Array(Action_1)
    .annotate({
      description:
        "The actions for the default rule. You cannot define a condition for a default rule.\n To create additional rules for an Application Load Balancer, use [AWS::ElasticLoadBalancingV2::ListenerRule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenerrule.html).",
    })
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The port on which the load balancer is listening. You can't specify a port for a Gateway Load Balancer.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  Certificates: Schema.optionalKey(
    Schema.Array(Certificate_1)
      .annotate({
        description:
          "The default SSL server certificate for a secure listener. You must provide exactly one certificate if the listener protocol is HTTPS or TLS.\n For an HTTPS listener, update requires some interruptions. For a TLS listener, update requires no interruption.\n To create a certificate list for a secure listener, use [AWS::ElasticLoadBalancingV2::ListenerCertificate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenercertificate.html).",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, TCP_UDP, QUIC, and TCP_QUIC. You can’t specify the UDP, TCP_UDP, QUIC, or TCP_QUIC protocol if dual-stack mode is enabled. You can't specify a protocol for a Gateway Load Balancer.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});
/**
 * The AWSListenerRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSListenerRelationshipIssues = [
  {
    propertyPath: [
      "DefaultActions",
      "*",
      "AuthenticateCognitoConfig",
      "UserPoolClientId",
    ],
    sourceType: "AWS::Cognito::UserPoolClient",
    sourceProperties: [["UserPoolId"], ["ClientId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];
export const AWSListenerResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("elasticloadbalancingv2"),
  resource: Schema.Literal("listener"),
});
/**
 * The AWSListenerResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSListenerResource<
  Props = AWSListenerProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "elasticloadbalancingv2";
  readonly resource: "listener";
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
        resource: "listener",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ListenerArn(): Required<AWSListenerOutputs>["ListenerArn"] {
    const value: Required<AWSListenerOutputs>["ListenerArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ListenerArn",
        Schema.requiredKey(AWSListenerOutputsSchema.fields.ListenerArn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSListenerOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSListenerOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSListenerDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListenerResource<Props> {
  const resource: AWSListenerResource<Props> = new AWSListenerResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSListener resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSListener = Effect.fn("AWSListener")(function* (input: {
  logicalId: string;
  props: AWSListenerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSListenerPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSListenerResourceTypeSchema, {
    propsSchema: AWSListenerPropsSchema,
    requestSchema: AWSListenerRequestSchema,
    outputsSchema: AWSListenerOutputsSchema,
    props,
  });
  const resource: AWSListenerResource = createAWSListenerDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
