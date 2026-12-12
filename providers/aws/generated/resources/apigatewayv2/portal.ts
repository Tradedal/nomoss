// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const CognitoConfig = Schema.Struct({
  appClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  userPoolArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
  userPoolDomain: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
  ),
}).annotate({ identifier: "CognitoConfig" });

const None = Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
  identifier: "None",
});

const Authorization = Schema.Struct({
  cognitoConfig: Schema.optionalKey(CognitoConfig),
  none: Schema.optionalKey(None),
}).annotate({ identifier: "Authorization" });

const ACMManaged = Schema.Struct({
  certificateArn: Schema.String.check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(2048),
  ),
  domainName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "ACMManaged" });

const None_1 = Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
  identifier: "None_1",
});

const EndpointConfigurationRequest = Schema.Struct({
  acmManaged: Schema.optionalKey(ACMManaged),
  none: Schema.optionalKey(None_1),
}).annotate({ identifier: "EndpointConfigurationRequest" });

const CustomColors = Schema.Struct({
  accentColor: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16),
  ),
  backgroundColor: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16),
  ),
  errorValidationColor: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16),
  ),
  headerColor: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16),
  ),
  navigationColor: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16),
  ),
  textColor: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16),
  ),
}).annotate({ identifier: "CustomColors" });

const PortalTheme = Schema.Struct({
  customColors: CustomColors,
  logoLastUploaded: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "PortalTheme" });

const PortalContent = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  displayName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
  ),
  theme: PortalTheme,
}).annotate({ identifier: "PortalContent" });

const Tags = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags",
  }),
);

const None_2 = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
).annotate({ identifier: "None_2" });

const Authorization_1 = Schema.Struct({
  cognitoConfig: Schema.optionalKey(CognitoConfig),
  none: Schema.optionalKey(None_2),
}).annotate({ identifier: "Authorization_1" });

const EndpointConfigurationRequest_1 = Schema.Struct({
  acmManaged: Schema.optionalKey(ACMManaged),
  none: Schema.optionalKey(None_2),
}).annotate({ identifier: "EndpointConfigurationRequest_1" });

const Tags_1 = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Tags_1",
  }),
);

export type AWSPortalProps = typeof AWSPortalPropsSchema.Type;

export const AWSPortalResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "portal",
  operation: "create",
  stateSecretOutputKeys: [],
  stableOutputsOnUpdate: ["PortalId", "PortalArn"],
  primaryIdentifier: ["/properties/PortalId"],
});

export const AWSPortalPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Authorization: Authorization,
    EndpointConfiguration: EndpointConfigurationRequest,
    IncludedPortalProductArns: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("apigatewayv2"),
                resource: Schema.Literal("portalproduct"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["PortalProductArn"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(
            Schema.isMinCodePoints(20),
            Schema.isMaxCodePoints(2048),
          ),
        ]),
      ),
    ),
    LogoUri: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(1092)),
    ),
    PortalContent: PortalContent,
    RumAppMonitorName: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(255)),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSPortalResourceSchema,
);

export type AWSPortalOutputs = typeof AWSPortalOutputsSchema.Type;

export const AWSPortalOutputsSchema = Schema.Struct({
  PortalArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  PortalId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(30),
      resourcePattern_1,
    ),
  ),
});

export type AWSPortalRequest = typeof AWSPortalRequestSchema.Type;

export const AWSPortalRequestSchema = Schema.Struct({
  Authorization: Authorization_1,
  EndpointConfiguration: EndpointConfigurationRequest_1,
  IncludedPortalProductArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
      ),
    ),
  ),
  LogoUri: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1092)),
  ),
  PortalContent: PortalContent,
  RumAppMonitorName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(255)),
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSPortalResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortalResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigatewayv2"),
  resource: Schema.tag("portal"),
});

/**
 * The AWSPortalResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortalResource<
  Props = AWSPortalProps,
> extends ResourceDeclaration<typeof AWSPortalResourceTypeSchema.Type, Props> {
  /**
   * The PortalArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalArn() {
    return this.readOutput(
      "PortalArn",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalArn),
    );
  }
  /**
   * The PortalId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalId() {
    return this.readOutput(
      "PortalId",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPortalOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPortalOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPortalDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortalDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPortalResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortalResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortalResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortalResource(fields);
}

/**
 * The AWSPortal function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortal = Effect.fn("AWSPortal")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSPortalProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPortalPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPortalResourceTypeSchema,
    {
      propsSchema: AWSPortalPropsSchema,
      requestSchema: AWSPortalRequestSchema,
      outputsSchema: AWSPortalOutputsSchema,
      props,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPortalResource = createAWSPortalDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
