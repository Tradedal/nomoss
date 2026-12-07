// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { max128CodePoints } from "@nomoss/aws/json-codecs";
import { Schema } from "effect";

export type _String2l59on6wifhbt = string;

export const _String2l59on6wifhbt = Schema.String.check(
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
      new globalThis.RegExp("^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      identifier: "_String2l59on6wifhbt",
    }),
  );

export type _Error2ppvw460fl6gx = { readonly message?: string };

export const _Error2ppvw460fl6gx = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "_Error2ppvw460fl6gx" });

export type _String2h6mgh4pv02se = string;

export const _String2h6mgh4pv02se = Schema.String.check(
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
      identifier: "_String2h6mgh4pv02se",
    }),
  );

export type _String1yyypr4ov351t = string;

export const _String1yyypr4ov351t = Schema.String.check(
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
      identifier: "_String1yyypr4ov351t",
    }),
  );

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

export type _String2doco94oh3tzg = string;

export const _String2doco94oh3tzg = Schema.String.check(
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
      identifier: "_String2doco94oh3tzg",
    }),
  );

export type _String2it9l4dvdf4in = string;

export const _String2it9l4dvdf4in = Schema.String.check(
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
      identifier: "_String2it9l4dvdf4in",
    }),
  );

export type _String2gu51qkn15zrn = string;

export const _String2gu51qkn15zrn = Schema.String.check(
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
      identifier: "_String2gu51qkn15zrn",
    }),
  );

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

export type _String2hletqt0pv27c = string;

export const _String2hletqt0pv27c = Schema.String.check(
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
      identifier: "_String2hletqt0pv27c",
    }),
  );

export type ApiDestinationState = "ACTIVE" | "INACTIVE";

export const ApiDestinationState = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
]).annotate({ identifier: "ApiDestinationState" });

export type _String2uql8rkx5uk5c = string;

export const _String2uql8rkx5uk5c = Schema.String.check(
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
      identifier: "_String2uql8rkx5uk5c",
    }),
  );

export type _String26dzw007shc37 = string;

export const _String26dzw007shc37 = Schema.String.check(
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
      identifier: "_String26dzw007shc37",
    }),
  );

export type _String29vb87ruuj3kf = string;

export const _String29vb87ruuj3kf = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "_String29vb87ruuj3kf",
  }),
);

export type _String2pxzfueo6vtjk = string;

export const _String2pxzfueo6vtjk = Schema.String.check(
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
      identifier: "_String2pxzfueo6vtjk",
    }),
  );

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

export type _String2h6o9a878q30l = string;

export const _String2h6o9a878q30l = Schema.String.check(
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
      identifier: "_String2h6o9a878q30l",
    }),
  );

export type _String214yqkbginff5 = string;

export const _String214yqkbginff5 = Schema.String.annotate({
  format: "password",
})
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
      identifier: "_String214yqkbginff5",
    }),
  );

export type CreateConnectionBasicAuthRequestParameters = {
  readonly Username: _String2h6o9a878q30l;
  readonly Password: _String214yqkbginff5;
};

export const CreateConnectionBasicAuthRequestParameters = Schema.Struct({
  Username: _String2h6o9a878q30l,
  Password: _String214yqkbginff5,
}).annotate({ identifier: "CreateConnectionBasicAuthRequestParameters" });

export type CreateConnectionOAuthClientRequestParameters = {
  readonly ClientID: _String2h6o9a878q30l;
  readonly ClientSecret: _String214yqkbginff5;
};

export const CreateConnectionOAuthClientRequestParameters = Schema.Struct({
  ClientID: _String2h6o9a878q30l,
  ClientSecret: _String214yqkbginff5,
}).annotate({ identifier: "CreateConnectionOAuthClientRequestParameters" });

export type ConnectionOAuthHttpMethod = "GET" | "POST" | "PUT";

export const ConnectionOAuthHttpMethod = Schema.Literals([
  "GET",
  "POST",
  "PUT",
]).annotate({ identifier: "ConnectionOAuthHttpMethod" });

export type _String218x0r5ggi9d7 = string;

export const _String218x0r5ggi9d7 = Schema.String.check(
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
      expected: "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$",
      identifier: "_String218x0r5ggi9d7",
    }),
  );

export type _String2lok6pi4s5xa6 = string;

export const _String2lok6pi4s5xa6 = Schema.String.annotate({
  format: "password",
})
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
      identifier: "_String2lok6pi4s5xa6",
    }),
  );

export type ConnectionHeaderParameter = {
  readonly Key?: _String218x0r5ggi9d7;
  readonly Value?: _String2lok6pi4s5xa6;
  readonly IsValueSecret?: boolean;
};

export const ConnectionHeaderParameter = Schema.Struct({
  Key: Schema.optionalKey(_String218x0r5ggi9d7),
  Value: Schema.optionalKey(_String2lok6pi4s5xa6),
  IsValueSecret: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ConnectionHeaderParameter" });

export type _String2l33mbhg4dakk = string;

export const _String2l33mbhg4dakk = Schema.String.check(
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
      identifier: "_String2l33mbhg4dakk",
    }),
  );

export type _String2d2j4mlgbem21 = string;

export const _String2d2j4mlgbem21 = Schema.String.annotate({
  format: "password",
})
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
      new globalThis.RegExp("^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$",
      identifier: "_String2d2j4mlgbem21",
    }),
  );

export type ConnectionQueryStringParameter = {
  readonly Key?: _String2l33mbhg4dakk;
  readonly Value?: _String2d2j4mlgbem21;
  readonly IsValueSecret?: boolean;
};

export const ConnectionQueryStringParameter = Schema.Struct({
  Key: Schema.optionalKey(_String2l33mbhg4dakk),
  Value: Schema.optionalKey(_String2d2j4mlgbem21),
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
  readonly AuthorizationEndpoint: _String2gu51qkn15zrn;
  readonly HttpMethod: ConnectionOAuthHttpMethod;
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
};

export const CreateConnectionOAuthRequestParameters = Schema.Struct({
  ClientParameters: CreateConnectionOAuthClientRequestParameters,
  AuthorizationEndpoint: _String2gu51qkn15zrn,
  HttpMethod: ConnectionOAuthHttpMethod,
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "CreateConnectionOAuthRequestParameters" });

export type CreateConnectionApiKeyAuthRequestParameters = {
  readonly ApiKeyName: _String2h6o9a878q30l;
  readonly ApiKeyValue: _String214yqkbginff5;
};

export const CreateConnectionApiKeyAuthRequestParameters = Schema.Struct({
  ApiKeyName: _String2h6o9a878q30l,
  ApiKeyValue: _String214yqkbginff5,
}).annotate({ identifier: "CreateConnectionApiKeyAuthRequestParameters" });

export type _String2hlktwfit195s = string;

export const _String2hlktwfit195s = Schema.String.check(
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
      identifier: "_String2hlktwfit195s",
    }),
  );

export type ConnectivityResourceConfigurationArn = {
  readonly ResourceConfigurationArn: _String2hlktwfit195s;
};

export const ConnectivityResourceConfigurationArn = Schema.Struct({
  ResourceConfigurationArn: _String2hlktwfit195s,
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

export type _String2vsnf6dgchvgx = string;

export const _String2vsnf6dgchvgx = Schema.String.check(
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
      identifier: "_String2vsnf6dgchvgx",
    }),
  );

export type Primary = { readonly HealthCheck: _String2vsnf6dgchvgx };

export const Primary = Schema.Struct({
  HealthCheck: _String2vsnf6dgchvgx,
}).annotate({ identifier: "Primary" });

export type _String26tfvk0vhwcb6 = string;

export const _String26tfvk0vhwcb6 = Schema.String.check(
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
      identifier: "_String26tfvk0vhwcb6",
    }),
  );

export type Secondary = { readonly Route: _String26tfvk0vhwcb6 };

export const Secondary = Schema.Struct({
  Route: _String26tfvk0vhwcb6,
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

export type _String2b0lca3up7qpn = string;

export const _String2b0lca3up7qpn = Schema.String.check(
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
      identifier: "_String2b0lca3up7qpn",
    }),
  );

export type EndpointEventBus = { readonly EventBusArn: _String2b0lca3up7qpn };

export const EndpointEventBus = Schema.Struct({
  EventBusArn: _String2b0lca3up7qpn,
}).annotate({ identifier: "EndpointEventBus" });

export type _String26uojsb67hdjy = string;

export const _String26uojsb67hdjy = Schema.String.check(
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
      identifier: "_String26uojsb67hdjy",
    }),
  );

export type _String297zwnhdgr37z = string;

export const _String297zwnhdgr37z = Schema.String.check(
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
      identifier: "_String297zwnhdgr37z",
    }),
  );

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

export type _String26gnzjquo6gkv = string;

export const _String26gnzjquo6gkv = Schema.String.check(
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
      identifier: "_String26gnzjquo6gkv",
    }),
  );

export type _String2esv093ktoxms = string;

export const _String2esv093ktoxms = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "_String2esv093ktoxms",
  }),
);

export type _String2ko41rhelmhbj = string;

export const _String2ko41rhelmhbj = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(1600).annotate({
    expected: "a string with at most 1600 code points",
    identifier: "_String2ko41rhelmhbj",
  }),
);

export type DeadLetterConfig = { readonly Arn?: _String2ko41rhelmhbj };

export const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(_String2ko41rhelmhbj),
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

export type _String2b51q9tud948o = string;

export const _String2b51q9tud948o = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(max128CodePoints.annotate({ identifier: "_String2b51q9tud948o" }));

export type _String2pox0cge86s9p = string;

export const _String2pox0cge86s9p = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "_String2pox0cge86s9p",
  }),
);

export type Tag = {
  readonly Key: _String2b51q9tud948o;
  readonly Value: _String2pox0cge86s9p;
};

export const Tag = Schema.Struct({
  Key: _String2b51q9tud948o,
  Value: _String2pox0cge86s9p,
}).annotate({ identifier: "Tag" });

export type _String2gn16v7p0dnjf = string;

export const _String2gn16v7p0dnjf = Schema.String.check(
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
      identifier: "_String2gn16v7p0dnjf",
    }),
  );

export type _String2af4pbibgk7mo = string;

export const _String2af4pbibgk7mo = Schema.String.check(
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
      identifier: "_String2af4pbibgk7mo",
    }),
  );

export type _String2411cqxpuprxv = string;

export const _String2411cqxpuprxv = Schema.String.check(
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
      identifier: "_String2411cqxpuprxv",
    }),
  );

export type DescribeConnectionResourceParameters = {
  readonly ResourceConfigurationArn: _String2hlktwfit195s;
  readonly ResourceAssociationArn: _String2411cqxpuprxv;
};

export const DescribeConnectionResourceParameters = Schema.Struct({
  ResourceConfigurationArn: _String2hlktwfit195s,
  ResourceAssociationArn: _String2411cqxpuprxv,
}).annotate({ identifier: "DescribeConnectionResourceParameters" });

export type DescribeConnectionConnectivityParameters = {
  readonly ResourceParameters: DescribeConnectionResourceParameters;
};

export const DescribeConnectionConnectivityParameters = Schema.Struct({
  ResourceParameters: DescribeConnectionResourceParameters,
}).annotate({ identifier: "DescribeConnectionConnectivityParameters" });

export type _String25yu05e56gxvn = string;

export const _String25yu05e56gxvn = Schema.String.check(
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
      identifier: "_String25yu05e56gxvn",
    }),
  );

export type ConnectionBasicAuthResponseParameters = {
  readonly Username?: _String2h6o9a878q30l;
};

export const ConnectionBasicAuthResponseParameters = Schema.Struct({
  Username: Schema.optionalKey(_String2h6o9a878q30l),
}).annotate({ identifier: "ConnectionBasicAuthResponseParameters" });

export type ConnectionOAuthClientResponseParameters = {
  readonly ClientID?: _String2h6o9a878q30l;
};

export const ConnectionOAuthClientResponseParameters = Schema.Struct({
  ClientID: Schema.optionalKey(_String2h6o9a878q30l),
}).annotate({ identifier: "ConnectionOAuthClientResponseParameters" });

export type ConnectionOAuthResponseParameters = {
  readonly ClientParameters?: ConnectionOAuthClientResponseParameters;
  readonly AuthorizationEndpoint?: _String2gu51qkn15zrn;
  readonly HttpMethod?: ConnectionOAuthHttpMethod;
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
};

export const ConnectionOAuthResponseParameters = Schema.Struct({
  ClientParameters: Schema.optionalKey(ConnectionOAuthClientResponseParameters),
  AuthorizationEndpoint: Schema.optionalKey(_String2gu51qkn15zrn),
  HttpMethod: Schema.optionalKey(ConnectionOAuthHttpMethod),
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "ConnectionOAuthResponseParameters" });

export type ConnectionApiKeyAuthResponseParameters = {
  readonly ApiKeyName?: _String2h6o9a878q30l;
};

export const ConnectionApiKeyAuthResponseParameters = Schema.Struct({
  ApiKeyName: Schema.optionalKey(_String2h6o9a878q30l),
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

export type _String22enlx4kixhj5 = string;

export const _String22enlx4kixhj5 = Schema.String.check(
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
      identifier: "_String22enlx4kixhj5",
    }),
  );

export type _String24mw31020zjpv = string;

export const _String24mw31020zjpv = Schema.String.check(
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
      expected: "a string matching the RegExp ^(https:\\/\\/)?[\\.\\-a-z0-9]+$",
      identifier: "_String24mw31020zjpv",
    }),
  );

export type _String1ycmuxsg2vs47 = string;

export const _String1ycmuxsg2vs47 = Schema.String.check(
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
      identifier: "_String1ycmuxsg2vs47",
    }),
  );

export type EventSourceState = "PENDING" | "ACTIVE" | "DELETED";

export const EventSourceState = Schema.Literals([
  "PENDING",
  "ACTIVE",
  "DELETED",
]).annotate({ identifier: "EventSourceState" });

export type ReplayDestination = {
  readonly Arn: _String2ko41rhelmhbj;
  readonly FilterArns?: globalThis.ReadonlyArray<_String2ko41rhelmhbj>;
};

export const ReplayDestination = Schema.Struct({
  Arn: _String2ko41rhelmhbj,
  FilterArns: Schema.optionalKey(Schema.Array(_String2ko41rhelmhbj)),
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

export type _String2qo1dm7yw2p9q = string;

export const _String2qo1dm7yw2p9q = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "_String2qo1dm7yw2p9q",
  }),
);

export type ApiDestination = {
  readonly ApiDestinationArn?: _String2hletqt0pv27c;
  readonly Name?: _String2h6mgh4pv02se;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly InvocationEndpoint?: _String2gu51qkn15zrn;
  readonly HttpMethod?: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const ApiDestination = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(_String2hletqt0pv27c),
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  ApiDestinationState: Schema.optionalKey(ApiDestinationState),
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
  InvocationEndpoint: Schema.optionalKey(_String2gu51qkn15zrn),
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
  readonly ArchiveName?: _String2uql8rkx5uk5c;
  readonly EventSourceArn?: _String26dzw007shc37;
  readonly State?: ArchiveState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly RetentionDays?: number;
  readonly SizeBytes?: number;
  readonly EventCount?: number;
  readonly CreationTime?: number;
};

export const Archive = Schema.Struct({
  ArchiveName: Schema.optionalKey(_String2uql8rkx5uk5c),
  EventSourceArn: Schema.optionalKey(_String26dzw007shc37),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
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
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly Name?: _String2h6mgh4pv02se;
  readonly ConnectionState?: ConnectionState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly AuthorizationType?: ConnectionAuthorizationType;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const Connection = Schema.Struct({
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  ConnectionState: Schema.optionalKey(ConnectionState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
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
  readonly Name?: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly Arn?: _String297zwnhdgr37z;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: _String26uojsb67hdjy;
  readonly EndpointId?: _String22enlx4kixhj5;
  readonly EndpointUrl?: _String24mw31020zjpv;
  readonly State?: EndpointState;
  readonly StateReason?: _String1ycmuxsg2vs47;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const Endpoint = Schema.Struct({
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  Arn: Schema.optionalKey(_String297zwnhdgr37z),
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
  RoleArn: Schema.optionalKey(_String26uojsb67hdjy),
  EndpointId: Schema.optionalKey(_String22enlx4kixhj5),
  EndpointUrl: Schema.optionalKey(_String24mw31020zjpv),
  State: Schema.optionalKey(EndpointState),
  StateReason: Schema.optionalKey(_String1ycmuxsg2vs47),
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
  readonly Description?: _String2esv093ktoxms;
  readonly Policy?: string;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly ManagedBy?: _String2b51q9tud948o;
};

export const EventBus = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(_String2esv093ktoxms),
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
  ManagedBy: Schema.optionalKey(_String2b51q9tud948o),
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
  readonly Account?: _String2gn16v7p0dnjf;
  readonly CreationTime?: number;
  readonly ExpirationTime?: number;
  readonly State?: EventSourceState;
};

export const PartnerEventSourceAccount = Schema.Struct({
  Account: Schema.optionalKey(_String2gn16v7p0dnjf),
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

export type _String2sythrppb8mqm = string;

export const _String2sythrppb8mqm = Schema.String.check(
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
      identifier: "_String2sythrppb8mqm",
    }),
  );

export type PartnerEventSource = {
  readonly Arn?: string;
  readonly Name?: string;
};

export const PartnerEventSource = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PartnerEventSource" });

export type Replay = {
  readonly ReplayName?: _String2h6mgh4pv02se;
  readonly EventSourceArn?: _String26dzw007shc37;
  readonly State?: ReplayState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly EventStartTime?: number;
  readonly EventEndTime?: number;
  readonly EventLastReplayedTime?: number;
  readonly ReplayStartTime?: number;
  readonly ReplayEndTime?: number;
};

export const Replay = Schema.Struct({
  ReplayName: Schema.optionalKey(_String2h6mgh4pv02se),
  EventSourceArn: Schema.optionalKey(_String26dzw007shc37),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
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
  readonly Name?: _String2h6mgh4pv02se;
  readonly Arn?: _String2ko41rhelmhbj;
  readonly EventPattern?: _String29vb87ruuj3kf;
  readonly State?: RuleState;
  readonly Description?: _String2esv093ktoxms;
  readonly ScheduleExpression?: _String2pox0cge86s9p;
  readonly RoleArn?: _String2ko41rhelmhbj;
  readonly ManagedBy?: _String2b51q9tud948o;
  readonly EventBusName?: _String26gnzjquo6gkv;
};

export const Rule = Schema.Struct({
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Arn: Schema.optionalKey(_String2ko41rhelmhbj),
  EventPattern: Schema.optionalKey(_String29vb87ruuj3kf),
  State: Schema.optionalKey(RuleState),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  ScheduleExpression: Schema.optionalKey(_String2pox0cge86s9p),
  RoleArn: Schema.optionalKey(_String2ko41rhelmhbj),
  ManagedBy: Schema.optionalKey(_String2b51q9tud948o),
  EventBusName: Schema.optionalKey(_String26gnzjquo6gkv),
}).annotate({ identifier: "Rule" });

export type _String2aj5jacxh3g6r = string;

export const _String2aj5jacxh3g6r = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(8192).annotate({
    expected: "a string with at most 8192 code points",
    identifier: "_String2aj5jacxh3g6r",
  }),
);

export type TransformerPaths = { readonly [x: string]: _String2pox0cge86s9p };

export const TransformerPaths = Schema.Record(
  Schema.String,
  _String2pox0cge86s9p,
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

export type _String2b7hrukec3176 = string;

export const _String2b7hrukec3176 = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(8192).annotate({
    expected: "a string with at most 8192 code points",
    identifier: "_String2b7hrukec3176",
  }),
);

export type InputTransformer = {
  readonly InputPathsMap?: TransformerPaths;
  readonly InputTemplate: _String2b7hrukec3176;
};

export const InputTransformer = Schema.Struct({
  InputPathsMap: Schema.optionalKey(TransformerPaths),
  InputTemplate: _String2b7hrukec3176,
}).annotate({ identifier: "InputTransformer" });

export type KinesisParameters = {
  readonly PartitionKeyPath: _String2pox0cge86s9p;
};

export const KinesisParameters = Schema.Struct({
  PartitionKeyPath: _String2pox0cge86s9p,
}).annotate({ identifier: "KinesisParameters" });

export type _String2p5ws6cnxfppg = string;

export const _String2p5ws6cnxfppg = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
)
  .check(max128CodePoints)
  .check(
    Schema.isPattern(
      new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$",
      identifier: "_String2p5ws6cnxfppg",
    }),
  );

export type _String2kf2le5wn1rwd = string;

export const _String2kf2le5wn1rwd = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "_String2kf2le5wn1rwd",
  }),
);

export type RunCommandTarget = {
  readonly Key: _String2p5ws6cnxfppg;
  readonly Values: globalThis.ReadonlyArray<_String2kf2le5wn1rwd>;
};

export const RunCommandTarget = Schema.Struct({
  Key: _String2p5ws6cnxfppg,
  Values: Schema.Array(_String2kf2le5wn1rwd)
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

export type _String1y7tp8sjujoxk = string;

export const _String1y7tp8sjujoxk = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "_String1y7tp8sjujoxk",
  }),
);

export type CapacityProviderStrategyItem = {
  readonly capacityProvider: _String1y7tp8sjujoxk;
  readonly weight?: number;
  readonly base?: number;
};

export const CapacityProviderStrategyItem = Schema.Struct({
  capacityProvider: _String1y7tp8sjujoxk,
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

export type _String2r5seg68mg3le = string;

export const _String2r5seg68mg3le = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(2000).annotate({
    expected: "a string with at most 2000 code points",
    identifier: "_String2r5seg68mg3le",
  }),
);

export type PlacementConstraint = {
  readonly type?: PlacementConstraintType;
  readonly expression?: _String2r5seg68mg3le;
};

export const PlacementConstraint = Schema.Struct({
  type: Schema.optionalKey(PlacementConstraintType),
  expression: Schema.optionalKey(_String2r5seg68mg3le),
}).annotate({ identifier: "PlacementConstraint" });

export type PlacementStrategyType = "random" | "spread" | "binpack";

export const PlacementStrategyType = Schema.Literals([
  "random",
  "spread",
  "binpack",
]).annotate({ identifier: "PlacementStrategyType" });

export type _String2gndawza14j3i = string;

export const _String2gndawza14j3i = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "_String2gndawza14j3i",
  }),
);

export type PlacementStrategy = {
  readonly type?: PlacementStrategyType;
  readonly field?: _String2gndawza14j3i;
};

export const PlacementStrategy = Schema.Struct({
  type: Schema.optionalKey(PlacementStrategyType),
  field: Schema.optionalKey(_String2gndawza14j3i),
}).annotate({ identifier: "PlacementStrategy" });

export type PropagateTags = "TASK_DEFINITION";

export const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  identifier: "PropagateTags",
});

export type _String2j11sd2yfddrc = string;

export const _String2j11sd2yfddrc = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "_String2j11sd2yfddrc",
  }),
);

export type EcsParameters = {
  readonly TaskDefinitionArn: _String2ko41rhelmhbj;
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
  readonly ReferenceId?: _String2j11sd2yfddrc;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const EcsParameters = Schema.Struct({
  TaskDefinitionArn: _String2ko41rhelmhbj,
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
  ReferenceId: Schema.optionalKey(_String2j11sd2yfddrc),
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

export type _String21tf3xlqh32dp = string;

export const _String21tf3xlqh32dp = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "_String21tf3xlqh32dp",
  }),
);

export type SqsParameters = { readonly MessageGroupId?: _String21tf3xlqh32dp };

export const SqsParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(_String21tf3xlqh32dp),
}).annotate({ identifier: "SqsParameters" });

export type _String25xufqztx5cx2 = string;

export const _String25xufqztx5cx2 = Schema.String.check(
  Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")).annotate({
    expected: "a string matching the RegExp ^(?!\\s*$).+$",
    identifier: "_String25xufqztx5cx2",
  }),
);

export type _String2lx4zv002m2q1 = string;

export const _String2lx4zv002m2q1 = Schema.String.check(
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
      identifier: "_String2lx4zv002m2q1",
    }),
  );

export type HeaderParametersMap = {
  readonly [x: string]: _String2lx4zv002m2q1;
};

export const HeaderParametersMap = Schema.Record(
  Schema.String,
  _String2lx4zv002m2q1,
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

export type _String2gvwt6wn3v1zy = string;

export const _String2gvwt6wn3v1zy = Schema.String.check(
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
      new globalThis.RegExp("^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$",
      identifier: "_String2gvwt6wn3v1zy",
    }),
  );

export type QueryStringParametersMap = {
  readonly [x: string]: _String2gvwt6wn3v1zy;
};

export const QueryStringParametersMap = Schema.Record(
  Schema.String,
  _String2gvwt6wn3v1zy,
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
  readonly PathParameterValues?: globalThis.ReadonlyArray<_String25xufqztx5cx2>;
  readonly HeaderParameters?: HeaderParametersMap;
  readonly QueryStringParameters?: QueryStringParametersMap;
};

export const HttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(Schema.Array(_String25xufqztx5cx2)),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap),
}).annotate({ identifier: "HttpParameters" });

export type _String2b24ufrf18hd5 = string;

export const _String2b24ufrf18hd5 = Schema.String.check(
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
      identifier: "_String2b24ufrf18hd5",
    }),
  );

export type _String2929ogn0ivgec = string;

export const _String2929ogn0ivgec = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "_String2929ogn0ivgec",
  }),
);

export type _String282dwye6k5hau = string;

export const _String282dwye6k5hau = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(100000).annotate({
      expected: "a string with at most 100000 code points",
      identifier: "_String282dwye6k5hau",
    }),
  );

export type _String2lk3vqbsifo9t = string;

export const _String2lk3vqbsifo9t = Schema.String.check(
  Schema.isMinLength(1).annotate({
    expected: "a value with a length of at least 1",
  }),
).check(
  Schema.isMaxCodePoints(500).annotate({
    expected: "a string with at most 500 code points",
    identifier: "_String2lk3vqbsifo9t",
  }),
);

export type RedshiftDataParameters = {
  readonly SecretManagerArn?: _String2b24ufrf18hd5;
  readonly Database: _String2929ogn0ivgec;
  readonly DbUser?: _String2b51q9tud948o;
  readonly Sql?: _String282dwye6k5hau;
  readonly StatementName?: _String2lk3vqbsifo9t;
  readonly WithEvent?: boolean;
  readonly Sqls?: globalThis.ReadonlyArray<_String282dwye6k5hau>;
};

export const RedshiftDataParameters = Schema.Struct({
  SecretManagerArn: Schema.optionalKey(_String2b24ufrf18hd5),
  Database: _String2929ogn0ivgec,
  DbUser: Schema.optionalKey(_String2b51q9tud948o),
  Sql: Schema.optionalKey(_String282dwye6k5hau),
  StatementName: Schema.optionalKey(_String2lk3vqbsifo9t),
  WithEvent: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  Sqls: Schema.optionalKey(
    Schema.Array(_String282dwye6k5hau)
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

export type _String2guzim6ttqqyz = string;

export const _String2guzim6ttqqyz = Schema.String.check(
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
      identifier: "_String2guzim6ttqqyz",
    }),
  );

export type SageMakerPipelineParameter = {
  readonly Name: _String2guzim6ttqqyz;
  readonly Value: _String2j11sd2yfddrc;
};

export const SageMakerPipelineParameter = Schema.Struct({
  Name: _String2guzim6ttqqyz,
  Value: _String2j11sd2yfddrc,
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

export type _String2rlahh2yymahq = string;

export const _String2rlahh2yymahq = Schema.String.annotate({
  format: "password",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(1048576).annotate({
      expected: "a string with at most 1048576 code points",
      identifier: "_String2rlahh2yymahq",
    }),
  );

export type AppSyncParameters = {
  readonly GraphQLOperation?: _String2rlahh2yymahq;
};

export const AppSyncParameters = Schema.Struct({
  GraphQLOperation: Schema.optionalKey(_String2rlahh2yymahq),
}).annotate({ identifier: "AppSyncParameters" });

export type Target = {
  readonly Id: _String2h6mgh4pv02se;
  readonly Arn: _String2ko41rhelmhbj;
  readonly RoleArn?: _String2ko41rhelmhbj;
  readonly Input?: _String2aj5jacxh3g6r;
  readonly InputPath?: _String2pox0cge86s9p;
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
  Id: _String2h6mgh4pv02se,
  Arn: _String2ko41rhelmhbj,
  RoleArn: Schema.optionalKey(_String2ko41rhelmhbj),
  Input: Schema.optionalKey(_String2aj5jacxh3g6r),
  InputPath: Schema.optionalKey(_String2pox0cge86s9p),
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

export type _String2ppjpyn5amdds = string;

export const _String2ppjpyn5amdds = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "_String2ppjpyn5amdds",
  }),
);

export type _String2nfwljeargz62 = string;

export const _String2nfwljeargz62 = Schema.String.check(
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
      identifier: "_String2nfwljeargz62",
    }),
  );

export type PutEventsRequestEntry = {
  readonly Time?: number;
  readonly Source?: string;
  readonly Resources?: globalThis.ReadonlyArray<_String2ppjpyn5amdds>;
  readonly DetailType?: string;
  readonly Detail?: string;
  readonly EventBusName?: _String2nfwljeargz62;
  readonly TraceHeader?: _String2lk3vqbsifo9t;
};

export const PutEventsRequestEntry = Schema.Struct({
  Time: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Source: Schema.optionalKey(Schema.String),
  Resources: Schema.optionalKey(Schema.Array(_String2ppjpyn5amdds)),
  DetailType: Schema.optionalKey(Schema.String),
  Detail: Schema.optionalKey(Schema.String),
  EventBusName: Schema.optionalKey(_String2nfwljeargz62),
  TraceHeader: Schema.optionalKey(_String2lk3vqbsifo9t),
}).annotate({ identifier: "PutEventsRequestEntry" });

export type _String261bkc0ducdoz = string;

export const _String261bkc0ducdoz = Schema.String.check(
  Schema.isMinCodePoints(0).annotate({
    expected: "a string with at least 0 code points",
  }),
).check(
  Schema.isMaxCodePoints(64).annotate({
    expected: "a string with at most 64 code points",
    identifier: "_String261bkc0ducdoz",
  }),
);

export type PutEventsResultEntry = {
  readonly EventId?: _String261bkc0ducdoz;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutEventsResultEntry = Schema.Struct({
  EventId: Schema.optionalKey(_String261bkc0ducdoz),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutEventsResultEntry" });

export type PutPartnerEventsRequestEntry = {
  readonly Time?: number;
  readonly Source?: _String2l59on6wifhbt;
  readonly Resources?: globalThis.ReadonlyArray<_String2ppjpyn5amdds>;
  readonly DetailType?: string;
  readonly Detail?: string;
};

export const PutPartnerEventsRequestEntry = Schema.Struct({
  Time: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  Source: Schema.optionalKey(_String2l59on6wifhbt),
  Resources: Schema.optionalKey(Schema.Array(_String2ppjpyn5amdds)),
  DetailType: Schema.optionalKey(Schema.String),
  Detail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutPartnerEventsRequestEntry" });

export type PutPartnerEventsResultEntry = {
  readonly EventId?: _String261bkc0ducdoz;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutPartnerEventsResultEntry = Schema.Struct({
  EventId: Schema.optionalKey(_String261bkc0ducdoz),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutPartnerEventsResultEntry" });

export type _String2o4ulnniawc6a = string;

export const _String2o4ulnniawc6a = Schema.String.check(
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
      identifier: "_String2o4ulnniawc6a",
    }),
  );

export type _String2k44rxg3i1xn1 = string;

export const _String2k44rxg3i1xn1 = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^events:[a-zA-Z]+$", "u")).annotate(
      {
        expected: "a string matching the RegExp ^events:[a-zA-Z]+$",
        identifier: "_String2k44rxg3i1xn1",
      },
    ),
  );

export type _String22k3rq6xaje4d = string;

export const _String22k3rq6xaje4d = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^(\\d{12}|\\*)$", "u")).annotate({
      expected: "a string matching the RegExp ^(\\d{12}|\\*)$",
      identifier: "_String22k3rq6xaje4d",
    }),
  );

export type _String2grqb9b68zdsl = string;

export const _String2grqb9b68zdsl = Schema.String.check(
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
    Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate({
      expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$",
      identifier: "_String2grqb9b68zdsl",
    }),
  );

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
  readonly TargetId?: _String2h6mgh4pv02se;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const PutTargetsResultEntry = Schema.Struct({
  TargetId: Schema.optionalKey(_String2h6mgh4pv02se),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PutTargetsResultEntry" });

export type RemoveTargetsResultEntry = {
  readonly TargetId?: _String2h6mgh4pv02se;
  readonly ErrorCode?: string;
  readonly ErrorMessage?: string;
};

export const RemoveTargetsResultEntry = Schema.Struct({
  TargetId: Schema.optionalKey(_String2h6mgh4pv02se),
  ErrorCode: Schema.optionalKey(Schema.String),
  ErrorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RemoveTargetsResultEntry" });

export type UpdateConnectionBasicAuthRequestParameters = {
  readonly Username?: _String2h6o9a878q30l;
  readonly Password?: _String214yqkbginff5;
};

export const UpdateConnectionBasicAuthRequestParameters = Schema.Struct({
  Username: Schema.optionalKey(_String2h6o9a878q30l),
  Password: Schema.optionalKey(_String214yqkbginff5),
}).annotate({ identifier: "UpdateConnectionBasicAuthRequestParameters" });

export type UpdateConnectionOAuthClientRequestParameters = {
  readonly ClientID?: _String2h6o9a878q30l;
  readonly ClientSecret?: _String214yqkbginff5;
};

export const UpdateConnectionOAuthClientRequestParameters = Schema.Struct({
  ClientID: Schema.optionalKey(_String2h6o9a878q30l),
  ClientSecret: Schema.optionalKey(_String214yqkbginff5),
}).annotate({ identifier: "UpdateConnectionOAuthClientRequestParameters" });

export type UpdateConnectionOAuthRequestParameters = {
  readonly ClientParameters?: UpdateConnectionOAuthClientRequestParameters;
  readonly AuthorizationEndpoint?: _String2gu51qkn15zrn;
  readonly HttpMethod?: ConnectionOAuthHttpMethod;
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
};

export const UpdateConnectionOAuthRequestParameters = Schema.Struct({
  ClientParameters: Schema.optionalKey(
    UpdateConnectionOAuthClientRequestParameters,
  ),
  AuthorizationEndpoint: Schema.optionalKey(_String2gu51qkn15zrn),
  HttpMethod: Schema.optionalKey(ConnectionOAuthHttpMethod),
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "UpdateConnectionOAuthRequestParameters" });

export type UpdateConnectionApiKeyAuthRequestParameters = {
  readonly ApiKeyName?: _String2h6o9a878q30l;
  readonly ApiKeyValue?: _String214yqkbginff5;
};

export const UpdateConnectionApiKeyAuthRequestParameters = Schema.Struct({
  ApiKeyName: Schema.optionalKey(_String2h6o9a878q30l),
  ApiKeyValue: Schema.optionalKey(_String214yqkbginff5),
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

export type ActivateEventSourceRequest = {
  readonly Name: _String2l59on6wifhbt;
};

export const ActivateEventSourceRequest = Schema.Struct({
  Name: _String2l59on6wifhbt,
});

export type ConcurrentModificationException = _Error2ppvw460fl6gx;

export const ConcurrentModificationException = _Error2ppvw460fl6gx;

export type InvalidStateException = _Error2ppvw460fl6gx;

export const InvalidStateException = _Error2ppvw460fl6gx;

export type OperationDisabledException = _Error2ppvw460fl6gx;

export const OperationDisabledException = _Error2ppvw460fl6gx;

export type ResourceNotFoundException = _Error2ppvw460fl6gx;

export const ResourceNotFoundException = _Error2ppvw460fl6gx;

export type InternalException = _Error2ppvw460fl6gx;

export const InternalException = _Error2ppvw460fl6gx;

export type CancelReplayRequest = { readonly ReplayName: _String2h6mgh4pv02se };

export const CancelReplayRequest = Schema.Struct({
  ReplayName: _String2h6mgh4pv02se,
});

export type CancelReplayResponse = {
  readonly ReplayArn?: _String1yyypr4ov351t;
  readonly State?: ReplayState;
  readonly StateReason?: _String2doco94oh3tzg;
};

export const CancelReplayResponse = Schema.Struct({
  ReplayArn: Schema.optionalKey(_String1yyypr4ov351t),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
});

export type IllegalStatusException = _Error2ppvw460fl6gx;

export const IllegalStatusException = _Error2ppvw460fl6gx;

export type CreateApiDestinationRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly ConnectionArn: _String2it9l4dvdf4in;
  readonly InvocationEndpoint: _String2gu51qkn15zrn;
  readonly HttpMethod: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
};

export const CreateApiDestinationRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  ConnectionArn: _String2it9l4dvdf4in,
  InvocationEndpoint: _String2gu51qkn15zrn,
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
  readonly ApiDestinationArn?: _String2hletqt0pv27c;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const CreateApiDestinationResponse = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(_String2hletqt0pv27c),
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

export type LimitExceededException = _Error2ppvw460fl6gx;

export const LimitExceededException = _Error2ppvw460fl6gx;

export type ResourceAlreadyExistsException = _Error2ppvw460fl6gx;

export const ResourceAlreadyExistsException = _Error2ppvw460fl6gx;

export type CreateArchiveRequest = {
  readonly ArchiveName: _String2uql8rkx5uk5c;
  readonly EventSourceArn: _String26dzw007shc37;
  readonly Description?: _String2doco94oh3tzg;
  readonly EventPattern?: _String29vb87ruuj3kf;
  readonly RetentionDays?: number;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
};

export const CreateArchiveRequest = Schema.Struct({
  ArchiveName: _String2uql8rkx5uk5c,
  EventSourceArn: _String26dzw007shc37,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  EventPattern: Schema.optionalKey(_String29vb87ruuj3kf),
  RetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
});

export type CreateArchiveResponse = {
  readonly ArchiveArn?: _String26dzw007shc37;
  readonly State?: ArchiveState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly CreationTime?: number;
};

export const CreateArchiveResponse = Schema.Struct({
  ArchiveArn: Schema.optionalKey(_String26dzw007shc37),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type InvalidEventPatternException = _Error2ppvw460fl6gx;

export const InvalidEventPatternException = _Error2ppvw460fl6gx;

export type CreateConnectionRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly AuthorizationType: ConnectionAuthorizationType;
  readonly AuthParameters: CreateConnectionAuthRequestParameters;
  readonly InvocationConnectivityParameters?: ConnectivityResourceParameters;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
};

export const CreateConnectionRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  AuthorizationType: ConnectionAuthorizationType,
  AuthParameters: CreateConnectionAuthRequestParameters,
  InvocationConnectivityParameters: Schema.optionalKey(
    ConnectivityResourceParameters,
  ),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
});

export type CreateConnectionResponse = {
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const CreateConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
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

export type AccessDeniedException = _Error2ppvw460fl6gx;

export const AccessDeniedException = _Error2ppvw460fl6gx;

export type ThrottlingException = _Error2ppvw460fl6gx;

export const ThrottlingException = _Error2ppvw460fl6gx;

export type CreateEndpointRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly RoutingConfig: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: _String26uojsb67hdjy;
};

export const CreateEndpointRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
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
  RoleArn: Schema.optionalKey(_String26uojsb67hdjy),
});

export type CreateEndpointResponse = {
  readonly Name?: _String2h6mgh4pv02se;
  readonly Arn?: _String297zwnhdgr37z;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: _String26uojsb67hdjy;
  readonly State?: EndpointState;
};

export const CreateEndpointResponse = Schema.Struct({
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Arn: Schema.optionalKey(_String297zwnhdgr37z),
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
  RoleArn: Schema.optionalKey(_String26uojsb67hdjy),
  State: Schema.optionalKey(EndpointState),
});

export type CreateEventBusRequest = {
  readonly Name: _String26gnzjquo6gkv;
  readonly EventSourceName?: _String2l59on6wifhbt;
  readonly Description?: _String2esv093ktoxms;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateEventBusRequest = Schema.Struct({
  Name: _String26gnzjquo6gkv,
  EventSourceName: Schema.optionalKey(_String2l59on6wifhbt),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type CreateEventBusResponse = {
  readonly EventBusArn?: string;
  readonly Description?: _String2esv093ktoxms;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
};

export const CreateEventBusResponse = Schema.Struct({
  EventBusArn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
});

export type CreatePartnerEventSourceRequest = {
  readonly Name: _String2l59on6wifhbt;
  readonly Account: _String2gn16v7p0dnjf;
};

export const CreatePartnerEventSourceRequest = Schema.Struct({
  Name: _String2l59on6wifhbt,
  Account: _String2gn16v7p0dnjf,
});

export type CreatePartnerEventSourceResponse = {
  readonly EventSourceArn?: string;
};

export const CreatePartnerEventSourceResponse = Schema.Struct({
  EventSourceArn: Schema.optionalKey(Schema.String),
});

export type DeactivateEventSourceRequest = {
  readonly Name: _String2l59on6wifhbt;
};

export const DeactivateEventSourceRequest = Schema.Struct({
  Name: _String2l59on6wifhbt,
});

export type DeauthorizeConnectionRequest = {
  readonly Name: _String2h6mgh4pv02se;
};

export const DeauthorizeConnectionRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
});

export type DeauthorizeConnectionResponse = {
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const DeauthorizeConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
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

export type DeleteApiDestinationRequest = {
  readonly Name: _String2h6mgh4pv02se;
};

export const DeleteApiDestinationRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
});

export type DeleteArchiveRequest = {
  readonly ArchiveName: _String2uql8rkx5uk5c;
};

export const DeleteArchiveRequest = Schema.Struct({
  ArchiveName: _String2uql8rkx5uk5c,
});

export type DeleteConnectionRequest = { readonly Name: _String2h6mgh4pv02se };

export const DeleteConnectionRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
});

export type DeleteConnectionResponse = {
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const DeleteConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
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

export type DeleteEndpointRequest = { readonly Name: _String2h6mgh4pv02se };

export const DeleteEndpointRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
});

export type DeleteEventBusRequest = { readonly Name: _String26gnzjquo6gkv };

export const DeleteEventBusRequest = Schema.Struct({
  Name: _String26gnzjquo6gkv,
});

export type DeletePartnerEventSourceRequest = {
  readonly Name: _String2l59on6wifhbt;
  readonly Account: _String2gn16v7p0dnjf;
};

export const DeletePartnerEventSourceRequest = Schema.Struct({
  Name: _String2l59on6wifhbt,
  Account: _String2gn16v7p0dnjf,
});

export type DeleteRuleRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
  readonly Force?: boolean;
};

export const DeleteRuleRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
  Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type ManagedRuleException = _Error2ppvw460fl6gx;

export const ManagedRuleException = _Error2ppvw460fl6gx;

export type DescribeApiDestinationRequest = {
  readonly Name: _String2h6mgh4pv02se;
};

export const DescribeApiDestinationRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
});

export type DescribeApiDestinationResponse = {
  readonly ApiDestinationArn?: _String2hletqt0pv27c;
  readonly Name?: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly InvocationEndpoint?: _String2gu51qkn15zrn;
  readonly HttpMethod?: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const DescribeApiDestinationResponse = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(_String2hletqt0pv27c),
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  ApiDestinationState: Schema.optionalKey(ApiDestinationState),
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
  InvocationEndpoint: Schema.optionalKey(_String2gu51qkn15zrn),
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

export type DescribeArchiveRequest = {
  readonly ArchiveName: _String2uql8rkx5uk5c;
};

export const DescribeArchiveRequest = Schema.Struct({
  ArchiveName: _String2uql8rkx5uk5c,
});

export type DescribeArchiveResponse = {
  readonly ArchiveArn?: _String26dzw007shc37;
  readonly ArchiveName?: _String2uql8rkx5uk5c;
  readonly EventSourceArn?: _String26dzw007shc37;
  readonly Description?: _String2doco94oh3tzg;
  readonly EventPattern?: _String29vb87ruuj3kf;
  readonly State?: ArchiveState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly RetentionDays?: number;
  readonly SizeBytes?: number;
  readonly EventCount?: number;
  readonly CreationTime?: number;
};

export const DescribeArchiveResponse = Schema.Struct({
  ArchiveArn: Schema.optionalKey(_String26dzw007shc37),
  ArchiveName: Schema.optionalKey(_String2uql8rkx5uk5c),
  EventSourceArn: Schema.optionalKey(_String26dzw007shc37),
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  EventPattern: Schema.optionalKey(_String29vb87ruuj3kf),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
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

export type DescribeConnectionRequest = { readonly Name: _String2h6mgh4pv02se };

export const DescribeConnectionRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
});

export type DescribeConnectionResponse = {
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly Name?: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly InvocationConnectivityParameters?: DescribeConnectionConnectivityParameters;
  readonly ConnectionState?: ConnectionState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly AuthorizationType?: ConnectionAuthorizationType;
  readonly SecretArn?: _String25yu05e56gxvn;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly AuthParameters?: ConnectionAuthResponseParameters;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const DescribeConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  InvocationConnectivityParameters: Schema.optionalKey(
    DescribeConnectionConnectivityParameters,
  ),
  ConnectionState: Schema.optionalKey(ConnectionState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
  AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
  SecretArn: Schema.optionalKey(_String25yu05e56gxvn),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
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
  readonly Name: _String2h6mgh4pv02se;
  readonly HomeRegion?: _String26tfvk0vhwcb6;
};

export const DescribeEndpointRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  HomeRegion: Schema.optionalKey(_String26tfvk0vhwcb6),
});

export type DescribeEndpointResponse = {
  readonly Name?: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly Arn?: _String297zwnhdgr37z;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: _String26uojsb67hdjy;
  readonly EndpointId?: _String22enlx4kixhj5;
  readonly EndpointUrl?: _String24mw31020zjpv;
  readonly State?: EndpointState;
  readonly StateReason?: _String1ycmuxsg2vs47;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const DescribeEndpointResponse = Schema.Struct({
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  Arn: Schema.optionalKey(_String297zwnhdgr37z),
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
  RoleArn: Schema.optionalKey(_String26uojsb67hdjy),
  EndpointId: Schema.optionalKey(_String22enlx4kixhj5),
  EndpointUrl: Schema.optionalKey(_String24mw31020zjpv),
  State: Schema.optionalKey(EndpointState),
  StateReason: Schema.optionalKey(_String1ycmuxsg2vs47),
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

export type DescribeEventBusRequest = { readonly Name?: _String2af4pbibgk7mo };

export const DescribeEventBusRequest = Schema.Struct({
  Name: Schema.optionalKey(_String2af4pbibgk7mo),
});

export type DescribeEventBusResponse = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly Description?: _String2esv093ktoxms;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly Policy?: string;
  readonly LogConfig?: LogConfig;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly ManagedBy?: _String2b51q9tud948o;
};

export const DescribeEventBusResponse = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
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
  ManagedBy: Schema.optionalKey(_String2b51q9tud948o),
});

export type DescribeEventSourceRequest = {
  readonly Name: _String2l59on6wifhbt;
};

export const DescribeEventSourceRequest = Schema.Struct({
  Name: _String2l59on6wifhbt,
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

export type DescribePartnerEventSourceRequest = {
  readonly Name: _String2l59on6wifhbt;
};

export const DescribePartnerEventSourceRequest = Schema.Struct({
  Name: _String2l59on6wifhbt,
});

export type DescribePartnerEventSourceResponse = {
  readonly Arn?: string;
  readonly Name?: string;
};

export const DescribePartnerEventSourceResponse = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
});

export type DescribeReplayRequest = {
  readonly ReplayName: _String2h6mgh4pv02se;
};

export const DescribeReplayRequest = Schema.Struct({
  ReplayName: _String2h6mgh4pv02se,
});

export type DescribeReplayResponse = {
  readonly ReplayName?: _String2h6mgh4pv02se;
  readonly ReplayArn?: _String1yyypr4ov351t;
  readonly Description?: _String2doco94oh3tzg;
  readonly State?: ReplayState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly EventSourceArn?: _String26dzw007shc37;
  readonly Destination?: ReplayDestination;
  readonly EventStartTime?: number;
  readonly EventEndTime?: number;
  readonly EventLastReplayedTime?: number;
  readonly ReplayStartTime?: number;
  readonly ReplayEndTime?: number;
};

export const DescribeReplayResponse = Schema.Struct({
  ReplayName: Schema.optionalKey(_String2h6mgh4pv02se),
  ReplayArn: Schema.optionalKey(_String1yyypr4ov351t),
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
  EventSourceArn: Schema.optionalKey(_String26dzw007shc37),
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
  readonly Name: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
};

export const DescribeRuleRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
});

export type DescribeRuleResponse = {
  readonly Name?: _String2h6mgh4pv02se;
  readonly Arn?: _String2ko41rhelmhbj;
  readonly EventPattern?: _String29vb87ruuj3kf;
  readonly ScheduleExpression?: _String2pox0cge86s9p;
  readonly State?: RuleState;
  readonly Description?: _String2esv093ktoxms;
  readonly RoleArn?: _String2ko41rhelmhbj;
  readonly ManagedBy?: _String2b51q9tud948o;
  readonly EventBusName?: _String26gnzjquo6gkv;
  readonly CreatedBy?: _String2b51q9tud948o;
};

export const DescribeRuleResponse = Schema.Struct({
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Arn: Schema.optionalKey(_String2ko41rhelmhbj),
  EventPattern: Schema.optionalKey(_String29vb87ruuj3kf),
  ScheduleExpression: Schema.optionalKey(_String2pox0cge86s9p),
  State: Schema.optionalKey(RuleState),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  RoleArn: Schema.optionalKey(_String2ko41rhelmhbj),
  ManagedBy: Schema.optionalKey(_String2b51q9tud948o),
  EventBusName: Schema.optionalKey(_String26gnzjquo6gkv),
  CreatedBy: Schema.optionalKey(_String2b51q9tud948o),
});

export type DisableRuleRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
};

export const DisableRuleRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
});

export type EnableRuleRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
};

export const EnableRuleRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
});

export type ListApiDestinationsRequest = {
  readonly NamePrefix?: _String2h6mgh4pv02se;
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListApiDestinationsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String2h6mgh4pv02se),
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListApiDestinationsResponse = Schema.Struct({
  ApiDestinations: Schema.optionalKey(Schema.Array(ApiDestination)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListArchivesRequest = {
  readonly NamePrefix?: _String2uql8rkx5uk5c;
  readonly EventSourceArn?: _String26dzw007shc37;
  readonly State?: ArchiveState;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListArchivesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String2uql8rkx5uk5c),
  EventSourceArn: Schema.optionalKey(_String26dzw007shc37),
  State: Schema.optionalKey(ArchiveState),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListArchivesResponse = Schema.Struct({
  Archives: Schema.optionalKey(Schema.Array(Archive)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListConnectionsRequest = {
  readonly NamePrefix?: _String2h6mgh4pv02se;
  readonly ConnectionState?: ConnectionState;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListConnectionsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String2h6mgh4pv02se),
  ConnectionState: Schema.optionalKey(ConnectionState),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListConnectionsResponse = Schema.Struct({
  Connections: Schema.optionalKey(Schema.Array(Connection)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListEndpointsRequest = {
  readonly NamePrefix?: _String2h6mgh4pv02se;
  readonly HomeRegion?: _String26tfvk0vhwcb6;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly MaxResults?: number;
};

export const ListEndpointsRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String2h6mgh4pv02se),
  HomeRegion: Schema.optionalKey(_String26tfvk0vhwcb6),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListEndpointsResponse = Schema.Struct({
  Endpoints: Schema.optionalKey(Schema.Array(Endpoint)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListEventBusesRequest = {
  readonly NamePrefix?: _String26gnzjquo6gkv;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListEventBusesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String26gnzjquo6gkv),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListEventBusesResponse = Schema.Struct({
  EventBuses: Schema.optionalKey(Schema.Array(EventBus)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListEventSourcesRequest = {
  readonly NamePrefix?: _String26gnzjquo6gkv;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListEventSourcesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String26gnzjquo6gkv),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListEventSourcesResponse = Schema.Struct({
  EventSources: Schema.optionalKey(Schema.Array(EventSource)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListPartnerEventSourceAccountsRequest = {
  readonly EventSourceName: _String2l59on6wifhbt;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListPartnerEventSourceAccountsRequest = Schema.Struct({
  EventSourceName: _String2l59on6wifhbt,
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListPartnerEventSourceAccountsResponse = Schema.Struct({
  PartnerEventSourceAccounts: Schema.optionalKey(
    Schema.Array(PartnerEventSourceAccount),
  ),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListPartnerEventSourcesRequest = {
  readonly NamePrefix: _String2sythrppb8mqm;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListPartnerEventSourcesRequest = Schema.Struct({
  NamePrefix: _String2sythrppb8mqm,
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListPartnerEventSourcesResponse = Schema.Struct({
  PartnerEventSources: Schema.optionalKey(Schema.Array(PartnerEventSource)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListReplaysRequest = {
  readonly NamePrefix?: _String2h6mgh4pv02se;
  readonly State?: ReplayState;
  readonly EventSourceArn?: _String26dzw007shc37;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListReplaysRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String2h6mgh4pv02se),
  State: Schema.optionalKey(ReplayState),
  EventSourceArn: Schema.optionalKey(_String26dzw007shc37),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListReplaysResponse = Schema.Struct({
  Replays: Schema.optionalKey(Schema.Array(Replay)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListRuleNamesByTargetRequest = {
  readonly TargetArn: _String2ko41rhelmhbj;
  readonly EventBusName?: _String2af4pbibgk7mo;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListRuleNamesByTargetRequest = Schema.Struct({
  TargetArn: _String2ko41rhelmhbj,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly RuleNames?: globalThis.ReadonlyArray<_String2h6mgh4pv02se>;
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListRuleNamesByTargetResponse = Schema.Struct({
  RuleNames: Schema.optionalKey(Schema.Array(_String2h6mgh4pv02se)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListRulesRequest = {
  readonly NamePrefix?: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListRulesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(_String2h6mgh4pv02se),
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListRulesResponse = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type ListTagsForResourceRequest = {
  readonly ResourceARN: _String2ko41rhelmhbj;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceARN: _String2ko41rhelmhbj,
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type ListTargetsByRuleRequest = {
  readonly Rule: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
  readonly NextToken?: _String2qo1dm7yw2p9q;
  readonly Limit?: number;
};

export const ListTargetsByRuleRequest = Schema.Struct({
  Rule: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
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
  readonly NextToken?: _String2qo1dm7yw2p9q;
};

export const ListTargetsByRuleResponse = Schema.Struct({
  Targets: Schema.optionalKey(
    Schema.Array(Target)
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
  NextToken: Schema.optionalKey(_String2qo1dm7yw2p9q),
});

export type PutEventsRequest = {
  readonly Entries: globalThis.ReadonlyArray<PutEventsRequestEntry>;
  readonly EndpointId?: _String22enlx4kixhj5;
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
  EndpointId: Schema.optionalKey(_String22enlx4kixhj5),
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
  readonly EventBusName?: _String2o4ulnniawc6a;
  readonly Action?: _String2k44rxg3i1xn1;
  readonly Principal?: _String22k3rq6xaje4d;
  readonly StatementId?: _String2grqb9b68zdsl;
  readonly Condition?: Condition;
  readonly Policy?: string;
};

export const PutPermissionRequest = Schema.Struct({
  EventBusName: Schema.optionalKey(_String2o4ulnniawc6a),
  Action: Schema.optionalKey(_String2k44rxg3i1xn1),
  Principal: Schema.optionalKey(_String22k3rq6xaje4d),
  StatementId: Schema.optionalKey(_String2grqb9b68zdsl),
  Condition: Schema.optionalKey(Condition),
  Policy: Schema.optionalKey(Schema.String),
});

export type PolicyLengthExceededException = _Error2ppvw460fl6gx;

export const PolicyLengthExceededException = _Error2ppvw460fl6gx;

export type PutRuleRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly ScheduleExpression?: _String2pox0cge86s9p;
  readonly EventPattern?: _String29vb87ruuj3kf;
  readonly State?: RuleState;
  readonly Description?: _String2esv093ktoxms;
  readonly RoleArn?: _String2ko41rhelmhbj;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly EventBusName?: _String2af4pbibgk7mo;
};

export const PutRuleRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  ScheduleExpression: Schema.optionalKey(_String2pox0cge86s9p),
  EventPattern: Schema.optionalKey(_String29vb87ruuj3kf),
  State: Schema.optionalKey(RuleState),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  RoleArn: Schema.optionalKey(_String2ko41rhelmhbj),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
});

export type PutRuleResponse = { readonly RuleArn?: _String2ko41rhelmhbj };

export const PutRuleResponse = Schema.Struct({
  RuleArn: Schema.optionalKey(_String2ko41rhelmhbj),
});

export type PutTargetsRequest = {
  readonly Rule: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
  readonly Targets: globalThis.ReadonlyArray<Target>;
};

export const PutTargetsRequest = Schema.Struct({
  Rule: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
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
  readonly StatementId?: _String2grqb9b68zdsl;
  readonly RemoveAllPermissions?: boolean;
  readonly EventBusName?: _String2o4ulnniawc6a;
};

export const RemovePermissionRequest = Schema.Struct({
  StatementId: Schema.optionalKey(_String2grqb9b68zdsl),
  RemoveAllPermissions: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  EventBusName: Schema.optionalKey(_String2o4ulnniawc6a),
});

export type RemoveTargetsRequest = {
  readonly Rule: _String2h6mgh4pv02se;
  readonly EventBusName?: _String2af4pbibgk7mo;
  readonly Ids: globalThis.ReadonlyArray<_String2h6mgh4pv02se>;
  readonly Force?: boolean;
};

export const RemoveTargetsRequest = Schema.Struct({
  Rule: _String2h6mgh4pv02se,
  EventBusName: Schema.optionalKey(_String2af4pbibgk7mo),
  Ids: Schema.Array(_String2h6mgh4pv02se)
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
  readonly ReplayName: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly EventSourceArn: _String26dzw007shc37;
  readonly EventStartTime: number;
  readonly EventEndTime: number;
  readonly Destination: ReplayDestination;
};

export const StartReplayRequest = Schema.Struct({
  ReplayName: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  EventSourceArn: _String26dzw007shc37,
  EventStartTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  EventEndTime: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  Destination: ReplayDestination,
});

export type StartReplayResponse = {
  readonly ReplayArn?: _String1yyypr4ov351t;
  readonly State?: ReplayState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly ReplayStartTime?: number;
};

export const StartReplayResponse = Schema.Struct({
  ReplayArn: Schema.optionalKey(_String1yyypr4ov351t),
  State: Schema.optionalKey(ReplayState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
  ReplayStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type TagResourceRequest = {
  readonly ResourceARN: _String2ko41rhelmhbj;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceARN: _String2ko41rhelmhbj,
  Tags: Schema.Array(Tag),
});

export type TestEventPatternRequest = {
  readonly EventPattern: _String29vb87ruuj3kf;
  readonly Event: string;
};

export const TestEventPatternRequest = Schema.Struct({
  EventPattern: _String29vb87ruuj3kf,
  Event: Schema.String,
});

export type TestEventPatternResponse = { readonly Result?: boolean };

export const TestEventPatternResponse = Schema.Struct({
  Result: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type UntagResourceRequest = {
  readonly ResourceARN: _String2ko41rhelmhbj;
  readonly TagKeys: globalThis.ReadonlyArray<_String2b51q9tud948o>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceARN: _String2ko41rhelmhbj,
  TagKeys: Schema.Array(_String2b51q9tud948o),
});

export type UpdateApiDestinationRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly InvocationEndpoint?: _String2gu51qkn15zrn;
  readonly HttpMethod?: ApiDestinationHttpMethod;
  readonly InvocationRateLimitPerSecond?: number;
};

export const UpdateApiDestinationRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
  InvocationEndpoint: Schema.optionalKey(_String2gu51qkn15zrn),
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
  readonly ApiDestinationArn?: _String2hletqt0pv27c;
  readonly ApiDestinationState?: ApiDestinationState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const UpdateApiDestinationResponse = Schema.Struct({
  ApiDestinationArn: Schema.optionalKey(_String2hletqt0pv27c),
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
  readonly ArchiveName: _String2uql8rkx5uk5c;
  readonly Description?: _String2doco94oh3tzg;
  readonly EventPattern?: _String29vb87ruuj3kf;
  readonly RetentionDays?: number;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
};

export const UpdateArchiveRequest = Schema.Struct({
  ArchiveName: _String2uql8rkx5uk5c,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  EventPattern: Schema.optionalKey(_String29vb87ruuj3kf),
  RetentionDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
});

export type UpdateArchiveResponse = {
  readonly ArchiveArn?: _String26dzw007shc37;
  readonly State?: ArchiveState;
  readonly StateReason?: _String2doco94oh3tzg;
  readonly CreationTime?: number;
};

export const UpdateArchiveResponse = Schema.Struct({
  ArchiveArn: Schema.optionalKey(_String26dzw007shc37),
  State: Schema.optionalKey(ArchiveState),
  StateReason: Schema.optionalKey(_String2doco94oh3tzg),
  CreationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
});

export type UpdateConnectionRequest = {
  readonly Name: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly AuthorizationType?: ConnectionAuthorizationType;
  readonly AuthParameters?: UpdateConnectionAuthRequestParameters;
  readonly InvocationConnectivityParameters?: ConnectivityResourceParameters;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
};

export const UpdateConnectionRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
  AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
  AuthParameters: Schema.optionalKey(UpdateConnectionAuthRequestParameters),
  InvocationConnectivityParameters: Schema.optionalKey(
    ConnectivityResourceParameters,
  ),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
});

export type UpdateConnectionResponse = {
  readonly ConnectionArn?: _String2it9l4dvdf4in;
  readonly ConnectionState?: ConnectionState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LastAuthorizedTime?: number;
};

export const UpdateConnectionResponse = Schema.Struct({
  ConnectionArn: Schema.optionalKey(_String2it9l4dvdf4in),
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
  readonly Name: _String2h6mgh4pv02se;
  readonly Description?: _String2doco94oh3tzg;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: _String26uojsb67hdjy;
};

export const UpdateEndpointRequest = Schema.Struct({
  Name: _String2h6mgh4pv02se,
  Description: Schema.optionalKey(_String2doco94oh3tzg),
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
  RoleArn: Schema.optionalKey(_String26uojsb67hdjy),
});

export type UpdateEndpointResponse = {
  readonly Name?: _String2h6mgh4pv02se;
  readonly Arn?: _String297zwnhdgr37z;
  readonly RoutingConfig?: RoutingConfig;
  readonly ReplicationConfig?: ReplicationConfig;
  readonly EventBuses?: globalThis.ReadonlyArray<EndpointEventBus>;
  readonly RoleArn?: _String26uojsb67hdjy;
  readonly EndpointId?: _String22enlx4kixhj5;
  readonly EndpointUrl?: _String24mw31020zjpv;
  readonly State?: EndpointState;
};

export const UpdateEndpointResponse = Schema.Struct({
  Name: Schema.optionalKey(_String2h6mgh4pv02se),
  Arn: Schema.optionalKey(_String297zwnhdgr37z),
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
  RoleArn: Schema.optionalKey(_String26uojsb67hdjy),
  EndpointId: Schema.optionalKey(_String22enlx4kixhj5),
  EndpointUrl: Schema.optionalKey(_String24mw31020zjpv),
  State: Schema.optionalKey(EndpointState),
});

export type UpdateEventBusRequest = {
  readonly Name?: _String26gnzjquo6gkv;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly Description?: _String2esv093ktoxms;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
};

export const UpdateEventBusRequest = Schema.Struct({
  Name: Schema.optionalKey(_String26gnzjquo6gkv),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
});

export type UpdateEventBusResponse = {
  readonly Arn?: string;
  readonly Name?: _String26gnzjquo6gkv;
  readonly KmsKeyIdentifier?: _String2pxzfueo6vtjk;
  readonly Description?: _String2esv093ktoxms;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly LogConfig?: LogConfig;
};

export const UpdateEventBusResponse = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(_String26gnzjquo6gkv),
  KmsKeyIdentifier: Schema.optionalKey(_String2pxzfueo6vtjk),
  Description: Schema.optionalKey(_String2esv093ktoxms),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  LogConfig: Schema.optionalKey(LogConfig),
});
