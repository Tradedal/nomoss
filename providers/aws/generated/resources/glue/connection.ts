// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const AuthorizationCodeProperties = Schema.Struct({
  AuthorizationCode: Schema.optionalKey(Schema.String),
  RedirectUri: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AuthorizationCodeProperties" });

const OAuth2ClientApplication = Schema.Struct({
  AWSManagedClientApplicationReference: Schema.optionalKey(Schema.String),
  UserManagedClientApplicationClientId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OAuth2ClientApplication" });

const OAuth2Credentials = Schema.Struct({
  UserManagedClientApplicationClientSecret: Schema.optionalKey(Schema.String),
  JwtToken: Schema.optionalKey(Schema.String),
  RefreshToken: Schema.optionalKey(Schema.String),
  AccessToken: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OAuth2Credentials" });

const OAuth2PropertiesInput = Schema.Struct({
  AuthorizationCodeProperties: Schema.optionalKey(AuthorizationCodeProperties),
  OAuth2ClientApplication: Schema.optionalKey(OAuth2ClientApplication),
  TokenUrl: Schema.optionalKey(Schema.String),
  OAuth2Credentials: Schema.optionalKey(OAuth2Credentials),
  OAuth2GrantType: Schema.optionalKey(Schema.String),
  TokenUrlParametersMap: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
}).annotate({ identifier: "OAuth2PropertiesInput" });

const BasicAuthenticationCredentials = Schema.Struct({
  Username: Schema.optionalKey(Schema.String),
  Password: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BasicAuthenticationCredentials" });

const AuthenticationConfigurationInput = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
  KmsKeyArn: Schema.optionalKey(Schema.String),
  OAuth2Properties: Schema.optionalKey(OAuth2PropertiesInput),
  CustomAuthenticationCredentials: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  BasicAuthenticationCredentials: Schema.optionalKey(
    BasicAuthenticationCredentials,
  ),
  AuthenticationType: Schema.String,
}).annotate({ identifier: "AuthenticationConfigurationInput" });

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const PhysicalConnectionRequirements = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(Schema.String),
  SecurityGroupIdList: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PhysicalConnectionRequirements" });

const ConnectionInput = Schema.Struct({
  AuthenticationConfiguration: Schema.optionalKey(
    AuthenticationConfigurationInput,
  ),
  PythonProperties: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  Description: Schema.optionalKey(Schema.String),
  ConnectionType: Schema.String,
  MatchCriteria: Schema.optionalKey(ResourceInputItems),
  ConnectionProperties: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  AthenaProperties: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  ValidateForComputeEnvironments: Schema.optionalKey(ResourceInputItems_1),
  Name: Schema.optionalKey(Schema.String),
  SparkProperties: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  PhysicalConnectionRequirements: Schema.optionalKey(
    PhysicalConnectionRequirements,
  ),
  ValidateCredentials: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ConnectionInput" });

const OAuth2PropertiesInput_1 = Schema.Struct({
  AuthorizationCodeProperties: Schema.optionalKey(AuthorizationCodeProperties),
  OAuth2ClientApplication: Schema.optionalKey(OAuth2ClientApplication),
  TokenUrl: Schema.optionalKey(Schema.String),
  OAuth2Credentials: Schema.optionalKey(OAuth2Credentials),
  OAuth2GrantType: Schema.optionalKey(Schema.String),
  TokenUrlParametersMap: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
}).annotate({ identifier: "OAuth2PropertiesInput_1" });

const AuthenticationConfigurationInput_1 = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
  KmsKeyArn: Schema.optionalKey(Schema.String),
  OAuth2Properties: Schema.optionalKey(OAuth2PropertiesInput_1),
  CustomAuthenticationCredentials: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  BasicAuthenticationCredentials: Schema.optionalKey(
    BasicAuthenticationCredentials,
  ),
  AuthenticationType: Schema.String,
}).annotate({ identifier: "AuthenticationConfigurationInput_1" });

const ConnectionInput_1 = Schema.Struct({
  AuthenticationConfiguration: Schema.optionalKey(
    AuthenticationConfigurationInput_1,
  ),
  PythonProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Description: Schema.optionalKey(Schema.String),
  ConnectionType: Schema.String,
  MatchCriteria: Schema.optionalKey(ResourceInputItems),
  ConnectionProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  AthenaProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  ValidateForComputeEnvironments: Schema.optionalKey(ResourceInputItems_1),
  Name: Schema.optionalKey(Schema.String),
  SparkProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  PhysicalConnectionRequirements: Schema.optionalKey(
    PhysicalConnectionRequirements,
  ),
  ValidateCredentials: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ConnectionInput_1" });

export type AWSConnectionProps = typeof AWSConnectionPropsSchema.Type;

export const AWSConnectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "connection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["CatalogId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSConnectionPropsSchema = annotateResourceSchema(
  Schema.Struct({ ConnectionInput: ConnectionInput, CatalogId: Schema.String }),
  AWSConnectionResourceSchema,
);

export type AWSConnectionOutputs = typeof AWSConnectionOutputsSchema.Type;

export const AWSConnectionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConnectionRequest = typeof AWSConnectionRequestSchema.Type;

export const AWSConnectionRequestSchema = Schema.Struct({
  ConnectionInput: ConnectionInput_1,
  CatalogId: Schema.String,
});

/**
 * The AWSConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConnectionOutputsSchema.fields.Id),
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
