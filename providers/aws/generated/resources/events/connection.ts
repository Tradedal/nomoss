// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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
  new globalThis.RegExp(
    "^[ \\t]*[^\\x00-\\x1F\\x7F]+([ \\t]+[^\\x00-\\x1F\\x7F]+)*[ \\t]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9f\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:([a-z]|\\d|-)*(!)*[\\/_+=\\.@\\-A-Za-z0-9]+$",
    "u",
  ),
);

const BasicAuthParameters = Schema.Struct({
  Username: Schema.String.check(resourcePattern_1),
  Password: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "BasicAuthParameters" });

const ApiKeyAuthParameters = Schema.Struct({
  ApiKeyName: Schema.String.check(resourcePattern_1),
  ApiKeyValue: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "ApiKeyAuthParameters" });

const ClientParameters = Schema.Struct({
  ClientID: Schema.String.check(resourcePattern_1),
  ClientSecret: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "ClientParameters" });

const Parameter = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
  IsValueSecret: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Parameter" });

const ConnectionHttpParameters = Schema.Struct({
  HeaderParameters: Schema.optionalKey(Schema.Array(Parameter)),
  QueryStringParameters: Schema.optionalKey(Schema.Array(Parameter)),
  BodyParameters: Schema.optionalKey(Schema.Array(Parameter)),
}).annotate({ identifier: "ConnectionHttpParameters" });

const OAuthParameters = Schema.Struct({
  ClientParameters: ClientParameters,
  AuthorizationEndpoint: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  HttpMethod: Schema.Literals(["GET", "POST", "PUT"]),
  OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
}).annotate({ identifier: "OAuthParameters" });

const ResourceParameters = Schema.Struct({
  ResourceConfigurationArn: Schema.String.check(
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  ResourceAssociationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
}).annotate({ identifier: "ResourceParameters" });

const ConnectivityParameters = Schema.Struct({
  ResourceParameters: ResourceParameters,
}).annotate({ identifier: "ConnectivityParameters" });

const AuthParameters = Schema.Union(
  [
    Schema.Struct({
      BasicAuthParameters: BasicAuthParameters,
      ApiKeyAuthParameters: Schema.optionalKey(ApiKeyAuthParameters),
      OAuthParameters: Schema.optionalKey(OAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    }).check(Schema.isMinProperties(1), Schema.isMaxProperties(2)),
    Schema.Struct({
      OAuthParameters: OAuthParameters,
      ApiKeyAuthParameters: Schema.optionalKey(ApiKeyAuthParameters),
      BasicAuthParameters: Schema.optionalKey(BasicAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    }).check(Schema.isMinProperties(1), Schema.isMaxProperties(2)),
    Schema.Struct({
      ApiKeyAuthParameters: ApiKeyAuthParameters,
      BasicAuthParameters: Schema.optionalKey(BasicAuthParameters),
      OAuthParameters: Schema.optionalKey(OAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    }).check(Schema.isMinProperties(1), Schema.isMaxProperties(2)),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AuthParameters" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the connection." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_5,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the connection.",
    }).check(Schema.isMaxCodePoints(512)),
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
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  ),
});

export type AWSConnectionProps = typeof AWSConnectionPropsSchema.Type;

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
  ResourceInputProperties,
  AWSConnectionResourceSchema,
);

export type AWSConnectionOutputs = typeof AWSConnectionOutputsSchema.Type;

export const AWSConnectionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the connection resource.",
    }).check(resourcePattern_7),
  ),
  ArnForPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The arn of the connection resource to be used in IAM policies.",
    }).check(resourcePattern_8),
  ),
  SecretArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The arn of the secrets manager secret created in the customer account.",
    }).check(resourcePattern_9),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the connection." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_5,
    ),
  ),
});

export type AWSConnectionRequest = typeof AWSConnectionRequestSchema.Type;

export const AWSConnectionRequestSchema = ResourceInputProperties;

export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("connection"),
});

/**
 * The AWSConnectionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The ArnForPolicy getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The SecretArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSConnectionOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSConnectionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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
