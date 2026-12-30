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

const Logging = Schema.Struct({
  Bucket: Schema.String,
  Enabled: Schema.Boolean,
  Prefix: Schema.String,
}).annotate({ identifier: "Logging" });

const S3Origin = Schema.Struct({
  DomainName: Schema.String,
  OriginAccessIdentity: Schema.String,
}).annotate({ identifier: "S3Origin" });

const TrustedSigners = Schema.Struct({
  Enabled: Schema.Boolean,
  AwsAccountNumbers: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "TrustedSigners" });

const StreamingDistributionConfig = Schema.Struct({
  Logging: Schema.optionalKey(Logging),
  Comment: Schema.String,
  PriceClass: Schema.optionalKey(Schema.String),
  S3Origin: S3Origin,
  Enabled: Schema.Boolean,
  Aliases: Schema.optionalKey(Schema.Array(Schema.String)),
  TrustedSigners: TrustedSigners,
}).annotate({ identifier: "StreamingDistributionConfig" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  StreamingDistributionConfig: StreamingDistributionConfig,
  Tags: Schema.Array(Tag),
});

export type AWSStreamingDistributionProps =
  typeof AWSStreamingDistributionPropsSchema.Type;

export const AWSStreamingDistributionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "streamingdistribution",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSStreamingDistributionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStreamingDistributionResourceSchema,
);

export type AWSStreamingDistributionOutputs =
  typeof AWSStreamingDistributionOutputsSchema.Type;

export const AWSStreamingDistributionOutputsSchema = Schema.Struct({
  DomainName: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSStreamingDistributionRequest =
  typeof AWSStreamingDistributionRequestSchema.Type;

export const AWSStreamingDistributionRequestSchema = ResourceInputProperties;

/**
 * The AWSStreamingDistributionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStreamingDistributionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("streamingdistribution"),
});

/**
 * The AWSStreamingDistributionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStreamingDistributionResource<
  Props = AWSStreamingDistributionProps,
> extends ResourceDeclaration<
  typeof AWSStreamingDistributionResourceTypeSchema.Type,
  Props
> {
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(
        AWSStreamingDistributionOutputsSchema.fields.DomainName,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSStreamingDistributionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSStreamingDistributionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSStreamingDistributionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStreamingDistributionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStreamingDistributionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStreamingDistributionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStreamingDistributionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStreamingDistributionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStreamingDistributionResource(fields);
}

/**
 * The AWSStreamingDistribution function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStreamingDistribution = Effect.fn("AWSStreamingDistribution")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStreamingDistributionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStreamingDistributionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStreamingDistributionResourceTypeSchema,
      {
        propsSchema: AWSStreamingDistributionPropsSchema,
        requestSchema: AWSStreamingDistributionRequestSchema,
        outputsSchema: AWSStreamingDistributionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStreamingDistributionResource =
      createAWSStreamingDistributionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
