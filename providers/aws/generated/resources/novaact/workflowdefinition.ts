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
  new globalThis.RegExp("^[a-z0-9][a-z0-9.-]*[a-z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9!\\-_.*'()]+(?:\\/[a-zA-Z0-9!\\-_.*'()]+)*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,40}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov):nova-act:[a-z0-9-]+:[0-9]{12}:workflow-definition\\/[a-zA-Z0-9_-]{1,40}$",
    "u",
  ),
);

const WorkflowExportConfig = Schema.Struct({
  S3BucketName: Schema.String.annotate({
    description:
      "The name of the Amazon S3 bucket for exporting workflow data.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional prefix for Amazon S3 object keys to organize exported data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description:
    "Configuration settings for exporting workflow execution data and logs to Amazon S3.",
  identifier: "WorkflowExportConfig",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional description of the workflow definition's purpose and functionality.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4000)),
  ),
  ExportConfig: Schema.optionalKey(WorkflowExportConfig),
  Name: Schema.String.annotate({
    description:
      "The name of the workflow definition. Must be unique within your account and region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(40),
    resourcePattern_3,
  ),
});

export type AWSWorkflowDefinitionProps =
  typeof AWSWorkflowDefinitionPropsSchema.Type;

export const AWSWorkflowDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "novaact",
    resource: "workflowdefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["Description"], ["ExportConfig"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSWorkflowDefinitionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkflowDefinitionResourceSchema,
);

export type AWSWorkflowDefinitionOutputs =
  typeof AWSWorkflowDefinitionOutputsSchema.Type;

export const AWSWorkflowDefinitionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the workflow definition.",
    }).check(resourcePattern_4),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the workflow definition was created.",
      format: "date-time",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "DELETING"]).annotate({
      description: "The current status of the workflow definition.",
    }),
  ),
});

export type AWSWorkflowDefinitionRequest =
  typeof AWSWorkflowDefinitionRequestSchema.Type;

export const AWSWorkflowDefinitionRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkflowDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("novaact"),
  resource: Schema.tag("workflowdefinition"),
});

/**
 * The AWSWorkflowDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowDefinitionResource<
  Props = AWSWorkflowDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkflowDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSWorkflowDefinitionOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSWorkflowDefinitionOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSWorkflowDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSWorkflowDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowDefinitionResource(fields);
}

/**
 * The AWSWorkflowDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflowDefinition = Effect.fn("AWSWorkflowDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWorkflowDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWorkflowDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWorkflowDefinitionResourceTypeSchema,
      {
        propsSchema: AWSWorkflowDefinitionPropsSchema,
        requestSchema: AWSWorkflowDefinitionRequestSchema,
        outputsSchema: AWSWorkflowDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWorkflowDefinitionResource =
      createAWSWorkflowDefinitionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
