// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const CustomDomainConfigType = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomDomainConfigType" });

const FailoverType = Schema.Struct({
  SecondaryRegion: Schema.String,
  PrimaryRoute53HealthCheckId: Schema.String,
}).annotate({ identifier: "FailoverType" });

const RoutingType = Schema.Struct({
  Failover: Schema.optionalKey(FailoverType),
}).annotate({ identifier: "RoutingType" });

export type AWSUserPoolDomainProps = typeof AWSUserPoolDomainPropsSchema.Type;

export const AWSUserPoolDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpooldomain",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["Domain"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/Domain"],
  });

export const AWSUserPoolDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("userpool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Domain: Schema.String,
    CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
    ManagedLoginVersion: Schema.optionalKey(Schema.Int),
    Routing: Schema.optionalKey(RoutingType),
  }),
  AWSUserPoolDomainResourceSchema,
);

export type AWSUserPoolDomainOutputs =
  typeof AWSUserPoolDomainOutputsSchema.Type;

export const AWSUserPoolDomainOutputsSchema = Schema.Struct({
  CloudFrontDistribution: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
  Domain: Schema.String,
});

export type AWSUserPoolDomainRequest =
  typeof AWSUserPoolDomainRequestSchema.Type;

export const AWSUserPoolDomainRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Domain: Schema.String,
  CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
  ManagedLoginVersion: Schema.optionalKey(Schema.Int),
  Routing: Schema.optionalKey(RoutingType),
});

export const AWSUserPoolDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpooldomain"),
});

/**
 * The AWSUserPoolDomainResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSUserPoolDomainResource<
  Props = AWSUserPoolDomainProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpooldomain";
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
        service: "cognito",
        resource: "userpooldomain",
      },
    });
  }
  /**
   * The CloudFrontDistribution getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CloudFrontDistribution(): Required<AWSUserPoolDomainOutputs>["CloudFrontDistribution"] {
    const value: Required<AWSUserPoolDomainOutputs>["CloudFrontDistribution"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CloudFrontDistribution",
        Schema.requiredKey(
          AWSUserPoolDomainOutputsSchema.fields.CloudFrontDistribution,
        ),
      );
    return value;
  }
  /**
   * The UserPoolId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get UserPoolId(): Required<AWSUserPoolDomainOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolDomainOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolDomainOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * The Domain getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Domain(): Required<AWSUserPoolDomainOutputs>["Domain"] {
    const value: Required<AWSUserPoolDomainOutputs>["Domain"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Domain",
        AWSUserPoolDomainOutputsSchema.fields.Domain,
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
  output<Name extends keyof typeof AWSUserPoolDomainOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolDomainOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSUserPoolDomainDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSUserPoolDomainDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolDomainResource<Props> {
  const resource: AWSUserPoolDomainResource<Props> =
    new AWSUserPoolDomainResource<Props>(key, props, binding);
  return resource;
}

export const AWSUserPoolDomain = Effect.fn("AWSUserPoolDomain")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSUserPoolDomainProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSUserPoolDomainPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSUserPoolDomainResourceTypeSchema, {
      propsSchema: AWSUserPoolDomainPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSUserPoolDomainRequestSchema,
      outputsSchema: AWSUserPoolDomainOutputsSchema,
      props,
    });
    const resource: AWSUserPoolDomainResource =
      createAWSUserPoolDomainDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
