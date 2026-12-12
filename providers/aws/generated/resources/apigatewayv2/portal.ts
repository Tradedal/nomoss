// Generated from the native AWS SDK schemas. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSPortalResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("portal"),
});

/**
 * The AWSPortalResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSPortalResource<Props = AWSPortalProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "portal";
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
        service: "apigatewayv2",
        resource: "portal",
      },
    });
  }
  /**
   * The PortalArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PortalArn(): Required<AWSPortalOutputs>["PortalArn"] {
    const value: Required<AWSPortalOutputs>["PortalArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PortalArn",
        Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalArn),
      );
    return value;
  }
  /**
   * The PortalId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get PortalId(): Required<AWSPortalOutputs>["PortalId"] {
    const value: Required<AWSPortalOutputs>["PortalId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "PortalId",
        Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalId),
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
  output<Name extends keyof typeof AWSPortalOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSPortalOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSPortalDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSPortalDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortalResource<Props> {
  const resource: AWSPortalResource<Props> = new AWSPortalResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSPortal = Effect.fn("AWSPortal")(function* (input: {
  logicalId: string;
  props: AWSPortalProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSPortalPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSPortalResourceTypeSchema, {
    propsSchema: AWSPortalPropsSchema,
    requestSchema: AWSPortalRequestSchema,
    outputsSchema: AWSPortalOutputsSchema,
    props,
  });
  const resource: AWSPortalResource = createAWSPortalDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
