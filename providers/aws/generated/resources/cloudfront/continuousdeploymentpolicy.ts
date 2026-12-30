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

const SessionStickinessConfig = Schema.Struct({
  IdleTTL: Schema.Number.annotate({
    description:
      "The amount of time after which you want sessions to cease if no requests are received. Allowed values are 300–3600 seconds (5–60 minutes).",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(300),
    Schema.isLessThanOrEqualTo(3600),
    Schema.isMultipleOf(1),
  ),
  MaximumTTL: Schema.Number.annotate({
    description:
      "The maximum amount of time to consider requests from the viewer as being part of the same session. Allowed values are 300–3600 seconds (5–60 minutes).",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(300),
    Schema.isLessThanOrEqualTo(3600),
    Schema.isMultipleOf(1),
  ),
}).annotate({
  description:
    "Session stickiness provides the ability to define multiple requests from a single viewer as a single session. This prevents the potentially inconsistent experience of sending some of a given user's requests to your staging distribution, while others are sent to your primary distribution. Define the session duration using TTL values.",
  identifier: "SessionStickinessConfig",
});

const SingleHeaderConfig = Schema.Struct({
  Header: Schema.String.annotate({
    description:
      "The request header name that you want CloudFront to send to your staging distribution. The header must contain the prefix ``aws-cf-cd-``.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Value: Schema.String.annotate({
    description: "The request header value.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1783)),
}).annotate({
  description:
    "Determines which HTTP requests are sent to the staging distribution.",
  identifier: "SingleHeaderConfig",
});

const SingleWeightConfig = Schema.Struct({
  SessionStickinessConfig: Schema.optionalKey(SessionStickinessConfig),
  Weight: Schema.Number.annotate({
    description:
      "The percentage of traffic to send to a staging distribution, expressed as a decimal number between 0 and 0.15. For example, a value of 0.10 means 10% of traffic is sent to the staging distribution.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
    Schema.isMultipleOf(0.01),
  ),
}).annotate({
  description:
    "This configuration determines the percentage of HTTP requests that are sent to the staging distribution.",
  identifier: "SingleWeightConfig",
});

const TrafficConfig = Schema.Struct({
  SingleHeaderConfig: Schema.optionalKey(SingleHeaderConfig),
  SingleWeightConfig: Schema.optionalKey(SingleWeightConfig),
  Type: Schema.Literals(["SingleWeight", "SingleHeader"]).annotate({
    description: "The type of traffic configuration.",
  }),
}).annotate({
  description: "The traffic configuration of your continuous deployment.",
  identifier: "TrafficConfig",
});

const ContinuousDeploymentPolicyConfig = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "A Boolean that indicates whether this continuous deployment policy is enabled (in effect). When this value is ``true``, this policy is enabled and in effect. When this value is ``false``, this policy is not enabled and has no effect.",
  }),
  SingleHeaderPolicyConfig: Schema.optionalKey(
    Schema.Struct({
      Header: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
      ),
      Value: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1783),
      ),
    }).annotate({
      description:
        "This configuration determines which HTTP requests are sent to the staging distribution. If the HTTP request contains a header and value that matches what you specify here, the request is sent to the staging distribution. Otherwise the request is sent to the primary distribution.",
    }),
  ),
  SingleWeightPolicyConfig: Schema.optionalKey(
    Schema.Struct({
      SessionStickinessConfig: Schema.optionalKey(SessionStickinessConfig),
      Weight: Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(1),
        Schema.isMultipleOf(0.01),
      ),
    }).annotate({
      description:
        "This configuration determines the percentage of HTTP requests that are sent to the staging distribution.",
    }),
  ),
  StagingDistributionDnsNames: Schema.Array(Schema.String)
    .annotate({
      description:
        "The CloudFront domain name of the staging distribution. For example: ``d111111abcdef8.cloudfront.net``.",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
  TrafficConfig: Schema.optionalKey(TrafficConfig),
  Type: Schema.optionalKey(
    Schema.Literals(["SingleWeight", "SingleHeader"]).annotate({
      description: "The type of traffic configuration.",
    }),
  ),
}).annotate({
  description: "Contains the configuration for a continuous deployment policy.",
  identifier: "ContinuousDeploymentPolicyConfig",
});

const ResourceInputProperties = Schema.Struct({
  ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
});

export type AWSContinuousDeploymentPolicyProps =
  typeof AWSContinuousDeploymentPolicyPropsSchema.Type;

export const AWSContinuousDeploymentPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "continuousdeploymentpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSContinuousDeploymentPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContinuousDeploymentPolicyResourceSchema,
);

export type AWSContinuousDeploymentPolicyOutputs =
  typeof AWSContinuousDeploymentPolicyOutputsSchema.Type;

export const AWSContinuousDeploymentPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSContinuousDeploymentPolicyRequest =
  typeof AWSContinuousDeploymentPolicyRequestSchema.Type;

export const AWSContinuousDeploymentPolicyRequestSchema =
  ResourceInputProperties;

/**
 * The AWSContinuousDeploymentPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContinuousDeploymentPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("continuousdeploymentpolicy"),
});

/**
 * The AWSContinuousDeploymentPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContinuousDeploymentPolicyResource<
  Props = AWSContinuousDeploymentPolicyProps,
> extends ResourceDeclaration<
  typeof AWSContinuousDeploymentPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSContinuousDeploymentPolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(
        AWSContinuousDeploymentPolicyOutputsSchema.fields.LastModifiedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSContinuousDeploymentPolicyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSContinuousDeploymentPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSContinuousDeploymentPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContinuousDeploymentPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSContinuousDeploymentPolicyResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContinuousDeploymentPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContinuousDeploymentPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContinuousDeploymentPolicyResource(fields);
}

/**
 * The AWSContinuousDeploymentPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContinuousDeploymentPolicy = Effect.fn(
  "AWSContinuousDeploymentPolicy",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContinuousDeploymentPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSContinuousDeploymentPolicyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContinuousDeploymentPolicyResourceTypeSchema,
    {
      propsSchema: AWSContinuousDeploymentPolicyPropsSchema,
      requestSchema: AWSContinuousDeploymentPolicyRequestSchema,
      outputsSchema: AWSContinuousDeploymentPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContinuousDeploymentPolicyResource =
    createAWSContinuousDeploymentPolicyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
