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
  new globalThis.RegExp("arn:(aws|aws-us-gov|aws-cn):kafkaconnect:.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the worker configuration.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A summary description of the worker configuration.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  PropertiesFileContent: Schema.String.annotate({
    description:
      "Base64 encoded contents of connect-distributed.properties file.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "A collection of tags associated with a resource",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSWorkerConfigurationProps =
  typeof AWSWorkerConfigurationPropsSchema.Type;

export const AWSWorkerConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "kafkaconnect",
    resource: "workerconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Description"], ["PropertiesFileContent"]],
    },
    primaryIdentifier: ["/properties/WorkerConfigurationArn"],
  });

export const AWSWorkerConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkerConfigurationResourceSchema,
);

export type AWSWorkerConfigurationOutputs =
  typeof AWSWorkerConfigurationOutputsSchema.Type;

export const AWSWorkerConfigurationOutputsSchema = Schema.Struct({
  WorkerConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the custom configuration.",
    }).check(resourcePattern_1),
  ),
  Revision: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The description of a revision of the worker configuration.",
      format: "int64",
    }).check(Schema.isInt()),
  ),
});

export type AWSWorkerConfigurationRequest =
  typeof AWSWorkerConfigurationRequestSchema.Type;

export const AWSWorkerConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkerConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkerConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kafkaconnect"),
  resource: Schema.tag("workerconfiguration"),
});

/**
 * The AWSWorkerConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkerConfigurationResource<
  Props = AWSWorkerConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSWorkerConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkerConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkerConfigurationArn() {
    return this.readOutput(
      "WorkerConfigurationArn",
      Schema.requiredKey(
        AWSWorkerConfigurationOutputsSchema.fields.WorkerConfigurationArn,
      ),
    );
  }
  /**
   * The Revision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Revision() {
    return this.readOutput(
      "Revision",
      Schema.requiredKey(AWSWorkerConfigurationOutputsSchema.fields.Revision),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkerConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSWorkerConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWorkerConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkerConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkerConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkerConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkerConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkerConfigurationResource(fields);
}

/**
 * The AWSWorkerConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkerConfiguration = Effect.fn("AWSWorkerConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWorkerConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWorkerConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWorkerConfigurationResourceTypeSchema,
      {
        propsSchema: AWSWorkerConfigurationPropsSchema,
        requestSchema: AWSWorkerConfigurationRequestSchema,
        outputsSchema: AWSWorkerConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWorkerConfigurationResource =
      createAWSWorkerConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
