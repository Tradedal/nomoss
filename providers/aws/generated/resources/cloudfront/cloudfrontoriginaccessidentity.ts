// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const CloudFrontOriginAccessIdentityConfig = Schema.Struct({
  Comment: Schema.String.annotate({
    description:
      "A comment to describe the origin access identity. The comment cannot be longer than 128 characters.",
  }),
}).annotate({
  description:
    "Origin access identity configuration. Send a ``GET`` request to the ``/CloudFront API version/CloudFront/identity ID/config`` resource.",
  identifier: "CloudFrontOriginAccessIdentityConfig",
});

const ResourceInputProperties = Schema.Struct({
  CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig,
});

export type AWSCloudFrontOriginAccessIdentityProps =
  typeof AWSCloudFrontOriginAccessIdentityPropsSchema.Type;

export const AWSCloudFrontOriginAccessIdentityResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "cloudfrontoriginaccessidentity",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCloudFrontOriginAccessIdentityPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSCloudFrontOriginAccessIdentityResourceSchema,
  );

export type AWSCloudFrontOriginAccessIdentityOutputs =
  typeof AWSCloudFrontOriginAccessIdentityOutputsSchema.Type;

export const AWSCloudFrontOriginAccessIdentityOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  S3CanonicalUserId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSCloudFrontOriginAccessIdentityRequest =
  typeof AWSCloudFrontOriginAccessIdentityRequestSchema.Type;

export const AWSCloudFrontOriginAccessIdentityRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCloudFrontOriginAccessIdentityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudFrontOriginAccessIdentityResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("cloudfront"),
    resource: Schema.tag("cloudfrontoriginaccessidentity"),
  });

/**
 * The AWSCloudFrontOriginAccessIdentityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudFrontOriginAccessIdentityResource<
  Props = AWSCloudFrontOriginAccessIdentityProps,
> extends ResourceDeclaration<
  typeof AWSCloudFrontOriginAccessIdentityResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSCloudFrontOriginAccessIdentityOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The S3CanonicalUserId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get S3CanonicalUserId() {
    return this.readOutput(
      "S3CanonicalUserId",
      Schema.requiredKey(
        AWSCloudFrontOriginAccessIdentityOutputsSchema.fields.S3CanonicalUserId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCloudFrontOriginAccessIdentityOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCloudFrontOriginAccessIdentityOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCloudFrontOriginAccessIdentityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudFrontOriginAccessIdentityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCloudFrontOriginAccessIdentityResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudFrontOriginAccessIdentityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudFrontOriginAccessIdentityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudFrontOriginAccessIdentityResource(fields);
}

/**
 * The AWSCloudFrontOriginAccessIdentity function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudFrontOriginAccessIdentity = Effect.fn(
  "AWSCloudFrontOriginAccessIdentity",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCloudFrontOriginAccessIdentityProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCloudFrontOriginAccessIdentityPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCloudFrontOriginAccessIdentityResourceTypeSchema,
    {
      propsSchema: AWSCloudFrontOriginAccessIdentityPropsSchema,
      requestSchema: AWSCloudFrontOriginAccessIdentityRequestSchema,
      outputsSchema: AWSCloudFrontOriginAccessIdentityOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCloudFrontOriginAccessIdentityResource =
    createAWSCloudFrontOriginAccessIdentityDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
