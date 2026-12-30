// Generated from the CloudFormation Registry resource schema. Do not edit.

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

/**
 * The AWSUserPoolDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpooldomain"),
});

/**
 * The AWSUserPoolDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolDomainResource<
  Props = AWSUserPoolDomainProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolDomainResourceTypeSchema.Type,
  Props
> {
  /**
   * The CloudFrontDistribution getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudFrontDistribution() {
    return this.readOutput(
      "CloudFrontDistribution",
      Schema.requiredKey(
        AWSUserPoolDomainOutputsSchema.fields.CloudFrontDistribution,
      ),
    );
  }
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolDomainOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The Domain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Domain() {
    return this.readOutput(
      "Domain",
      AWSUserPoolDomainOutputsSchema.fields.Domain,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserPoolDomainOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserPoolDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserPoolDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolDomainDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolDomainResource(fields);
}

/**
 * The AWSUserPoolDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolDomain = Effect.fn("AWSUserPoolDomain")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserPoolDomainProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSUserPoolDomainPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserPoolDomainResourceTypeSchema,
      {
        propsSchema: AWSUserPoolDomainPropsSchema,
        requestSchema: AWSUserPoolDomainRequestSchema,
        outputsSchema: AWSUserPoolDomainOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserPoolDomainResource =
      createAWSUserPoolDomainDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
