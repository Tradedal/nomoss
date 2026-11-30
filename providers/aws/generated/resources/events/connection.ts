// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface BasicAuthParameters {
  readonly Username: string;
  readonly Password: string;
}

const BasicAuthParameters = Schema.Struct({
  Username: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    }),
  ),
  Password: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    }),
  ),
}).annotate({ identifier: "BasicAuthParameters" });

interface ApiKeyAuthParameters {
  readonly ApiKeyName: string;
  readonly ApiKeyValue: string;
}

const ApiKeyAuthParameters = Schema.Struct({
  ApiKeyName: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    }),
  ),
  ApiKeyValue: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    }),
  ),
}).annotate({ identifier: "ApiKeyAuthParameters" });

interface ClientParameters {
  readonly ClientID: string;
  readonly ClientSecret: string;
}

const ClientParameters = Schema.Struct({
  ClientID: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    }),
  ),
  ClientSecret: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    }),
  ),
}).annotate({ identifier: "ClientParameters" });

interface Parameter {
  readonly Key: string;
  readonly Value: string;
  readonly IsValueSecret?: boolean;
}

const Parameter = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
  IsValueSecret: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Parameter" });

interface ResourceParameters {
  readonly ResourceConfigurationArn: string;
  readonly ResourceAssociationArn?: string;
}

const ResourceParameters = Schema.Struct({
  ResourceConfigurationArn: Schema.String.check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:[a-z0-9f\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:[a-z0-9f\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
    }),
  ),
  ResourceAssociationArn: Schema.optionalKey(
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
            "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-z]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-z]{17}$",
        }),
      ),
  ),
}).annotate({ identifier: "ResourceParameters" });

interface ConnectionHttpParameters {
  readonly HeaderParameters?: ReadonlyArray<Parameter>;
  readonly QueryStringParameters?: ReadonlyArray<Parameter>;
  readonly BodyParameters?: ReadonlyArray<Parameter>;
}

const ConnectionHttpParameters = Schema.Struct({
  HeaderParameters: Schema.optionalKey(Schema.Array(Parameter)),
  QueryStringParameters: Schema.optionalKey(Schema.Array(Parameter)),
  BodyParameters: Schema.optionalKey(Schema.Array(Parameter)),
}).annotate({ identifier: "ConnectionHttpParameters" });

interface ConnectivityParameters {
  readonly ResourceParameters: ResourceParameters;
}

const ConnectivityParameters = Schema.Struct({
  ResourceParameters: ResourceParameters,
}).annotate({ identifier: "ConnectivityParameters" });

interface OAuthParameters {
  readonly ClientParameters: ClientParameters;
  readonly AuthorizationEndpoint: string;
  readonly HttpMethod: "GET" | "POST" | "PUT";
  readonly OAuthHttpParameters?: ConnectionHttpParameters;
}

const OAuthParameters = Schema.Struct({
  ClientParameters: ClientParameters,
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
  HttpMethod: Schema.Literals(["GET", "POST", "PUT"]),
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "OAuthParameters" });

type AuthParameters =
  | {
      readonly BasicAuthParameters: BasicAuthParameters;
      readonly ApiKeyAuthParameters?: ApiKeyAuthParameters;
      readonly OAuthParameters?: OAuthParameters;
      readonly InvocationHttpParameters?: ConnectionHttpParameters;
      readonly ConnectivityParameters?: ConnectivityParameters;
    }
  | {
      readonly OAuthParameters: OAuthParameters;
      readonly ApiKeyAuthParameters?: ApiKeyAuthParameters;
      readonly BasicAuthParameters?: BasicAuthParameters;
      readonly InvocationHttpParameters?: ConnectionHttpParameters;
      readonly ConnectivityParameters?: ConnectivityParameters;
    }
  | {
      readonly ApiKeyAuthParameters: ApiKeyAuthParameters;
      readonly BasicAuthParameters?: BasicAuthParameters;
      readonly OAuthParameters?: OAuthParameters;
      readonly InvocationHttpParameters?: ConnectionHttpParameters;
      readonly ConnectivityParameters?: ConnectivityParameters;
    };

const AuthParameters = Schema.Union(
  [
    Schema.Struct({
      BasicAuthParameters: BasicAuthParameters,
      ApiKeyAuthParameters: Schema.optionalKey(ApiKeyAuthParameters),
      OAuthParameters: Schema.optionalKey(OAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    })
      .check(
        Schema.isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
      )
      .check(
        Schema.isMaxProperties(2).annotate({
          expected: "a value with at most 2 entries",
        }),
      ),
    Schema.Struct({
      OAuthParameters: OAuthParameters,
      ApiKeyAuthParameters: Schema.optionalKey(ApiKeyAuthParameters),
      BasicAuthParameters: Schema.optionalKey(BasicAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    })
      .check(
        Schema.isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
      )
      .check(
        Schema.isMaxProperties(2).annotate({
          expected: "a value with at most 2 entries",
        }),
      ),
    Schema.Struct({
      ApiKeyAuthParameters: ApiKeyAuthParameters,
      BasicAuthParameters: Schema.optionalKey(BasicAuthParameters),
      OAuthParameters: Schema.optionalKey(OAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    })
      .check(
        Schema.isMinProperties(1).annotate({
          expected: "a value with at least 1 entry",
        }),
      )
      .check(
        Schema.isMaxProperties(2).annotate({
          expected: "a value with at most 2 entries",
        }),
      ),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AuthParameters" });

export interface AWSConnectionProps {
  readonly Name?: string;
  readonly Description?: string;
  readonly AuthorizationType?: "API_KEY" | "BASIC" | "OAUTH_CLIENT_CREDENTIALS";
  readonly AuthParameters?: AuthParameters;
  readonly InvocationConnectivityParameters?: {
    readonly ResourceParameters: ResourceParameters;
  };
  readonly KmsKeyIdentifier?: string;
}

export const AWSConnectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "events",
  resource: "connection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSConnectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "Name of the connection." })
        .check(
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
            new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
          ).annotate({
            expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the connection.",
      }).check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
    AuthorizationType: Schema.optionalKey(
      Schema.Literals(["API_KEY", "BASIC", "OAUTH_CLIENT_CREDENTIALS"]),
    ),
    AuthParameters: Schema.optionalKey(AuthParameters),
    InvocationConnectivityParameters: Schema.optionalKey(
      Schema.Struct({ ResourceParameters: ResourceParameters }).annotate({
        description: "The private resource the HTTP request will be sent to.",
      }),
    ),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ).check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
        }),
      ),
    ),
  }),
  AWSConnectionResourceSchema,
);

export interface AWSConnectionOutputs {
  readonly Arn?: string;
  readonly ArnForPolicy?: string;
  readonly SecretArn?: string;
  readonly Name?: string;
}

export const AWSConnectionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the connection resource.",
    }).check(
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
  ArnForPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The arn of the connection resource to be used in IAM policies.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  ),
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The arn of the secrets manager secret created in the customer account.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:([a-z]|\\d|-)*(!)*[\\/_+=\\.@\\-A-Za-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:([a-z]|\\d|-)*(!)*[\\/_+=\\.@\\-A-Za-z0-9]+$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the connection." })
      .check(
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
          new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
        ).annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
});

export interface AWSConnectionRequest {
  readonly Name?: string;
  readonly Description?: string;
  readonly AuthorizationType?: "API_KEY" | "BASIC" | "OAUTH_CLIENT_CREDENTIALS";
  readonly AuthParameters?: AuthParameters;
  readonly InvocationConnectivityParameters?: {
    readonly ResourceParameters: ResourceParameters;
  };
  readonly KmsKeyIdentifier?: string;
}

export const AWSConnectionRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the connection." })
      .check(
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
          new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
        ).annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the connection.",
    }).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  AuthorizationType: Schema.optionalKey(
    Schema.Literals(["API_KEY", "BASIC", "OAUTH_CLIENT_CREDENTIALS"]),
  ),
  AuthParameters: Schema.optionalKey(AuthParameters),
  InvocationConnectivityParameters: Schema.optionalKey(
    Schema.Struct({ ResourceParameters: ResourceParameters }).annotate({
      description: "The private resource the HTTP request will be sent to.",
    }),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
      }),
    ),
  ),
});

/**
 * The AWSConnectionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSConnectionRelationshipIssues = [];

export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("connection"),
});

/**
 * The AWSConnectionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSConnectionResource<
  Props = AWSConnectionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "connection";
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
        service: "events",
        resource: "connection",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSConnectionOutputs>["Arn"] {
    const value: Required<AWSConnectionOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSConnectionOutputsSchema.fields.Arn),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ArnForPolicy(): Required<AWSConnectionOutputs>["ArnForPolicy"] {
    const value: Required<AWSConnectionOutputs>["ArnForPolicy"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ArnForPolicy",
        Schema.requiredKey(AWSConnectionOutputsSchema.fields.ArnForPolicy),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get SecretArn(): Required<AWSConnectionOutputs>["SecretArn"] {
    const value: Required<AWSConnectionOutputs>["SecretArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SecretArn",
        Schema.requiredKey(AWSConnectionOutputsSchema.fields.SecretArn),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSConnectionOutputs>["Name"] {
    const value: Required<AWSConnectionOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSConnectionOutputsSchema.fields.Name),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSConnectionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionResource<Props> {
  const resource: AWSConnectionResource<Props> =
    new AWSConnectionResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSConnection resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  props: AWSConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSConnectionPropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSConnectionResourceTypeSchema, {
    propsSchema: AWSConnectionPropsSchema,
    requestSchema: AWSConnectionRequestSchema,
    outputsSchema: AWSConnectionOutputsSchema,
    props,
  });

  const resource: AWSConnectionResource = createAWSConnectionDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
