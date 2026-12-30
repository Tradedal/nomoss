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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(.*?)", "u"),
);

const ComputeNodeGroupConfiguration = Schema.Struct({
  ComputeNodeGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The compute node group ID for the compute node group configuration.",
    }),
  ),
}).annotate({
  description: "The compute node group configuration for a queue.",
  identifier: "ComputeNodeGroupConfiguration",
});

const ResourceInputItems = Schema.Array(ComputeNodeGroupConfiguration).annotate(
  {
    description:
      "The list of compute node group configurations associated with the queue. Queues assign jobs to associated compute node groups.",
  },
);

const SlurmCustomSetting = Schema.Struct({
  ParameterName: Schema.String.annotate({
    description:
      "AWS PCS supports configuration of the Slurm parameters for queues:.",
  }),
  ParameterValue: Schema.String.annotate({
    description: "The value for the configured Slurm setting.",
  }),
}).annotate({
  description: "Additional settings that directly map to Slurm settings.",
  identifier: "SlurmCustomSetting",
});

const ResourceInputProperties = Schema.Struct({
  SlurmCustomSettings: Schema.optionalKey(
    Schema.Array(SlurmCustomSetting).annotate({
      description:
        "Custom Slurm parameters that directly map to Slurm configuration settings.",
    }),
  ),
}).annotate({ description: "The Slurm configuration for the queue." });

const ErrorInfo = Schema.Struct({
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: "The short-form error code." }),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({ description: "The detailed error information." }),
  ),
}).annotate({
  description: "An error that occurred during resource provisioning.",
  identifier: "ErrorInfo",
});

export type AWSQueueProps = typeof AWSQueuePropsSchema.Type;

export const AWSQueueResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pcs",
  resource: "queue",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["ClusterId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSQueuePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ClusterId: Schema.String.annotate({
      description: "The ID of the cluster of the queue.",
    }),
    ComputeNodeGroupConfigurations: Schema.optionalKey(ResourceInputItems),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name that identifies the queue.",
      }),
    ),
    SlurmConfiguration: Schema.optionalKey(ResourceInputProperties),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
      }),
    ),
  }),
  AWSQueueResourceSchema,
);

export type AWSQueueOutputs = typeof AWSQueueOutputsSchema.Type;

export const AWSQueueOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique Amazon Resource Name (ARN) of the queue.",
    }).check(resourcePattern_2),
  ),
  ErrorInfo: Schema.optionalKey(
    Schema.Array(ErrorInfo).annotate({
      description:
        "The list of errors that occurred during queue provisioning.",
    }),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The generated unique ID of the queue.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "ACTIVE",
      "UPDATING",
      "DELETING",
      "CREATE_FAILED",
      "DELETE_FAILED",
      "UPDATE_FAILED",
    ]).annotate({
      description:
        "The provisioning status of the queue. The provisioning status doesn't indicate the overall health of the queue.",
    }),
  ),
});

export type AWSQueueRequest = typeof AWSQueueRequestSchema.Type;

export const AWSQueueRequestSchema = Schema.Struct({
  ClusterId: Schema.String.annotate({
    description: "The ID of the cluster of the queue.",
  }),
  ComputeNodeGroupConfigurations: Schema.optionalKey(ResourceInputItems),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name that identifies the queue.",
    }),
  ),
  SlurmConfiguration: Schema.optionalKey(ResourceInputProperties),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "1 or more tags added to the resource. Each tag consists of a tag key and tag value. The tag value is optional and can be an empty string.",
    }),
  ),
});

/**
 * The AWSQueueResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("pcs"),
  resource: Schema.tag("queue"),
});

/**
 * The AWSQueueResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueResource<
  Props = AWSQueueProps,
> extends ResourceDeclaration<typeof AWSQueueResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ErrorInfo getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorInfo() {
    return this.readOutput(
      "ErrorInfo",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.ErrorInfo),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueueOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSQueueOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueueDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSQueueResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueResource(fields);
}

/**
 * The AWSQueue function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueue = Effect.fn("AWSQueue")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSQueueProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSQueuePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSQueueResourceTypeSchema, {
    propsSchema: AWSQueuePropsSchema,
    requestSchema: AWSQueueRequestSchema,
    outputsSchema: AWSQueueOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSQueueResource = createAWSQueueDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
