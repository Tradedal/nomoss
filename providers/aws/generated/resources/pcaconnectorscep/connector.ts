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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}-[a-zA-Z0-9]{2,15}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:acm-pca:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:certificate-authority\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[a-z]+)*:pca-connector-scep:[a-z]+(-[a-z]+)+-[1-9]\\d*:\\d{12}:connector\\/[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$",
    "u",
  ),
);

const IntuneConfiguration = Schema.Struct({
  AzureApplicationId: Schema.String.check(
    Schema.isMinCodePoints(15),
    Schema.isMaxCodePoints(100),
    resourcePattern_1,
  ),
  Domain: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({ identifier: "IntuneConfiguration" });

const MobileDeviceManagement = Schema.Struct({
  Intune: IntuneConfiguration,
}).annotate({ title: "Intune", identifier: "MobileDeviceManagement" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "Tags" });

const OpenIdConfiguration = Schema.Struct({
  Issuer: Schema.optionalKey(Schema.String),
  Subject: Schema.optionalKey(Schema.String),
  Audience: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "OpenIdConfiguration" });

const ConnectorType = Schema.Literals(["GENERAL_PURPOSE", "INTUNE"]).annotate({
  identifier: "ConnectorType",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String,
).annotate({ identifier: "Tags_1" });

export type AWSConnectorProps = typeof AWSConnectorPropsSchema.Type;

export const AWSConnectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pcaconnectorscep",
  resource: "connector",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["CertificateAuthorityArn"],
      ["MobileDeviceManagement"],
      ["VpcEndpointId"],
    ],
  },
  primaryIdentifier: ["/properties/ConnectorArn"],
});

export const AWSConnectorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CertificateAuthorityArn: Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_4,
    ),
    MobileDeviceManagement: Schema.optionalKey(MobileDeviceManagement),
    Tags: Schema.optionalKey(Tags),
    VpcEndpointId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(5),
        Schema.isMaxCodePoints(200),
      ),
    ),
  }),
  AWSConnectorResourceSchema,
);

export type AWSConnectorOutputs = typeof AWSConnectorOutputsSchema.Type;

export const AWSConnectorOutputsSchema = Schema.Struct({
  ConnectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_5,
    ),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(200)),
  ),
  OpenIdConfiguration: Schema.optionalKey(OpenIdConfiguration),
  Type: Schema.optionalKey(ConnectorType),
});

export type AWSConnectorRequest = typeof AWSConnectorRequestSchema.Type;

export const AWSConnectorRequestSchema = Schema.Struct({
  CertificateAuthorityArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(200),
    resourcePattern_4,
  ),
  MobileDeviceManagement: Schema.optionalKey(MobileDeviceManagement),
  Tags: Schema.optionalKey(Tags_1),
  VpcEndpointId: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(200)),
  ),
});

/**
 * The AWSConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcaconnectorscep"),
  resource: Schema.tag("connector"),
});

/**
 * The AWSConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorResource<
  Props = AWSConnectorProps,
> extends ResourceDeclaration<
  typeof AWSConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorArn() {
    return this.readOutput(
      "ConnectorArn",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorArn),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The OpenIdConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OpenIdConfiguration() {
    return this.readOutput(
      "OpenIdConfiguration",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.OpenIdConfiguration),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Type),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorResource(fields);
}

/**
 * The AWSConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnector = Effect.fn("AWSConnector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorResourceTypeSchema,
    {
      propsSchema: AWSConnectorPropsSchema,
      requestSchema: AWSConnectorRequestSchema,
      outputsSchema: AWSConnectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorResource = createAWSConnectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
