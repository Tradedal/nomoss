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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

const ApiKeyAuthParameters = Schema.Struct({
  ApiKeyName: Schema.String.check(resourcePattern_1),
  ApiKeyValue: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "ApiKeyAuthParameters" });

const BasicAuthParameters = Schema.Struct({
  Username: Schema.String.check(resourcePattern_1),
  Password: Schema.String.check(resourcePattern_1),
}).annotate({ identifier: "BasicAuthParameters" });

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
      ApiKeyAuthParameters: Schema.optionalKey(ApiKeyAuthParameters),
      BasicAuthParameters: BasicAuthParameters,
      OAuthParameters: Schema.optionalKey(OAuthParameters),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(ConnectivityParameters),
    }).check(Schema.isMinProperties(1), Schema.isMaxProperties(2)),
    Schema.Struct({
      ApiKeyAuthParameters: Schema.optionalKey(ApiKeyAuthParameters),
      BasicAuthParameters: Schema.optionalKey(BasicAuthParameters),
      OAuthParameters: OAuthParameters,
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

/**
 * The AWSConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("events"),
  resource: Schema.tag("connection"),
});

/**
 * The AWSConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectionResource<
  Props = AWSConnectionProps,
> extends ResourceDeclaration<
  typeof AWSConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ArnForPolicy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ArnForPolicy() {
    return this.readOutput(
      "ArnForPolicy",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.ArnForPolicy),
    );
  }
  /**
   * The SecretArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SecretArn() {
    return this.readOutput(
      "SecretArn",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.SecretArn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectionResource(fields);
}

/**
 * The AWSConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnection = Effect.fn("AWSConnection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectionResourceTypeSchema,
    {
      propsSchema: AWSConnectionPropsSchema,
      requestSchema: AWSConnectionRequestSchema,
      outputsSchema: AWSConnectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectionResource = createAWSConnectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
