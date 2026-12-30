// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const CdnAuthConfiguration = Schema.Struct({
  CdnIdentifierSecretArns: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  )
    .annotate({
      description:
        "<p>The ARN for the secret in Secrets Manager that your CDN uses for authorization to access the endpoint.</p>",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(100)),
  SecretsRoleArn: Schema.String.annotate({
    description:
      "<p>The ARN for the IAM role that gives MediaPackage read access to Secrets Manager and KMS for CDN authorization.</p>",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
}).annotate({
  description:
    "<p>The settings to enable CDN authorization headers in MediaPackage.</p>",
  identifier: "CdnAuthConfiguration",
});

export type AWSOriginEndpointPolicyProps =
  typeof AWSOriginEndpointPolicyPropsSchema.Type;

export const AWSOriginEndpointPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediapackagev2",
    resource: "originendpointpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ChannelGroupName"],
        ["ChannelName"],
        ["OriginEndpointName"],
      ],
    },
    primaryIdentifier: [
      "/properties/ChannelGroupName",
      "/properties/ChannelName",
      "/properties/OriginEndpointName",
    ],
  });

export const AWSOriginEndpointPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CdnAuthConfiguration: Schema.optionalKey(CdnAuthConfiguration),
    ChannelGroupName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    ChannelName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    OriginEndpointName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    Policy: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]),
  }),
  AWSOriginEndpointPolicyResourceSchema,
);

export type AWSOriginEndpointPolicyOutputs =
  typeof AWSOriginEndpointPolicyOutputsSchema.Type;

export const AWSOriginEndpointPolicyOutputsSchema = Schema.Struct({
  ChannelGroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  ChannelName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  OriginEndpointName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSOriginEndpointPolicyRequest =
  typeof AWSOriginEndpointPolicyRequestSchema.Type;

export const AWSOriginEndpointPolicyRequestSchema = Schema.Struct({
  CdnAuthConfiguration: Schema.optionalKey(CdnAuthConfiguration),
  ChannelGroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  ChannelName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  OriginEndpointName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Policy: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]),
});

/**
 * The AWSOriginEndpointPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOriginEndpointPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediapackagev2"),
  resource: Schema.tag("originendpointpolicy"),
});

/**
 * The AWSOriginEndpointPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOriginEndpointPolicyResource<
  Props = AWSOriginEndpointPolicyProps,
> extends ResourceDeclaration<
  typeof AWSOriginEndpointPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The ChannelGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelGroupName() {
    return this.readOutput(
      "ChannelGroupName",
      AWSOriginEndpointPolicyOutputsSchema.fields.ChannelGroupName,
    );
  }
  /**
   * The ChannelName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChannelName() {
    return this.readOutput(
      "ChannelName",
      AWSOriginEndpointPolicyOutputsSchema.fields.ChannelName,
    );
  }
  /**
   * The OriginEndpointName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OriginEndpointName() {
    return this.readOutput(
      "OriginEndpointName",
      AWSOriginEndpointPolicyOutputsSchema.fields.OriginEndpointName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOriginEndpointPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSOriginEndpointPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOriginEndpointPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOriginEndpointPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOriginEndpointPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOriginEndpointPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOriginEndpointPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOriginEndpointPolicyResource(fields);
}

/**
 * The AWSOriginEndpointPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOriginEndpointPolicy = Effect.fn("AWSOriginEndpointPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOriginEndpointPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSOriginEndpointPolicyPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOriginEndpointPolicyResourceTypeSchema,
      {
        propsSchema: AWSOriginEndpointPolicyPropsSchema,
        requestSchema: AWSOriginEndpointPolicyRequestSchema,
        outputsSchema: AWSOriginEndpointPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOriginEndpointPolicyResource =
      createAWSOriginEndpointPolicyDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
