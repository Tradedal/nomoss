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
  new globalThis.RegExp("[A-Za-z0-9][A-Za-z0-9\\-_]{3,31}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AutoScalingConfigurationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer-provided auto scaling configuration name.  When you use it for the first time in an AWS Region, App Runner creates revision number 1 of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration. The auto scaling configuration name can be used in multiple revisions of a configuration.",
    }).check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ),
  MaxConcurrency: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of concurrent requests that an instance processes. If the number of concurrent requests exceeds this limit, App Runner scales the service up to use more instances to process the requests.",
    }).check(Schema.isInt()),
  ),
  MaxSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of instances that an App Runner service scales up to. At most MaxSize instances actively serve traffic for your service.",
    }).check(Schema.isInt()),
  ),
  MinSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The minimum number of instances that App Runner provisions for a service. The service always has at least MinSize provisioned instances. Some of them actively serve traffic. The rest of them (provisioned and inactive instances) are a cost-effective compute capacity reserve and are ready to be quickly activated. You pay for memory usage of all the provisioned instances. You pay for CPU usage of only the active subset.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of metadata items that you can associate with your auto scaling configuration resource. A tag is a key-value pair.",
    }),
  ),
});

export type AWSAutoScalingConfigurationProps =
  typeof AWSAutoScalingConfigurationPropsSchema.Type;

export const AWSAutoScalingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apprunner",
    resource: "autoscalingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["AutoScalingConfigurationName"],
        ["MaxConcurrency"],
        ["MaxSize"],
        ["MinSize"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/AutoScalingConfigurationArn"],
  });

export const AWSAutoScalingConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAutoScalingConfigurationResourceSchema,
);

export type AWSAutoScalingConfigurationOutputs =
  typeof AWSAutoScalingConfigurationOutputsSchema.Type;

export const AWSAutoScalingConfigurationOutputsSchema = Schema.Struct({
  AutoScalingConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of this auto scaling configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
  AutoScalingConfigurationRevision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The revision of this auto scaling configuration. It\'s unique among all the active configurations ("Status": "ACTIVE") that share the same AutoScalingConfigurationName.',
    }).check(Schema.isInt()),
  ),
  Latest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "It's set to true for the configuration with the highest Revision among all configurations that share the same AutoScalingConfigurationName. It's set to false otherwise. App Runner temporarily doubles the number of provisioned instances during deployments, to maintain the same capacity for both old and new code.",
    }),
  ),
});

export type AWSAutoScalingConfigurationRequest =
  typeof AWSAutoScalingConfigurationRequestSchema.Type;

export const AWSAutoScalingConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSAutoScalingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutoScalingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apprunner"),
  resource: Schema.tag("autoscalingconfiguration"),
});

/**
 * The AWSAutoScalingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutoScalingConfigurationResource<
  Props = AWSAutoScalingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSAutoScalingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AutoScalingConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingConfigurationArn() {
    return this.readOutput(
      "AutoScalingConfigurationArn",
      Schema.requiredKey(
        AWSAutoScalingConfigurationOutputsSchema.fields
          .AutoScalingConfigurationArn,
      ),
    );
  }
  /**
   * The AutoScalingConfigurationRevision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingConfigurationRevision() {
    return this.readOutput(
      "AutoScalingConfigurationRevision",
      Schema.requiredKey(
        AWSAutoScalingConfigurationOutputsSchema.fields
          .AutoScalingConfigurationRevision,
      ),
    );
  }
  /**
   * The Latest getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Latest() {
    return this.readOutput(
      "Latest",
      Schema.requiredKey(
        AWSAutoScalingConfigurationOutputsSchema.fields.Latest,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAutoScalingConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAutoScalingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAutoScalingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutoScalingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAutoScalingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutoScalingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutoScalingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutoScalingConfigurationResource(fields);
}

/**
 * The AWSAutoScalingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutoScalingConfiguration = Effect.fn(
  "AWSAutoScalingConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAutoScalingConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAutoScalingConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAutoScalingConfigurationResourceTypeSchema,
    {
      propsSchema: AWSAutoScalingConfigurationPropsSchema,
      requestSchema: AWSAutoScalingConfigurationRequestSchema,
      outputsSchema: AWSAutoScalingConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAutoScalingConfigurationResource =
    createAWSAutoScalingConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
