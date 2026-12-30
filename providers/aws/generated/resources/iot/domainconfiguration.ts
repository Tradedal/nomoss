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
  new globalThis.RegExp("^[\\w=,@-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate\\/[a-zA-Z0-9/-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w.-]+$", "u"),
);

const AuthorizerConfig = Schema.Struct({
  AllowAuthorizerOverride: Schema.optionalKey(Schema.Boolean),
  DefaultAuthorizerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "AuthorizerConfig" });

const ServerCertificateConfig = Schema.Struct({
  EnableOCSPCheck: Schema.optionalKey(Schema.Boolean),
  OcspLambdaArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(170)),
  ),
  OcspAuthorizedResponderArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "ServerCertificateConfig" });

const TlsConfig = Schema.Struct({
  SecurityPolicy: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128)),
  ),
}).annotate({ identifier: "TlsConfig" });

const ClientCertificateConfig = Schema.Struct({
  ClientCertificateCallbackArn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(170)),
  ),
}).annotate({ identifier: "ClientCertificateConfig" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  AuthorizerConfig: Schema.optionalKey(AuthorizerConfig),
  DomainName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(253)),
  ),
  ServerCertificateArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
  ServiceType: Schema.optionalKey(
    Schema.Literals(["DATA", "CREDENTIAL_PROVIDER", "JOBS"]),
  ),
  ValidationCertificateArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_2),
  ),
  DomainConfigurationStatus: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]),
  ),
  ServerCertificateConfig: Schema.optionalKey(ServerCertificateConfig),
  TlsConfig: Schema.optionalKey(TlsConfig),
  AuthenticationType: Schema.optionalKey(
    Schema.Literals([
      "AWS_X509",
      "CUSTOM_AUTH",
      "AWS_SIGV4",
      "CUSTOM_AUTH_X509",
      "DEFAULT",
    ]),
  ),
  ApplicationProtocol: Schema.optionalKey(
    Schema.Literals(["SECURE_MQTT", "MQTT_WSS", "HTTPS", "DEFAULT"]),
  ),
  ClientCertificateConfig: Schema.optionalKey(ClientCertificateConfig),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const ServerCertificateSummary = Schema.Struct({
  ServerCertificateArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  ServerCertificateStatus: Schema.optionalKey(
    Schema.Literals(["INVALID", "VALID"]),
  ),
  ServerCertificateStatusDetail: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ServerCertificateSummary" });

export type AWSDomainConfigurationProps =
  typeof AWSDomainConfigurationPropsSchema.Type;

export const AWSDomainConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "domainconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainConfigurationName"],
        ["DomainName"],
        ["ServiceType"],
        ["ValidationCertificateArn"],
        ["ServerCertificateArns"],
      ],
    },
    primaryIdentifier: ["/properties/DomainConfigurationName"],
  });

export const AWSDomainConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainConfigurationResourceSchema,
);

export type AWSDomainConfigurationOutputs =
  typeof AWSDomainConfigurationOutputsSchema.Type;

export const AWSDomainConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  DomainType: Schema.optionalKey(
    Schema.Literals(["ENDPOINT", "AWS_MANAGED", "CUSTOMER_MANAGED"]),
  ),
  ServerCertificates: Schema.optionalKey(
    Schema.Array(ServerCertificateSummary),
  ),
  DomainConfigurationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSDomainConfigurationRequest =
  typeof AWSDomainConfigurationRequestSchema.Type;

export const AWSDomainConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("domainconfiguration"),
});

/**
 * The AWSDomainConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainConfigurationResource<
  Props = AWSDomainConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSDomainConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDomainConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DomainType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainType() {
    return this.readOutput(
      "DomainType",
      Schema.requiredKey(AWSDomainConfigurationOutputsSchema.fields.DomainType),
    );
  }
  /**
   * The ServerCertificates getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServerCertificates() {
    return this.readOutput(
      "ServerCertificates",
      Schema.requiredKey(
        AWSDomainConfigurationOutputsSchema.fields.ServerCertificates,
      ),
    );
  }
  /**
   * The DomainConfigurationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainConfigurationName() {
    return this.readOutput(
      "DomainConfigurationName",
      Schema.requiredKey(
        AWSDomainConfigurationOutputsSchema.fields.DomainConfigurationName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSDomainConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDomainConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainConfigurationResource(fields);
}

/**
 * The AWSDomainConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainConfiguration = Effect.fn("AWSDomainConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDomainConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDomainConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDomainConfigurationResourceTypeSchema,
      {
        propsSchema: AWSDomainConfigurationPropsSchema,
        requestSchema: AWSDomainConfigurationRequestSchema,
        outputsSchema: AWSDomainConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDomainConfigurationResource =
      createAWSDomainConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
