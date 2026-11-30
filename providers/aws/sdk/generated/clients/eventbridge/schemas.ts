// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type ReplayState =
  | "STARTING"
  | "RUNNING"
  | "CANCELLING"
  | "COMPLETED"
  | "CANCELLED"
  | "FAILED";

export const ReplayState = Schema.Literals([
  "STARTING",
  "RUNNING",
  "CANCELLING",
  "COMPLETED",
  "CANCELLED",
  "FAILED",
]).annotate({ identifier: "ReplayState" });

export type ApiDestinationHttpMethod =
  | "POST"
  | "GET"
  | "HEAD"
  | "OPTIONS"
  | "PUT"
  | "PATCH"
  | "DELETE";

export const ApiDestinationHttpMethod = Schema.Literals([
  "POST",
  "GET",
  "HEAD",
  "OPTIONS",
  "PUT",
  "PATCH",
  "DELETE",
]).annotate({ identifier: "ApiDestinationHttpMethod" });

export type ApiDestinationState = "ACTIVE" | "INACTIVE";

export const ApiDestinationState = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
]).annotate({ identifier: "ApiDestinationState" });

export type ArchiveState =
  | "ENABLED"
  | "DISABLED"
  | "CREATING"
  | "UPDATING"
  | "CREATE_FAILED"
  | "UPDATE_FAILED";

export const ArchiveState = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "CREATING",
  "UPDATING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
]).annotate({ identifier: "ArchiveState" });

export type ConnectionAuthorizationType =
  | "BASIC"
  | "OAUTH_CLIENT_CREDENTIALS"
  | "API_KEY";

export const ConnectionAuthorizationType = Schema.Literals([
  "BASIC",
  "OAUTH_CLIENT_CREDENTIALS",
  "API_KEY",
]).annotate({ identifier: "ConnectionAuthorizationType" });

export type CreateConnectionBasicAuthRequestParameters = {
  readonly Username: string;
  readonly Password: string;
};

export const CreateConnectionBasicAuthRequestParameters = Schema.Struct({
  Username: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      }),
    ),
  Password: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      }),
    ),
}).annotate({ identifier: "CreateConnectionBasicAuthRequestParameters" });

export type CreateConnectionOAuthClientRequestParameters = {
  readonly ClientID: string;
  readonly ClientSecret: string;
};

export const CreateConnectionOAuthClientRequestParameters = Schema.Struct({
  ClientID: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      }),
    ),
  ClientSecret: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      }),
    ),
}).annotate({ identifier: "CreateConnectionOAuthClientRequestParameters" });

export type ConnectionOAuthHttpMethod = "GET" | "POST" | "PUT";

export const ConnectionOAuthHttpMethod = Schema.Literals([
  "GET",
  "POST",
  "PUT",
]).annotate({ identifier: "ConnectionOAuthHttpMethod" });

export type ConnectionHeaderParameter = {
  readonly Key?: string;
  readonly Value?: string;
  readonly IsValueSecret?: boolean;
};

export const ConnectionHeaderParameter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$",
        }),
      ),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$",
        }),
      ),
  ),
  IsValueSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ConnectionHeaderParameter" });

export type ConnectionQueryStringParameter = {
  readonly Key?: string;
  readonly Value?: string;
  readonly IsValueSecret?: boolean;
};

export const ConnectionQueryStringParameter = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[^\\x00-\\x1F\\x7F]+$",
        }),
      ),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$",
        }),
      ),
  ),
  IsValueSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ConnectionQueryStringParameter" });

export type ConnectionBodyParameter = {
  readonly Key?: string;
  readonly Value?: string;
  readonly IsValueSecret?: boolean;
};

export const ConnectionBodyParameter = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  IsValueSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ConnectionBodyParameter" });

export type ConnectionHttpParameters = {
  readonly HeaderParameters?: globalThis.ReadonlyArray<ConnectionHeaderParameter>;
  readonly QueryStringParameters?: globalThis.ReadonlyArray<ConnectionQueryStringParameter>;
  readonly BodyParameters?: globalThis.ReadonlyArray<ConnectionBodyParameter>;
};

export const ConnectionHttpParameters = Schema.Struct({
  HeaderParameters: Schema.optionalKey(
    Schema.Array(ConnectionHeaderParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  QueryStringParameters: Schema.optionalKey(
    Schema.Array(ConnectionQueryStringParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  BodyParameters: Schema.optionalKey(
    Schema.Array(ConnectionBodyParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
}).annotate({ identifier: "ConnectionHttpParameters" });

export type CreateConnectionOAuthRequestParameters = {
  readonly ClientParameters: CreateConnectionOAuthClientRequestParameters;
  readonly AuthorizationEndpoint: string;
  readonly HttpMethod: ConnectionOAuthHttpMethod;
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
};

export const CreateConnectionOAuthRequestParameters = Schema.Struct({
  ClientParameters: CreateConnectionOAuthClientRequestParameters,
  AuthorizationEndpoint: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
      }),
    ),
  HttpMethod: ConnectionOAuthHttpMethod,
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "CreateConnectionOAuthRequestParameters" });

export type CreateConnectionApiKeyAuthRequestParameters = {
  readonly ApiKeyName: string;
  readonly ApiKeyValue: string;
};

export const CreateConnectionApiKeyAuthRequestParameters = Schema.Struct({
  ApiKeyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      }),
    ),
  ApiKeyValue: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      }),
    ),
}).annotate({ identifier: "CreateConnectionApiKeyAuthRequestParameters" });

export type ConnectivityResourceConfigurationArn = {
  readonly ResourceConfigurationArn: string;
};

export const ConnectivityResourceConfigurationArn = Schema.Struct({
  ResourceConfigurationArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?:^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$|^$)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$|^$)$",
      }),
    ),
}).annotate({ identifier: "ConnectivityResourceConfigurationArn" });

export type ConnectivityResourceParameters = {
  readonly ResourceParameters: ConnectivityResourceConfigurationArn;
};

export const ConnectivityResourceParameters = Schema.Struct({
  ResourceParameters: ConnectivityResourceConfigurationArn,
}).annotate({ identifier: "ConnectivityResourceParameters" });

export type CreateConnectionAuthRequestParameters = {
  readonly BasicAuthParameters?: CreateConnectionBasicAuthRequestParameters;
  readonly OAuthParameters?: CreateConnectionOAuthRequestParameters;
  readonly ApiKeyAuthParameters?: CreateConnectionApiKeyAuthRequestParameters;
  readonly InvocationHttpParameters?: ConnectionHttpParameters;
  readonly ConnectivityParameters?: ConnectivityResourceParameters;
};

export const CreateConnectionAuthRequestParameters = Schema.Struct({
  BasicAuthParameters: Schema.optionalKey(
    CreateConnectionBasicAuthRequestParameters,
  ),
  OAuthParameters: Schema.optionalKey(CreateConnectionOAuthRequestParameters),
  ApiKeyAuthParameters: Schema.optionalKey(
    CreateConnectionApiKeyAuthRequestParameters,
  ),
  InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
  ConnectivityParameters: Schema.optionalKey(ConnectivityResourceParameters),
}).annotate({ identifier: "CreateConnectionAuthRequestParameters" });

export type ConnectionState =
  | "CREATING"
  | "UPDATING"
  | "DELETING"
  | "AUTHORIZED"
  | "DEAUTHORIZED"
  | "AUTHORIZING"
  | "DEAUTHORIZING"
  | "ACTIVE"
  | "FAILED_CONNECTIVITY";

export const ConnectionState = Schema.Literals([
  "CREATING",
  "UPDATING",
  "DELETING",
  "AUTHORIZED",
  "DEAUTHORIZED",
  "AUTHORIZING",
  "DEAUTHORIZING",
  "ACTIVE",
  "FAILED_CONNECTIVITY",
]).annotate({ identifier: "ConnectionState" });

export type Primary = { readonly HealthCheck: string };

export const Primary = Schema.Struct({
  HealthCheck: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
      }),
    ),
}).annotate({ identifier: "Primary" });

export type Secondary = { readonly Route: string };

export const Secondary = Schema.Struct({
  Route: Schema.String.check(
    Schema.isMinCodePoints(9).annotate({
      expected: "a string with at least 9 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\-a-z0-9]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\-a-z0-9]+$",
      }),
    ),
}).annotate({ identifier: "Secondary" });

export type FailoverConfig = {
  readonly Primary: Primary;
  readonly Secondary: Secondary;
};

export const FailoverConfig = Schema.Struct({
  Primary: Primary,
  Secondary: Secondary,
}).annotate({ identifier: "FailoverConfig" });

export type RoutingConfig = { readonly FailoverConfig: FailoverConfig };

export const RoutingConfig = Schema.Struct({
  FailoverConfig: FailoverConfig,
}).annotate({ identifier: "RoutingConfig" });

export type ReplicationState = "ENABLED" | "DISABLED";

export const ReplicationState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ReplicationState" });

export type ReplicationConfig = { readonly State?: ReplicationState };

export const ReplicationConfig = Schema.Struct({
  State: Schema.optionalKey(ReplicationState),
}).annotate({ identifier: "ReplicationConfig" });

export type EndpointEventBus = { readonly EventBusArn: string };

export const EndpointEventBus = Schema.Struct({
  EventBusArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
      }),
    ),
}).annotate({ identifier: "EndpointEventBus" });

export type EndpointState =
  | "ACTIVE"
  | "CREATING"
  | "UPDATING"
  | "DELETING"
  | "CREATE_FAILED"
  | "UPDATE_FAILED"
  | "DELETE_FAILED";

export const EndpointState = Schema.Literals([
  "ACTIVE",
  "CREATING",
  "UPDATING",
  "DELETING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "DELETE_FAILED",
]).annotate({ identifier: "EndpointState" });

export type DeadLetterConfig = { readonly Arn?: string };

export const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DeadLetterConfig" });

export type IncludeDetail = "NONE" | "FULL";

export const IncludeDetail = Schema.Literals(["NONE", "FULL"]).annotate({
  identifier: "IncludeDetail",
});

export type Level = "OFF" | "ERROR" | "INFO" | "TRACE";

export const Level = Schema.Literals([
  "OFF",
  "ERROR",
  "INFO",
  "TRACE",
]).annotate({ identifier: "Level" });

export type LogConfig = {
  readonly IncludeDetail?: IncludeDetail;
  readonly Level?: Level;
};

export const LogConfig = Schema.Struct({
  IncludeDetail: Schema.optionalKey(IncludeDetail),
  Level: Schema.optionalKey(Level),
}).annotate({ identifier: "LogConfig" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type DescribeConnectionResourceParameters = {
  readonly ResourceConfigurationArn: string;
  readonly ResourceAssociationArn: string;
};

export const DescribeConnectionResourceParameters = Schema.Struct({
  ResourceConfigurationArn: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(?:^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$|^$)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?:^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$|^$)$",
      }),
    ),
  ResourceAssociationArn: Schema.String.check(
    Schema.isMinCodePoints(17).annotate({
      expected: "a string with at least 17 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z0-9\\\\-]+:vpc-lattice:[a-zA-Z0-9\\\\-]+:\\\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-z]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z0-9\\\\-]+:vpc-lattice:[a-zA-Z0-9\\\\-]+:\\\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-z]{17}$",
      }),
    ),
}).annotate({ identifier: "DescribeConnectionResourceParameters" });

export type DescribeConnectionConnectivityParameters = {
  readonly ResourceParameters: DescribeConnectionResourceParameters;
};

export const DescribeConnectionConnectivityParameters = Schema.Struct({
  ResourceParameters: DescribeConnectionResourceParameters,
}).annotate({ identifier: "DescribeConnectionConnectivityParameters" });

export type ConnectionBasicAuthResponseParameters = {
  readonly Username?: string;
};

export const ConnectionBasicAuthResponseParameters = Schema.Struct({
  Username: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "ConnectionBasicAuthResponseParameters" });

export type ConnectionOAuthClientResponseParameters = {
  readonly ClientID?: string;
};

export const ConnectionOAuthClientResponseParameters = Schema.Struct({
  ClientID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "ConnectionOAuthClientResponseParameters" });

export type ConnectionOAuthResponseParameters = {
  readonly ClientParameters?: ConnectionOAuthClientResponseParameters;
  readonly AuthorizationEndpoint?: string;
  readonly HttpMethod?: ConnectionOAuthHttpMethod;
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
};

export const ConnectionOAuthResponseParameters = Schema.Struct({
  ClientParameters: Schema.optionalKey(ConnectionOAuthClientResponseParameters),
  AuthorizationEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
        }),
      ),
  ),
  HttpMethod: Schema.optionalKey(ConnectionOAuthHttpMethod),
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "ConnectionOAuthResponseParameters" });

export type ConnectionApiKeyAuthResponseParameters = {
  readonly ApiKeyName?: string;
};

export const ConnectionApiKeyAuthResponseParameters = Schema.Struct({
  ApiKeyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "ConnectionApiKeyAuthResponseParameters" });

export type ConnectionAuthResponseParameters = {
  readonly BasicAuthParameters?: ConnectionBasicAuthResponseParameters;
  readonly OAuthParameters?: ConnectionOAuthResponseParameters;
  readonly ApiKeyAuthParameters?: ConnectionApiKeyAuthResponseParameters;
  readonly InvocationHttpParameters?: ConnectionHttpParameters;
  readonly ConnectivityParameters?: DescribeConnectionConnectivityParameters;
};

export const ConnectionAuthResponseParameters = Schema.Struct({
  BasicAuthParameters: Schema.optionalKey(
    ConnectionBasicAuthResponseParameters,
  ),
  OAuthParameters: Schema.optionalKey(ConnectionOAuthResponseParameters),
  ApiKeyAuthParameters: Schema.optionalKey(
    ConnectionApiKeyAuthResponseParameters,
  ),
  InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
  ConnectivityParameters: Schema.optionalKey(
    DescribeConnectionConnectivityParameters,
  ),
}).annotate({ identifier: "ConnectionAuthResponseParameters" });

export type EventSourceState = "PENDING" | "ACTIVE" | "DELETED";

export const EventSourceState = Schema.Literals([
  "PENDING",
  "ACTIVE",
  "DELETED",
]).annotate({ identifier: "EventSourceState" });

export type ReplayDestination = {
  readonly Arn: string;
  readonly FilterArns?: globalThis.ReadonlyArray<string>;
};

export const ReplayDestination = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  FilterArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "ReplayDestination" });

export type RuleState =
  | "ENABLED"
  | "DISABLED"
  | "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS";

export const RuleState = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS",
]).annotate({ identifier: "RuleState" });

export type ApiDestination = {
  readonly ApiDestinationArn?: string;
  readonly Name?: string;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly ConnectionArn?: string;
  readonly InvocationEndpoint?: string;
  readonly HttpMethod?: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const ApiDestination = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ApiDestinationState: Schema.optionalKey(ApiDestinationState),
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  InvocationEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
        }),
      ),
  ),
  HttpMethod: Schema.optionalKey(ApiDestinationHttpMethod),
  InvocationRateLimitPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ApiDestination" });

export type Archive = {
  readonly ArchiveName?: string;
  readonly EventSourceArn?: string;
  readonly State?: ArchiveState;
  readonly StateReason?: string;
  readonly RetentionDays?: number;
  readonly SizeBytes?: number;
  readonly EventCount?: number;
  readonly CreationTime?: number;
};

export const Archive = Schema.Struct({
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(48).annotate({
          expected: "a string with at most 48 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  EventSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  RetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  SizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EventCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Archive" });

export type Connection = {
  readonly ConnectionArn?: string;
  readonly Name?: string;
  readonly ConnectionState?: ConnectionState;
  readonly StateReason?: string;
  readonly AuthorizationType?: ConnectionAuthorizationType;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const Connection = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAuthorizedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Connection" });

export type Endpoint = {
  readonly Name?: string;
  readonly Description?: string;
  readonly Arn?: string;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: string;
  readonly EndpointId?: string;
  readonly EndpointUrl?: string;
  readonly State?: EndpointState;
  readonly StateReason?: string;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const Endpoint = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  RoutingConfig: Schema.optionalKey(RoutingConfig),
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: Schema.optionalKey(
    Schema.Array(EndpointEventBus)
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
        }),
      ),
  ),
  EndpointUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(https:\\/\\/)?[\\.\\-a-z0-9]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(https:\\/\\/)?[\\.\\-a-z0-9]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(EndpointState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Endpoint" });

export type EventBus = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly Description?: string;
  readonly Policy?: string;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly ManagedBy?: string;
};

export const EventBus = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  Policy: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ManagedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
}).annotate({ identifier: "EventBus" });

export type EventSource = {
  readonly Arn?: string;
  readonly CreatedBy?: string;
  readonly CreationTime?: number;
  readonly ExpirationTime?: number;
  readonly Name?: string;
  readonly State?: EventSourceState;
};

export const EventSource = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreatedBy: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExpirationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(EventSourceState),
}).annotate({ identifier: "EventSource" });

export type PartnerEventSourceAccount = {
  readonly Account?: string;
  readonly CreationTime?: number;
  readonly ExpirationTime?: number;
  readonly State?: EventSourceState;
};

export const PartnerEventSourceAccount = Schema.Struct({
  Account: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExpirationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  State: Schema.optionalKey(EventSourceState),
}).annotate({ identifier: "PartnerEventSourceAccount" });

export type PartnerEventSource = {
  readonly Arn?: string;
  readonly Name?: string;
};

export const PartnerEventSource = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PartnerEventSource" });

export type Replay = {
  readonly ReplayName?: string;
  readonly EventSourceArn?: string;
  readonly State?: ReplayState;
  readonly StateReason?: string;
  readonly EventStartTime?: number;
  readonly EventEndTime?: number;
  readonly EventLastReplayedTime?: number;
  readonly ReplayStartTime?: number;
  readonly ReplayEndTime?: number;
};

export const Replay = Schema.Struct({
  ReplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  EventSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  EventStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EventEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EventLastReplayedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReplayStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReplayEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "Replay" });

export type Rule = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly EventPattern?: string;
  readonly State?: RuleState;
  readonly Description?: string;
  readonly ScheduleExpression?: string;
  readonly RoleArn?: string;
  readonly ManagedBy?: string;
  readonly EventBusName?: string;
};

export const Rule = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  State: Schema.optionalKey(RuleState),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ManagedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
}).annotate({ identifier: "Rule" });

export type TransformerPaths = { readonly [x: string]: string };

export const TransformerPaths = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[A-Za-z0-9_\\-]+$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TransformerPaths",
    }),
  );

export type InputTransformer = {
  readonly InputPathsMap?: TransformerPaths;
  readonly InputTemplate: string;
};

export const InputTransformer = Schema.Struct({
  InputPathsMap: Schema.optionalKey(TransformerPaths),
  InputTemplate: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(8192).annotate({
      expected: "a string with at most 8192 code points",
    }),
  ),
}).annotate({ identifier: "InputTransformer" });

export type KinesisParameters = { readonly PartitionKeyPath: string };

export const KinesisParameters = Schema.Struct({
  PartitionKeyPath: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "KinesisParameters" });

export type RunCommandTarget = {
  readonly Key: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const RunCommandTarget = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$",
      }),
    ),
  Values: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
}).annotate({ identifier: "RunCommandTarget" });

export type RunCommandParameters = {
  readonly RunCommandTargets: globalThis.ReadonlyArray<RunCommandTarget>;
};

export const RunCommandParameters = Schema.Struct({
  RunCommandTargets: Schema.Array(RunCommandTarget)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
}).annotate({ identifier: "RunCommandParameters" });

export type LaunchType = "EC2" | "FARGATE" | "EXTERNAL";

export const LaunchType = Schema.Literals([
  "EC2",
  "FARGATE",
  "EXTERNAL",
]).annotate({ identifier: "LaunchType" });

export type AssignPublicIp = "ENABLED" | "DISABLED";

export const AssignPublicIp = Schema.Literals(["ENABLED", "DISABLED"]).annotate(
  { identifier: "AssignPublicIp" },
);

export type AwsVpcConfiguration = {
  readonly Subnets: globalThis.ReadonlyArray<string>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: AssignPublicIp;
};

export const AwsVpcConfiguration = Schema.Struct({
  Subnets: Schema.Array(Schema.String),
  SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  AssignPublicIp: Schema.optionalKey(AssignPublicIp),
}).annotate({ identifier: "AwsVpcConfiguration" });

export type NetworkConfiguration = {
  readonly awsvpcConfiguration?: AwsVpcConfiguration;
};

export const NetworkConfiguration = Schema.Struct({
  awsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({ identifier: "NetworkConfiguration" });

export type CapacityProviderStrategyItem = {
  readonly capacityProvider: string;
  readonly weight?: number;
  readonly base?: number;
};

export const CapacityProviderStrategyItem = Schema.Struct({
  capacityProvider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  base: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
  ),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

export type PlacementConstraintType = "distinctInstance" | "memberOf";

export const PlacementConstraintType = Schema.Literals([
  "distinctInstance",
  "memberOf",
]).annotate({ identifier: "PlacementConstraintType" });

export type PlacementConstraint = {
  readonly type?: PlacementConstraintType;
  readonly expression?: string;
};

export const PlacementConstraint = Schema.Struct({
  type: Schema.optionalKey(PlacementConstraintType),
  expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PlacementConstraint" });

export type PlacementStrategyType = "random" | "spread" | "binpack";

export const PlacementStrategyType = Schema.Literals([
  "random",
  "spread",
  "binpack",
]).annotate({ identifier: "PlacementStrategyType" });

export type PlacementStrategy = {
  readonly type?: PlacementStrategyType;
  readonly field?: string;
};

export const PlacementStrategy = Schema.Struct({
  type: Schema.optionalKey(PlacementStrategyType),
  field: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PlacementStrategy" });

export type PropagateTags = "TASK_DEFINITION";

export const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  identifier: "PropagateTags",
});

export type EcsParameters = {
  readonly TaskDefinitionArn: string;
  readonly TaskCount?: number;
  readonly LaunchType?: LaunchType;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly CapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly PlacementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly PropagateTags?: PropagateTags;
  readonly ReferenceId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const EcsParameters = Schema.Struct({
  TaskDefinitionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  TaskCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  LaunchType: Schema.optionalKey(LaunchType),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  PlatformVersion: Schema.optionalKey(Schema.String),
  Group: Schema.optionalKey(Schema.String),
  CapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
  EnableECSManagedTags: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  PlacementConstraints: Schema.optionalKey(
    Schema.Array(PlacementConstraint)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  PlacementStrategy: Schema.optionalKey(
    Schema.Array(PlacementStrategy)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  PropagateTags: Schema.optionalKey(PropagateTags),
  ReferenceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "EcsParameters" });

export type BatchArrayProperties = { readonly Size?: number };

export const BatchArrayProperties = Schema.Struct({
  Size: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "BatchArrayProperties" });

export type BatchRetryStrategy = { readonly Attempts?: number };

export const BatchRetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "BatchRetryStrategy" });

export type BatchParameters = {
  readonly JobDefinition: string;
  readonly JobName: string;
  readonly ArrayProperties?: BatchArrayProperties;
  readonly RetryStrategy?: BatchRetryStrategy;
};

export const BatchParameters = Schema.Struct({
  JobDefinition: Schema.String,
  JobName: Schema.String,
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
}).annotate({ identifier: "BatchParameters" });

export type SqsParameters = { readonly MessageGroupId?: string };

export const SqsParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
}).annotate({ identifier: "SqsParameters" });

export type HeaderParametersMap = { readonly [x: string]: string };

export const HeaderParametersMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "HeaderParametersMap",
  }),
);

export type QueryStringParametersMap = { readonly [x: string]: string };

export const QueryStringParametersMap = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$",
      }),
    ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[^\\x00-\\x1F\\x7F]+$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueryStringParametersMap",
  }),
);

export type HttpParameters = {
  readonly PathParameterValues?: globalThis.ReadonlyArray<string>;
  readonly HeaderParameters?: HeaderParametersMap;
  readonly QueryStringParameters?: QueryStringParametersMap;
};

export const HttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
          expected: "a string matching the RegExp ^(?!\\s*$).+$",
        }),
      ),
    ),
  ),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap),
}).annotate({ identifier: "HttpParameters" });

export type RedshiftDataParameters = {
  readonly SecretManagerArn?: string;
  readonly Database: string;
  readonly DbUser?: string;
  readonly Sql?: string;
  readonly StatementName?: string;
  readonly WithEvent?: boolean;
  readonly Sqls?: globalThis.ReadonlyArray<string>;
};

export const RedshiftDataParameters = Schema.Struct({
  SecretManagerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(^arn:aws([a-z]|-)*:secretsmanager:[a-z0-9-.]+:.*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:[a-z0-9-.]+:.*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  ),
  Database: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  DbUser: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Sql: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      ),
  ),
  StatementName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
  WithEvent: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Sqls: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(100000).annotate({
            expected: "a string with at most 100000 code points",
          }),
        ),
    )
      .annotate({ format: "password" })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
  ),
}).annotate({ identifier: "RedshiftDataParameters" });

export type SageMakerPipelineParameter = {
  readonly Name: string;
  readonly Value: string;
};

export const SageMakerPipelineParameter = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "SageMakerPipelineParameter" });

export type SageMakerPipelineParameters = {
  readonly PipelineParameterList?: globalThis.ReadonlyArray<SageMakerPipelineParameter>;
};

export const SageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    Schema.Array(SageMakerPipelineParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
}).annotate({ identifier: "SageMakerPipelineParameters" });

export type RetryPolicy = {
  readonly MaximumRetryAttempts?: number;
  readonly MaximumEventAgeInSeconds?: number;
};

export const RetryPolicy = Schema.Struct({
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(185).annotate({
          expected: "a value less than or equal to 185",
        }),
      ),
  ),
  MaximumEventAgeInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
  ),
}).annotate({ identifier: "RetryPolicy" });

export type AppSyncParameters = { readonly GraphQLOperation?: string };

export const AppSyncParameters = Schema.Struct({
  GraphQLOperation: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1048576).annotate({
          expected: "a string with at most 1048576 code points",
        }),
      ),
  ),
}).annotate({ identifier: "AppSyncParameters" });

export type Target = {
  readonly Id: string;
  readonly Arn: string;
  readonly RoleArn?: string;
  readonly Input?: string;
  readonly InputPath?: string;
  readonly InputTransformer?: InputTransformer;
  readonly KinesisParameters?: KinesisParameters;
  readonly RunCommandParameters?: RunCommandParameters;
  readonly EcsParameters?: EcsParameters;
  readonly BatchParameters?: BatchParameters;
  readonly SqsParameters?: SqsParameters;
  readonly HttpParameters?: HttpParameters;
  readonly RedshiftDataParameters?: RedshiftDataParameters;
  readonly SageMakerPipelineParameters?: SageMakerPipelineParameters;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly RetryPolicy?: RetryPolicy;
  readonly AppSyncParameters?: AppSyncParameters;
};

export const Target = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  Input: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  InputPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  InputTransformer: Schema.optionalKey(InputTransformer),
  KinesisParameters: Schema.optionalKey(KinesisParameters),
  RunCommandParameters: Schema.optionalKey(RunCommandParameters),
  EcsParameters: Schema.optionalKey(EcsParameters),
  BatchParameters: Schema.optionalKey(BatchParameters),
  SqsParameters: Schema.optionalKey(SqsParameters),
  HttpParameters: Schema.optionalKey(HttpParameters),
  RedshiftDataParameters: Schema.optionalKey(RedshiftDataParameters),
  SageMakerPipelineParameters: Schema.optionalKey(SageMakerPipelineParameters),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  RetryPolicy: Schema.optionalKey(RetryPolicy),
  AppSyncParameters: Schema.optionalKey(AppSyncParameters),
}).annotate({ identifier: "Target" });

export type PutEventsRequestEntry = {
  readonly Time?: number;
  readonly Source?: string;
  readonly Resources?: globalThis.ReadonlyArray<string>;
  readonly DetailType?: string;
  readonly Detail?: string;
  readonly EventBusName?: string;
  readonly TraceHeader?: string;
};

export const PutEventsRequestEntry = Schema.Struct({
  Time: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Source: Schema.optionalKey(Schema.String),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  DetailType: Schema.optionalKey(Schema.String),
  Detail: Schema.optionalKey(Schema.String),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  TraceHeader: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(500).annotate({
        expected: "a string with at most 500 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PutEventsRequestEntry" });

export type PutEventsResultEntry = {
  readonly EventId?: string;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutEventsResultEntry = Schema.Struct({
  EventId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutEventsResultEntry" });

export type PutPartnerEventsRequestEntry = {
  readonly Time?: number;
  readonly Source?: string;
  readonly Resources?: globalThis.ReadonlyArray<string>;
  readonly DetailType?: string;
  readonly Detail?: string;
};

export const PutPartnerEventsRequestEntry = Schema.Struct({
  Time: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
        }),
      ),
  ),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
  ),
  DetailType: Schema.optionalKey(Schema.String),
  Detail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutPartnerEventsRequestEntry" });

export type PutPartnerEventsResultEntry = {
  readonly EventId?: string;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutPartnerEventsResultEntry = Schema.Struct({
  EventId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutPartnerEventsResultEntry" });

export type Condition = {
  readonly Type: string;
  readonly Key: string;
  readonly Value: string;
};

export const Condition = Schema.Struct({
  Type: Schema.String,
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Condition" });

export type PutTargetsResultEntry = {
  readonly TargetId?: string;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutTargetsResultEntry = Schema.Struct({
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutTargetsResultEntry" });

export type RemoveTargetsResultEntry = {
  readonly TargetId?: string;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const RemoveTargetsResultEntry = Schema.Struct({
  TargetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RemoveTargetsResultEntry" });

export type UpdateConnectionBasicAuthRequestParameters = {
  readonly Username?: string;
  readonly Password?: string;
};

export const UpdateConnectionBasicAuthRequestParameters = Schema.Struct({
  Username: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
  Password: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateConnectionBasicAuthRequestParameters" });

export type UpdateConnectionOAuthClientRequestParameters = {
  readonly ClientID?: string;
  readonly ClientSecret?: string;
};

export const UpdateConnectionOAuthClientRequestParameters = Schema.Struct({
  ClientID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateConnectionOAuthClientRequestParameters" });

export type UpdateConnectionOAuthRequestParameters = {
  readonly ClientParameters?: UpdateConnectionOAuthClientRequestParameters;
  readonly AuthorizationEndpoint?: string;
  readonly HttpMethod?: ConnectionOAuthHttpMethod;
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
};

export const UpdateConnectionOAuthRequestParameters = Schema.Struct({
  ClientParameters: Schema.optionalKey(
    UpdateConnectionOAuthClientRequestParameters,
  ),
  AuthorizationEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
        }),
      ),
  ),
  HttpMethod: Schema.optionalKey(ConnectionOAuthHttpMethod),
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "UpdateConnectionOAuthRequestParameters" });

export type UpdateConnectionApiKeyAuthRequestParameters = {
  readonly ApiKeyName?: string;
  readonly ApiKeyValue?: string;
};

export const UpdateConnectionApiKeyAuthRequestParameters = Schema.Struct({
  ApiKeyName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
  ApiKeyValue: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
        }),
      ),
  ),
}).annotate({ identifier: "UpdateConnectionApiKeyAuthRequestParameters" });

export type UpdateConnectionAuthRequestParameters = {
  readonly BasicAuthParameters?: UpdateConnectionBasicAuthRequestParameters;
  readonly OAuthParameters?: UpdateConnectionOAuthRequestParameters;
  readonly ApiKeyAuthParameters?: UpdateConnectionApiKeyAuthRequestParameters;
  readonly InvocationHttpParameters?: ConnectionHttpParameters;
  readonly ConnectivityParameters?: ConnectivityResourceParameters;
};

export const UpdateConnectionAuthRequestParameters = Schema.Struct({
  BasicAuthParameters: Schema.optionalKey(
    UpdateConnectionBasicAuthRequestParameters,
  ),
  OAuthParameters: Schema.optionalKey(UpdateConnectionOAuthRequestParameters),
  ApiKeyAuthParameters: Schema.optionalKey(
    UpdateConnectionApiKeyAuthRequestParameters,
  ),
  InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
  ConnectivityParameters: Schema.optionalKey(ConnectivityResourceParameters),
}).annotate({ identifier: "UpdateConnectionAuthRequestParameters" });

export type ActivateEventSourceRequest = { readonly Name: string };

export const ActivateEventSourceRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
});

export type ConcurrentModificationException = { readonly message?: string };

export const ConcurrentModificationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidStateException = { readonly message?: string };

export const InvalidStateException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OperationDisabledException = { readonly message?: string };

export const OperationDisabledException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InternalException = { readonly message?: string };

export const InternalException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CancelReplayRequest = { readonly ReplayName: string };

export const CancelReplayRequest = Schema.Struct({
  ReplayName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type CancelReplayResponse = {
  readonly ReplayArn?: string;
  readonly State?: ReplayState;
  readonly StateReason?: string;
};

export const CancelReplayResponse = Schema.Struct({
  ReplayArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
});

export type IllegalStatusException = { readonly message?: string };

export const IllegalStatusException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateApiDestinationRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly ConnectionArn: string;
  readonly InvocationEndpoint: string;
  readonly HttpMethod: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
};

export const CreateApiDestinationRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  ConnectionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      }),
    ),
  InvocationEndpoint: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
      }),
    ),
  HttpMethod: ApiDestinationHttpMethod,
  InvocationRateLimitPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type CreateApiDestinationResponse = {
  readonly ApiDestinationArn?: string;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const CreateApiDestinationResponse = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  ApiDestinationState: Schema.optionalKey(ApiDestinationState),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceAlreadyExistsException = { readonly message?: string };

export const ResourceAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateArchiveRequest = {
  readonly ArchiveName: string;
  readonly EventSourceArn: string;
  readonly Description?: string;
  readonly EventPattern?: string;
  readonly RetentionDays?: number;
  readonly KmsKeyIdentifier?: string;
};

export const CreateArchiveRequest = Schema.Struct({
  ArchiveName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(48).annotate({
        expected: "a string with at most 48 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventSourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  RetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
});

export type CreateArchiveResponse = {
  readonly ArchiveArn?: string;
  readonly State?: ArchiveState;
  readonly StateReason?: string;
  readonly CreationTime?: number;
};

export const CreateArchiveResponse = Schema.Struct({
  ArchiveArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type InvalidEventPatternException = { readonly message?: string };

export const InvalidEventPatternException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateConnectionRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly AuthorizationType: ConnectionAuthorizationType;
  readonly AuthParameters: CreateConnectionAuthRequestParameters;
  readonly InvocationConnectivityParameters?: ConnectivityResourceParameters;
  readonly KmsKeyIdentifier?: string;
};

export const CreateConnectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  AuthorizationType: ConnectionAuthorizationType,
  AuthParameters: CreateConnectionAuthRequestParameters,
  InvocationConnectivityParameters: Schema.optionalKey(
    ConnectivityResourceParameters,
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
});

export type CreateConnectionResponse = {
  readonly ConnectionArn?: string;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const CreateConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ThrottlingException = { readonly message?: string };

export const ThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateEndpointRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly RoutingConfig: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: string;
};

export const CreateEndpointRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  RoutingConfig: RoutingConfig,
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: Schema.Array(EndpointEventBus)
    .check(
      Schema.isMinLength(2).annotate({
        expected: "a value with a length of at least 2",
      }),
    )
    .check(
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
});

export type CreateEndpointResponse = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: string;
  readonly State?: EndpointState;
};

export const CreateEndpointResponse = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  RoutingConfig: Schema.optionalKey(RoutingConfig),
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: Schema.optionalKey(
    Schema.Array(EndpointEventBus)
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(EndpointState),
});

export type CreateEventBusRequest = {
  readonly Name: string;
  readonly EventSourceName?: string;
  readonly Description?: string;
  readonly KmsKeyIdentifier?: string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateEventBusRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventSourceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateEventBusResponse = {
  readonly EventBusArn?: string;
  readonly Description?: string;
  readonly KmsKeyIdentifier?: string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
};

export const CreateEventBusResponse = Schema.Struct({
  EventBusArn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
});

export type CreatePartnerEventSourceRequest = {
  readonly Name: string;
  readonly Account: string;
};

export const CreatePartnerEventSourceRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
  Account: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type CreatePartnerEventSourceResponse = {
  readonly EventSourceArn?: string;
};

export const CreatePartnerEventSourceResponse = Schema.Struct({
  EventSourceArn: Schema.optionalKey(Schema.String),
});

export type DeactivateEventSourceRequest = { readonly Name: string };

export const DeactivateEventSourceRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
});

export type DeauthorizeConnectionRequest = { readonly Name: string };

export const DeauthorizeConnectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeauthorizeConnectionResponse = {
  readonly ConnectionArn?: string;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const DeauthorizeConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAuthorizedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DeleteApiDestinationRequest = { readonly Name: string };

export const DeleteApiDestinationRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeleteArchiveRequest = { readonly ArchiveName: string };

export const DeleteArchiveRequest = Schema.Struct({
  ArchiveName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(48).annotate({
        expected: "a string with at most 48 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeleteConnectionRequest = { readonly Name: string };

export const DeleteConnectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeleteConnectionResponse = {
  readonly ConnectionArn?: string;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const DeleteConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAuthorizedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DeleteEndpointRequest = { readonly Name: string };

export const DeleteEndpointRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeleteEventBusRequest = { readonly Name: string };

export const DeleteEventBusRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeletePartnerEventSourceRequest = {
  readonly Name: string;
  readonly Account: string;
};

export const DeletePartnerEventSourceRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
  Account: Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
        expected: "a string matching the RegExp ^\\d{12}$",
      }),
    ),
});

export type DeleteRuleRequest = {
  readonly Name: string;
  readonly EventBusName?: string;
  readonly Force?: boolean;
};

export const DeleteRuleRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ManagedRuleException = { readonly message?: string };

export const ManagedRuleException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DescribeApiDestinationRequest = { readonly Name: string };

export const DescribeApiDestinationRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DescribeApiDestinationResponse = {
  readonly ApiDestinationArn?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly ConnectionArn?: string;
  readonly InvocationEndpoint?: string;
  readonly HttpMethod?: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const DescribeApiDestinationResponse = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  ApiDestinationState: Schema.optionalKey(ApiDestinationState),
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  InvocationEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
        }),
      ),
  ),
  HttpMethod: Schema.optionalKey(ApiDestinationHttpMethod),
  InvocationRateLimitPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeArchiveRequest = { readonly ArchiveName: string };

export const DescribeArchiveRequest = Schema.Struct({
  ArchiveName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(48).annotate({
        expected: "a string with at most 48 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DescribeArchiveResponse = {
  readonly ArchiveArn?: string;
  readonly ArchiveName?: string;
  readonly EventSourceArn?: string;
  readonly Description?: string;
  readonly EventPattern?: string;
  readonly State?: ArchiveState;
  readonly StateReason?: string;
  readonly KmsKeyIdentifier?: string;
  readonly RetentionDays?: number;
  readonly SizeBytes?: number;
  readonly EventCount?: number;
  readonly CreationTime?: number;
};

export const DescribeArchiveResponse = Schema.Struct({
  ArchiveArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  ArchiveName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(48).annotate({
          expected: "a string with at most 48 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  EventSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  RetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  SizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  EventCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeConnectionRequest = { readonly Name: string };

export const DescribeConnectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DescribeConnectionResponse = {
  readonly ConnectionArn?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly InvocationConnectivityParameters?: DescribeConnectionConnectivityParameters;
  readonly ConnectionState?: ConnectionState;
  readonly StateReason?: string;
  readonly AuthorizationType?: ConnectionAuthorizationType;
  readonly SecretArn?: string;
  readonly KmsKeyIdentifier?: string;
  readonly AuthParameters?: ConnectionAuthResponseParameters;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const DescribeConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  InvocationConnectivityParameters: Schema.optionalKey(
    DescribeConnectionConnectivityParameters,
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
  SecretArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:[\\/_+=\\.@\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:[\\/_+=\\.@\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  AuthParameters: Schema.optionalKey(ConnectionAuthResponseParameters),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAuthorizedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeEndpointRequest = {
  readonly Name: string;
  readonly HomeRegion?: string;
};

export const DescribeEndpointRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  HomeRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\-a-z0-9]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\-a-z0-9]+$" },
        ),
      ),
  ),
});

export type DescribeEndpointResponse = {
  readonly Name?: string;
  readonly Description?: string;
  readonly Arn?: string;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: string;
  readonly EndpointId?: string;
  readonly EndpointUrl?: string;
  readonly State?: EndpointState;
  readonly StateReason?: string;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const DescribeEndpointResponse = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  RoutingConfig: Schema.optionalKey(RoutingConfig),
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: Schema.optionalKey(
    Schema.Array(EndpointEventBus)
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
        }),
      ),
  ),
  EndpointUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(https:\\/\\/)?[\\.\\-a-z0-9]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(https:\\/\\/)?[\\.\\-a-z0-9]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(EndpointState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeEventBusRequest = { readonly Name?: string };

export const DescribeEventBusRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export type DescribeEventBusResponse = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly Description?: string;
  readonly KmsKeyIdentifier?: string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Policy?: string;
  readonly LogConfig?: LogConfig;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly ManagedBy?: string;
};

export const DescribeEventBusResponse = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  Policy: Schema.optionalKey(Schema.String),
  LogConfig: Schema.optionalKey(LogConfig),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ManagedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type DescribeEventSourceRequest = { readonly Name: string };

export const DescribeEventSourceRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
});

export type DescribeEventSourceResponse = {
  readonly Arn?: string;
  readonly CreatedBy?: string;
  readonly CreationTime?: number;
  readonly ExpirationTime?: number;
  readonly Name?: string;
  readonly State?: EventSourceState;
};

export const DescribeEventSourceResponse = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreatedBy: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ExpirationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Name: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(EventSourceState),
});

export type DescribePartnerEventSourceRequest = { readonly Name: string };

export const DescribePartnerEventSourceRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
});

export type DescribePartnerEventSourceResponse = {
  readonly Arn?: string;
  readonly Name?: string;
};

export const DescribePartnerEventSourceResponse = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
});

export type DescribeReplayRequest = { readonly ReplayName: string };

export const DescribeReplayRequest = Schema.Struct({
  ReplayName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DescribeReplayResponse = {
  readonly ReplayName?: string;
  readonly ReplayArn?: string;
  readonly Description?: string;
  readonly State?: ReplayState;
  readonly StateReason?: string;
  readonly EventSourceArn?: string;
  readonly Destination?: ReplayDestination;
  readonly EventStartTime?: number;
  readonly EventEndTime?: number;
  readonly EventLastReplayedTime?: number;
  readonly ReplayStartTime?: number;
  readonly ReplayEndTime?: number;
};

export const DescribeReplayResponse = Schema.Struct({
  ReplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ReplayArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  EventSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  Destination: Schema.optionalKey(ReplayDestination),
  EventStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EventEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  EventLastReplayedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReplayStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  ReplayEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type DescribeRuleRequest = {
  readonly Name: string;
  readonly EventBusName?: string;
};

export const DescribeRuleRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export type DescribeRuleResponse = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly EventPattern?: string;
  readonly ScheduleExpression?: string;
  readonly State?: RuleState;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly ManagedBy?: string;
  readonly EventBusName?: string;
  readonly CreatedBy?: string;
};

export const DescribeRuleResponse = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  State: Schema.optionalKey(RuleState),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  ManagedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type DisableRuleRequest = {
  readonly Name: string;
  readonly EventBusName?: string;
};

export const DisableRuleRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export type EnableRuleRequest = {
  readonly Name: string;
  readonly EventBusName?: string;
};

export const EnableRuleRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export type ListApiDestinationsRequest = {
  readonly NamePrefix?: string;
  readonly ConnectionArn?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListApiDestinationsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListApiDestinationsResponse = {
  readonly ApiDestinations?: globalThis.ReadonlyArray<ApiDestination>;
  readonly NextToken?: string;
};

export const ListApiDestinationsResponse = Schema.Struct({
  ApiDestinations: Schema.optionalKey(Schema.Array(ApiDestination)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListArchivesRequest = {
  readonly NamePrefix?: string;
  readonly EventSourceArn?: string;
  readonly State?: ArchiveState;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListArchivesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(48).annotate({
          expected: "a string with at most 48 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  EventSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ArchiveState),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListArchivesResponse = {
  readonly Archives?: globalThis.ReadonlyArray<Archive>;
  readonly NextToken?: string;
};

export const ListArchivesResponse = Schema.Struct({
  Archives: Schema.optionalKey(Schema.Array(Archive)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListConnectionsRequest = {
  readonly NamePrefix?: string;
  readonly ConnectionState?: ConnectionState;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListConnectionsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListConnectionsResponse = {
  readonly Connections?: globalThis.ReadonlyArray<Connection>;
  readonly NextToken?: string;
};

export const ListConnectionsResponse = Schema.Struct({
  Connections: Schema.optionalKey(Schema.Array(Connection)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListEndpointsRequest = {
  readonly NamePrefix?: string;
  readonly HomeRegion?: string;
  readonly NextToken?: string;
  readonly MaxResults?: number;
};

export const ListEndpointsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  HomeRegion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(9).annotate({
        expected: "a string with at least 9 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(20).annotate({
          expected: "a string with at most 20 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\-a-z0-9]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[\\-a-z0-9]+$" },
        ),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListEndpointsResponse = {
  readonly Endpoints?: globalThis.ReadonlyArray<Endpoint>;
  readonly NextToken?: string;
};

export const ListEndpointsResponse = Schema.Struct({
  Endpoints: Schema.optionalKey(Schema.Array(Endpoint)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListEventBusesRequest = {
  readonly NamePrefix?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListEventBusesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListEventBusesResponse = {
  readonly EventBuses?: globalThis.ReadonlyArray<EventBus>;
  readonly NextToken?: string;
};

export const ListEventBusesResponse = Schema.Struct({
  EventBuses: Schema.optionalKey(Schema.Array(EventBus)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListEventSourcesRequest = {
  readonly NamePrefix?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListEventSourcesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListEventSourcesResponse = {
  readonly EventSources?: globalThis.ReadonlyArray<EventSource>;
  readonly NextToken?: string;
};

export const ListEventSourcesResponse = Schema.Struct({
  EventSources: Schema.optionalKey(Schema.Array(EventSource)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListPartnerEventSourceAccountsRequest = {
  readonly EventSourceName: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListPartnerEventSourceAccountsRequest = Schema.Struct({
  EventSourceName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListPartnerEventSourceAccountsResponse = {
  readonly PartnerEventSourceAccounts?: globalThis.ReadonlyArray<PartnerEventSourceAccount>;
  readonly NextToken?: string;
};

export const ListPartnerEventSourceAccountsResponse = Schema.Struct({
  PartnerEventSourceAccounts: Schema.optionalKey(
    Schema.Array(PartnerEventSourceAccount),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListPartnerEventSourcesRequest = {
  readonly NamePrefix: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListPartnerEventSourcesRequest = Schema.Struct({
  NamePrefix: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^aws\\.partner\\/[\\.\\-_A-Za-z0-9]+\\/[/\\.\\-_A-Za-z0-9]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^aws\\.partner\\/[\\.\\-_A-Za-z0-9]+\\/[/\\.\\-_A-Za-z0-9]*$",
      }),
    ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListPartnerEventSourcesResponse = {
  readonly PartnerEventSources?: globalThis.ReadonlyArray<PartnerEventSource>;
  readonly NextToken?: string;
};

export const ListPartnerEventSourcesResponse = Schema.Struct({
  PartnerEventSources: Schema.optionalKey(Schema.Array(PartnerEventSource)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListReplaysRequest = {
  readonly NamePrefix?: string;
  readonly State?: ReplayState;
  readonly EventSourceArn?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListReplaysRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ReplayState),
  EventSourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListReplaysResponse = {
  readonly Replays?: globalThis.ReadonlyArray<Replay>;
  readonly NextToken?: string;
};

export const ListReplaysResponse = Schema.Struct({
  Replays: Schema.optionalKey(Schema.Array(Replay)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListRuleNamesByTargetRequest = {
  readonly TargetArn: string;
  readonly EventBusName?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListRuleNamesByTargetRequest = Schema.Struct({
  TargetArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListRuleNamesByTargetResponse = {
  readonly RuleNames?: globalThis.ReadonlyArray<string>;
  readonly NextToken?: string;
};

export const ListRuleNamesByTargetResponse = Schema.Struct({
  RuleNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListRulesRequest = {
  readonly NamePrefix?: string;
  readonly EventBusName?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListRulesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListRulesResponse = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly NextToken?: string;
};

export const ListRulesResponse = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type ListTagsForResourceRequest = { readonly ResourceARN: string };

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type ListTargetsByRuleRequest = {
  readonly Rule: string;
  readonly EventBusName?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListTargetsByRuleRequest = Schema.Struct({
  Rule: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  Limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
});

export type ListTargetsByRuleResponse = {
  readonly Targets?: globalThis.ReadonlyArray<Target>;
  readonly NextToken?: string;
};

export const ListTargetsByRuleResponse = Schema.Struct({
  Targets: Schema.optionalKey(
    Schema.Array(Target)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
});

export type PutEventsRequest = {
  readonly Entries: globalThis.ReadonlyArray<PutEventsRequestEntry>;
  readonly EndpointId?: string;
};

export const PutEventsRequest = Schema.Struct({
  Entries: Schema.Array(PutEventsRequestEntry)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
        }),
      ),
  ),
});

export type PutEventsResponse = {
  readonly FailedEntryCount?: number;
  readonly Entries?: globalThis.ReadonlyArray<PutEventsResultEntry>;
};

export const PutEventsResponse = Schema.Struct({
  FailedEntryCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Entries: Schema.optionalKey(Schema.Array(PutEventsResultEntry)),
});

export type PutPartnerEventsRequest = {
  readonly Entries: globalThis.ReadonlyArray<PutPartnerEventsRequestEntry>;
};

export const PutPartnerEventsRequest = Schema.Struct({
  Entries: Schema.Array(PutPartnerEventsRequestEntry)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
});

export type PutPartnerEventsResponse = {
  readonly FailedEntryCount?: number;
  readonly Entries?: globalThis.ReadonlyArray<PutPartnerEventsResultEntry>;
};

export const PutPartnerEventsResponse = Schema.Struct({
  FailedEntryCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Entries: Schema.optionalKey(Schema.Array(PutPartnerEventsResultEntry)),
});

export type PutPermissionRequest = {
  readonly EventBusName?: string;
  readonly Action?: string;
  readonly Principal?: string;
  readonly StatementId?: string;
  readonly Condition?: Condition;
  readonly Policy?: string;
};

export const PutPermissionRequest = Schema.Struct({
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Action: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^events:[a-zA-Z]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^events:[a-zA-Z]+$",
        }),
      ),
  ),
  Principal: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(\\d{12}|\\*)$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^(\\d{12}|\\*)$",
        }),
      ),
  ),
  StatementId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
        }),
      ),
  ),
  Condition: Schema.optionalKey(Condition),
  Policy: Schema.optionalKey(Schema.String),
});

export type PolicyLengthExceededException = { readonly message?: string };

export const PolicyLengthExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutRuleRequest = {
  readonly Name: string;
  readonly ScheduleExpression?: string;
  readonly EventPattern?: string;
  readonly State?: RuleState;
  readonly Description?: string;
  readonly RoleArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly EventBusName?: string;
};

export const PutRuleRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  ScheduleExpression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  State: Schema.optionalKey(RuleState),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export type PutRuleResponse = { readonly RuleArn?: string };

export const PutRuleResponse = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  ),
});

export type PutTargetsRequest = {
  readonly Rule: string;
  readonly EventBusName?: string;
  readonly Targets: globalThis.ReadonlyArray<Target>;
};

export const PutTargetsRequest = Schema.Struct({
  Rule: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Targets: Schema.Array(Target)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
});

export type PutTargetsResponse = {
  readonly FailedEntryCount?: number;
  readonly FailedEntries?: globalThis.ReadonlyArray<PutTargetsResultEntry>;
};

export const PutTargetsResponse = Schema.Struct({
  FailedEntryCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedEntries: Schema.optionalKey(Schema.Array(PutTargetsResultEntry)),
});

export type RemovePermissionRequest = {
  readonly StatementId?: string;
  readonly RemoveAllPermissions?: boolean;
  readonly EventBusName?: string;
};

export const RemovePermissionRequest = Schema.Struct({
  StatementId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
        }),
      ),
  ),
  RemoveAllPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});

export type RemoveTargetsRequest = {
  readonly Rule: string;
  readonly EventBusName?: string;
  readonly Ids: globalThis.ReadonlyArray<string>;
  readonly Force?: boolean;
};

export const RemoveTargetsRequest = Schema.Struct({
  Rule: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  EventBusName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Ids: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type RemoveTargetsResponse = {
  readonly FailedEntryCount?: number;
  readonly FailedEntries?: globalThis.ReadonlyArray<RemoveTargetsResultEntry>;
};

export const RemoveTargetsResponse = Schema.Struct({
  FailedEntryCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  FailedEntries: Schema.optionalKey(Schema.Array(RemoveTargetsResultEntry)),
});

export type StartReplayRequest = {
  readonly ReplayName: string;
  readonly Description?: string;
  readonly EventSourceArn: string;
  readonly EventStartTime: number;
  readonly EventEndTime: number;
  readonly Destination: ReplayDestination;
};

export const StartReplayRequest = Schema.Struct({
  ReplayName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  EventSourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
      }),
    ),
  EventStartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EventEndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Destination: ReplayDestination,
});

export type StartReplayResponse = {
  readonly ReplayArn?: string;
  readonly State?: ReplayState;
  readonly StateReason?: string;
  readonly ReplayStartTime?: number;
};

export const StartReplayResponse = Schema.Struct({
  ReplayArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  ReplayStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type TagResourceRequest = {
  readonly ResourceARN: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  Tags: Schema.Array(Tag),
});

export type TestEventPatternRequest = {
  readonly EventPattern: string;
  readonly Event: string;
};

export const TestEventPatternRequest = Schema.Struct({
  EventPattern: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
  ),
  Event: Schema.String,
});

export type TestEventPatternResponse = { readonly Result?: boolean };

export const TestEventPatternResponse = Schema.Struct({
  Result: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type UntagResourceRequest = {
  readonly ResourceARN: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceARN: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
  ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
});

export type UpdateApiDestinationRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly ConnectionArn?: string;
  readonly InvocationEndpoint?: string;
  readonly HttpMethod?: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
};

export const UpdateApiDestinationRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  InvocationEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
        }),
      ),
  ),
  HttpMethod: Schema.optionalKey(ApiDestinationHttpMethod),
  InvocationRateLimitPerSecond: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
});

export type UpdateApiDestinationResponse = {
  readonly ApiDestinationArn?: string;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const UpdateApiDestinationResponse = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  ApiDestinationState: Schema.optionalKey(ApiDestinationState),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type UpdateArchiveRequest = {
  readonly ArchiveName: string;
  readonly Description?: string;
  readonly EventPattern?: string;
  readonly RetentionDays?: number;
  readonly KmsKeyIdentifier?: string;
};

export const UpdateArchiveRequest = Schema.Struct({
  ArchiveName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(48).annotate({
        expected: "a string with at most 48 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  RetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
});

export type UpdateArchiveResponse = {
  readonly ArchiveArn?: string;
  readonly State?: ArchiveState;
  readonly StateReason?: string;
  readonly CreationTime?: number;
};

export const UpdateArchiveResponse = Schema.Struct({
  ArchiveArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
        }),
      ),
  ),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type UpdateConnectionRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly AuthorizationType?: ConnectionAuthorizationType;
  readonly AuthParameters?: UpdateConnectionAuthRequestParameters;
  readonly InvocationConnectivityParameters?: ConnectivityResourceParameters;
  readonly KmsKeyIdentifier?: string;
};

export const UpdateConnectionRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
  AuthParameters: Schema.optionalKey(UpdateConnectionAuthRequestParameters),
  InvocationConnectivityParameters: Schema.optionalKey(
    ConnectivityResourceParameters,
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
});

export type UpdateConnectionResponse = {
  readonly ConnectionArn?: string;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const UpdateConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        }),
      ),
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  LastAuthorizedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type UpdateEndpointRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: string;
};

export const UpdateEndpointRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp(".*", "u")).annotate({
          expected: "a string matching the RegExp .*",
        }),
      ),
  ),
  RoutingConfig: Schema.optionalKey(RoutingConfig),
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: Schema.optionalKey(
    Schema.Array(EndpointEventBus)
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
});

export type UpdateEndpointResponse = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: string;
  readonly EndpointId?: string;
  readonly EndpointUrl?: string;
  readonly State?: EndpointState;
};

export const UpdateEndpointResponse = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  RoutingConfig: Schema.optionalKey(RoutingConfig),
  ReplicationConfig: Schema.optionalKey(ReplicationConfig),
  EventBuses: Schema.optionalKey(
    Schema.Array(EndpointEventBus)
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
        }),
      ),
  ),
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
        }),
      ),
  ),
  EndpointUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(https:\\/\\/)?[\\.\\-a-z0-9]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(https:\\/\\/)?[\\.\\-a-z0-9]+$",
        }),
      ),
  ),
  State: Schema.optionalKey(EndpointState),
});

export type UpdateEventBusRequest = {
  readonly Name?: string;
  readonly KmsKeyIdentifier?: string;
  readonly Description?: string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
};

export const UpdateEventBusRequest = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
});

export type UpdateEventBusResponse = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly KmsKeyIdentifier?: string;
  readonly Description?: string;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
};

export const UpdateEventBusResponse = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[/\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
});
