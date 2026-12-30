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

const TraceConfiguration = Schema.Struct({
  Vendor: Schema.Literal("AWSXRAY").annotate({
    description:
      "The implementation provider chosen for tracing App Runner services.",
  }),
}).annotate({
  description:
    "Describes the configuration of the tracing feature within an AWS App Runner observability configuration.",
  identifier: "TraceConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  ObservabilityConfigurationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the observability configuration. When you use it for the first time in an AWS Region, App Runner creates revision number 1 of this name. When you use the same name in subsequent calls, App Runner creates incremental revisions of the configuration.",
    }).check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
  ),
  TraceConfiguration: Schema.optionalKey(TraceConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of metadata items that you can associate with your observability configuration resource. A tag is a key-value pair.",
    }),
  ),
});

export type AWSObservabilityConfigurationProps =
  typeof AWSObservabilityConfigurationPropsSchema.Type;

export const AWSObservabilityConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apprunner",
    resource: "observabilityconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ObservabilityConfigurationName"],
        ["TraceConfiguration"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/ObservabilityConfigurationArn"],
  });

export const AWSObservabilityConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSObservabilityConfigurationResourceSchema,
);

export type AWSObservabilityConfigurationOutputs =
  typeof AWSObservabilityConfigurationOutputsSchema.Type;

export const AWSObservabilityConfigurationOutputsSchema = Schema.Struct({
  ObservabilityConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of this ObservabilityConfiguration",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
  ObservabilityConfigurationRevision: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The revision of this observability configuration. It's unique among all the active configurations ('Status': 'ACTIVE') that share the same ObservabilityConfigurationName.",
    }).check(Schema.isInt()),
  ),
  Latest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "It's set to true for the configuration with the highest Revision among all configurations that share the same Name. It's set to false otherwise.",
    }),
  ),
});

export type AWSObservabilityConfigurationRequest =
  typeof AWSObservabilityConfigurationRequestSchema.Type;

export const AWSObservabilityConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSObservabilityConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSObservabilityConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apprunner"),
  resource: Schema.tag("observabilityconfiguration"),
});

/**
 * The AWSObservabilityConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSObservabilityConfigurationResource<
  Props = AWSObservabilityConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSObservabilityConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ObservabilityConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ObservabilityConfigurationArn() {
    return this.readOutput(
      "ObservabilityConfigurationArn",
      Schema.requiredKey(
        AWSObservabilityConfigurationOutputsSchema.fields
          .ObservabilityConfigurationArn,
      ),
    );
  }
  /**
   * The ObservabilityConfigurationRevision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ObservabilityConfigurationRevision() {
    return this.readOutput(
      "ObservabilityConfigurationRevision",
      Schema.requiredKey(
        AWSObservabilityConfigurationOutputsSchema.fields
          .ObservabilityConfigurationRevision,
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
        AWSObservabilityConfigurationOutputsSchema.fields.Latest,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSObservabilityConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSObservabilityConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSObservabilityConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSObservabilityConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSObservabilityConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSObservabilityConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSObservabilityConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSObservabilityConfigurationResource(fields);
}

/**
 * The AWSObservabilityConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSObservabilityConfiguration = Effect.fn(
  "AWSObservabilityConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSObservabilityConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSObservabilityConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSObservabilityConfigurationResourceTypeSchema,
    {
      propsSchema: AWSObservabilityConfigurationPropsSchema,
      requestSchema: AWSObservabilityConfigurationRequestSchema,
      outputsSchema: AWSObservabilityConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSObservabilityConfigurationResource =
    createAWSObservabilityConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
