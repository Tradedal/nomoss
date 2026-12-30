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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("(\\w|\\d|\\s|\\\\|-|\\.:=+-)*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-z]*", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "DISABLED",
  "REQUIRED",
  "ENABLED",
]).annotate({
  description:
    "Whether to require or disallow Amazon Web Services Identity and Access Management (IAM) authentication for connections to the proxy. The ENABLED value is valid only for proxies with RDS for Microsoft SQL Server.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "MYSQL_NATIVE_PASSWORD",
  "MYSQL_CACHING_SHA2_PASSWORD",
  "POSTGRES_SCRAM_SHA_256",
  "POSTGRES_MD5",
  "SQL_SERVER_AUTHENTICATION",
]).annotate({
  description:
    "The type of authentication the proxy uses for connections from clients.",
});

const AuthFormat = Schema.Struct({
  AuthScheme: Schema.optionalKey(
    Schema.Literal("SECRETS").annotate({
      description:
        "The type of authentication that the proxy uses for connections from the proxy to the underlying database. ",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-specified description about the authentication used by a proxy to log in as a specific database user. ",
    }),
  ),
  IAMAuth: Schema.optionalKey(ResourceInputAlternatives),
  SecretArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("secretsmanager"),
            resource: Schema.Literal("secret"),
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
          "The Amazon Resource Name (ARN) representing the secret that the proxy uses to authenticate to the RDS DB instance or Aurora DB cluster. These secrets are stored within Amazon Secrets Manager. ",
      }),
    ]),
  ),
  ClientPasswordAuthType: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({ identifier: "AuthFormat" });

const ResourceInputAlternatives_2 = Schema.Literals([
  "IAM_AUTH",
  "NONE",
]).annotate({
  description:
    "The default authentication scheme that the proxy uses for client connections to the proxy and connections from the proxy to the underlying database.",
});

const ResourceInputAlternatives_3 = Schema.Literals([
  "IPV4",
  "IPV6",
  "DUAL",
]).annotate({
  description:
    "The network type of the DB proxy endpoint. The network type determines the IP version that the proxy endpoint supports.",
});

const ResourceInputAlternatives_4 = Schema.Literals([
  "MYSQL",
  "POSTGRESQL",
  "SQLSERVER",
]).annotate({
  description: "The kinds of databases that the proxy can connect to.",
});

const TagFormat = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
}).annotate({ identifier: "TagFormat" });

const ResourceInputItems = Schema.Array(TagFormat).annotate({
  description:
    "An optional set of key-value pairs to associate arbitrary data of your choosing with the proxy.",
});

const ResourceInputAlternatives_5 = Schema.Literals(["IPV4", "IPV6"]).annotate({
  description:
    "The network type that the proxy uses to connect to the target database. The network type determines the IP version that the proxy uses for connections to the database.",
});

const AuthFormat_1 = Schema.Struct({
  AuthScheme: Schema.optionalKey(
    Schema.Literal("SECRETS").annotate({
      description:
        "The type of authentication that the proxy uses for connections from the proxy to the underlying database. ",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A user-specified description about the authentication used by a proxy to log in as a specific database user. ",
    }),
  ),
  IAMAuth: Schema.optionalKey(ResourceInputAlternatives),
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) representing the secret that the proxy uses to authenticate to the RDS DB instance or Aurora DB cluster. These secrets are stored within Amazon Secrets Manager. ",
    }),
  ),
  ClientPasswordAuthType: Schema.optionalKey(ResourceInputAlternatives_1),
}).annotate({ identifier: "AuthFormat_1" });

export type AWSDBProxyProps = typeof AWSDBProxyPropsSchema.Type;

export const AWSDBProxyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rds",
  resource: "dbproxy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DBProxyName"],
      ["EngineFamily"],
      ["EndpointNetworkType"],
      ["TargetConnectionNetworkType"],
      ["VpcSubnetIds"],
    ],
  },
  primaryIdentifier: ["/properties/DBProxyName"],
});

export const AWSDBProxyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Auth: Schema.optionalKey(
      Schema.Array(AuthFormat)
        .annotate({
          description: "The authorization mechanism that the proxy uses.",
        })
        .check(Schema.isMinLength(1)),
    ),
    DBProxyName: Schema.String.annotate({
      description:
        "The identifier for the proxy. This name must be unique for all proxies owned by your AWS account in the specified AWS Region.",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
    DebugLogging: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Whether the proxy includes detailed information about SQL statements in its logs.",
      }),
    ),
    DefaultAuthScheme: Schema.optionalKey(ResourceInputAlternatives_2),
    EndpointNetworkType: Schema.optionalKey(ResourceInputAlternatives_3),
    EngineFamily: ResourceInputAlternatives_4,
    IdleClientTimeout: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of seconds that a connection to the proxy can be inactive before the proxy disconnects it.",
      }).check(Schema.isInt()),
    ),
    RequireTLS: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "A Boolean parameter that specifies whether Transport Layer Security (TLS) encryption is required for connections to the proxy.",
      }),
    ),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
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
          "The Amazon Resource Name (ARN) of the IAM role that the proxy uses to access secrets in AWS Secrets Manager.",
      }),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
    TargetConnectionNetworkType: Schema.optionalKey(
      ResourceInputAlternatives_5,
    ),
    VpcSecurityGroupIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("ec2"),
                resource: Schema.Literal("securitygroup"),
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
      )
        .annotate({
          description:
            "VPC security group IDs to associate with the new proxy.",
        })
        .check(Schema.isMinLength(1)),
    ),
    VpcSubnetIds: Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("subnet"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["SubnetId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    )
      .annotate({
        description: "VPC subnet IDs to associate with the new proxy.",
      })
      .check(Schema.isMinLength(2)),
  }),
  AWSDBProxyResourceSchema,
);

export type AWSDBProxyOutputs = typeof AWSDBProxyOutputsSchema.Type;

export const AWSDBProxyOutputsSchema = Schema.Struct({
  DBProxyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the proxy.",
    }),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The endpoint that you can use to connect to the proxy. You include the endpoint value in the connection string for a database client application.",
    }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: "VPC ID to associate with the new DB proxy.",
    }),
  ),
  DBProxyName: Schema.String.annotate({
    description:
      "The identifier for the proxy. This name must be unique for all proxies owned by your AWS account in the specified AWS Region.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
});

export type AWSDBProxyRequest = typeof AWSDBProxyRequestSchema.Type;

export const AWSDBProxyRequestSchema = Schema.Struct({
  Auth: Schema.optionalKey(
    Schema.Array(AuthFormat_1)
      .annotate({
        description: "The authorization mechanism that the proxy uses.",
      })
      .check(Schema.isMinLength(1)),
  ),
  DBProxyName: Schema.String.annotate({
    description:
      "The identifier for the proxy. This name must be unique for all proxies owned by your AWS account in the specified AWS Region.",
  }).check(Schema.isMaxCodePoints(64), resourcePattern_2),
  DebugLogging: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the proxy includes detailed information about SQL statements in its logs.",
    }),
  ),
  DefaultAuthScheme: Schema.optionalKey(ResourceInputAlternatives_2),
  EndpointNetworkType: Schema.optionalKey(ResourceInputAlternatives_3),
  EngineFamily: ResourceInputAlternatives_4,
  IdleClientTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of seconds that a connection to the proxy can be inactive before the proxy disconnects it.",
    }).check(Schema.isInt()),
  ),
  RequireTLS: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean parameter that specifies whether Transport Layer Security (TLS) encryption is required for connections to the proxy.",
    }),
  ),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IAM role that the proxy uses to access secrets in AWS Secrets Manager.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
  TargetConnectionNetworkType: Schema.optionalKey(ResourceInputAlternatives_5),
  VpcSecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "VPC security group IDs to associate with the new proxy.",
      })
      .check(Schema.isMinLength(1)),
  ),
  VpcSubnetIds: Schema.Array(Schema.String)
    .annotate({
      description: "VPC subnet IDs to associate with the new proxy.",
    })
    .check(Schema.isMinLength(2)),
});

/**
 * The AWSDBProxyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDBProxyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("dbproxy"),
});

/**
 * The AWSDBProxyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDBProxyResource<
  Props = AWSDBProxyProps,
> extends ResourceDeclaration<typeof AWSDBProxyResourceTypeSchema.Type, Props> {
  /**
   * The DBProxyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBProxyArn() {
    return this.readOutput(
      "DBProxyArn",
      Schema.requiredKey(AWSDBProxyOutputsSchema.fields.DBProxyArn),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSDBProxyOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSDBProxyOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The DBProxyName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBProxyName() {
    return this.readOutput(
      "DBProxyName",
      AWSDBProxyOutputsSchema.fields.DBProxyName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDBProxyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDBProxyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDBProxyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDBProxyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDBProxyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDBProxyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDBProxyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDBProxyResource(fields);
}

/**
 * The AWSDBProxy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDBProxy = Effect.fn("AWSDBProxy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDBProxyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDBProxyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDBProxyResourceTypeSchema,
    {
      propsSchema: AWSDBProxyPropsSchema,
      requestSchema: AWSDBProxyRequestSchema,
      outputsSchema: AWSDBProxyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDBProxyResource = createAWSDBProxyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
