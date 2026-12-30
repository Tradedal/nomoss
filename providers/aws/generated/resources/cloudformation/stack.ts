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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const ResourceInputItems = Schema.Array(
  Schema.Literals([
    "CAPABILITY_IAM",
    "CAPABILITY_NAMED_IAM",
    "CAPABILITY_AUTO_EXPAND",
  ]),
);

const ResourceInputItems_1 = Schema.Array(Schema.String).check(
  Schema.isMaxLength(5),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag).check(Schema.isMaxLength(50));

const Output = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  ExportName: Schema.optionalKey(Schema.String),
  OutputKey: Schema.optionalKey(Schema.String),
  OutputValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Output" });

export type AWSStackProps = typeof AWSStackPropsSchema.Type;

export const AWSStackResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudformation",
  resource: "stack",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["StackName"]],
  },
  primaryIdentifier: ["/properties/StackId"],
});

export const AWSStackPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Capabilities: Schema.optionalKey(ResourceInputItems),
    RoleARN: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    DisableRollback: Schema.optionalKey(Schema.Boolean),
    EnableTerminationProtection: Schema.optionalKey(Schema.Boolean),
    NotificationARNs: Schema.optionalKey(ResourceInputItems_1),
    Parameters: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    StackName: Schema.String,
    StackPolicyBody: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
    StackPolicyURL: Schema.optionalKey(Schema.String),
    StackStatusReason: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    TemplateBody: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]),
    ),
    TemplateURL: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    ),
    TimeoutInMinutes: Schema.optionalKey(
      Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
    ),
  }),
  AWSStackResourceSchema,
);

export type AWSStackOutputs = typeof AWSStackOutputsSchema.Type;

export const AWSStackOutputsSchema = Schema.Struct({
  StackId: Schema.optionalKey(Schema.String),
  StackStatus: Schema.optionalKey(
    Schema.Literals([
      "CREATE_IN_PROGRESS",
      "CREATE_FAILED",
      "CREATE_COMPLETE",
      "ROLLBACK_IN_PROGRESS",
      "ROLLBACK_FAILED",
      "ROLLBACK_COMPLETE",
      "DELETE_IN_PROGRESS",
      "DELETE_FAILED",
      "DELETE_COMPLETE",
      "UPDATE_IN_PROGRESS",
      "UPDATE_COMPLETE_CLEANUP_IN_PROGRESS",
      "UPDATE_COMPLETE",
      "UPDATE_FAILED",
      "UPDATE_ROLLBACK_IN_PROGRESS",
      "UPDATE_ROLLBACK_FAILED",
      "UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS",
      "UPDATE_ROLLBACK_COMPLETE",
      "REVIEW_IN_PROGRESS",
      "IMPORT_IN_PROGRESS",
      "IMPORT_COMPLETE",
      "IMPORT_ROLLBACK_IN_PROGRESS",
      "IMPORT_ROLLBACK_FAILED",
      "IMPORT_ROLLBACK_COMPLETE",
    ]),
  ),
  CreationTime: Schema.optionalKey(Schema.String),
  RootId: Schema.optionalKey(Schema.String),
  ParentId: Schema.optionalKey(Schema.String),
  ChangeSetId: Schema.optionalKey(Schema.String),
  Outputs: Schema.optionalKey(Schema.Array(Output)),
  LastUpdateTime: Schema.optionalKey(Schema.String),
});

export type AWSStackRequest = typeof AWSStackRequestSchema.Type;

export const AWSStackRequestSchema = Schema.Struct({
  Capabilities: Schema.optionalKey(ResourceInputItems),
  RoleARN: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  DisableRollback: Schema.optionalKey(Schema.Boolean),
  EnableTerminationProtection: Schema.optionalKey(Schema.Boolean),
  NotificationARNs: Schema.optionalKey(ResourceInputItems_1),
  Parameters: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  StackName: Schema.String,
  StackPolicyBody: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  StackPolicyURL: Schema.optionalKey(Schema.String),
  StackStatusReason: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  TemplateBody: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]),
  ),
  TemplateURL: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  TimeoutInMinutes: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
});

/**
 * The AWSStackResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStackResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("stack"),
});

/**
 * The AWSStackResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStackResource<
  Props = AWSStackProps,
> extends ResourceDeclaration<typeof AWSStackResourceTypeSchema.Type, Props> {
  /**
   * The StackId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackId() {
    return this.readOutput(
      "StackId",
      Schema.requiredKey(AWSStackOutputsSchema.fields.StackId),
    );
  }
  /**
   * The StackStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackStatus() {
    return this.readOutput(
      "StackStatus",
      Schema.requiredKey(AWSStackOutputsSchema.fields.StackStatus),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSStackOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The RootId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RootId() {
    return this.readOutput(
      "RootId",
      Schema.requiredKey(AWSStackOutputsSchema.fields.RootId),
    );
  }
  /**
   * The ParentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ParentId() {
    return this.readOutput(
      "ParentId",
      Schema.requiredKey(AWSStackOutputsSchema.fields.ParentId),
    );
  }
  /**
   * The ChangeSetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ChangeSetId() {
    return this.readOutput(
      "ChangeSetId",
      Schema.requiredKey(AWSStackOutputsSchema.fields.ChangeSetId),
    );
  }
  /**
   * The Outputs getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Outputs() {
    return this.readOutput(
      "Outputs",
      Schema.requiredKey(AWSStackOutputsSchema.fields.Outputs),
    );
  }
  /**
   * The LastUpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdateTime() {
    return this.readOutput(
      "LastUpdateTime",
      Schema.requiredKey(AWSStackOutputsSchema.fields.LastUpdateTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStackOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStackOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStackDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStackDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStackResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStackResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStackResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStackResource(fields);
}

/**
 * The AWSStack function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStack = Effect.fn("AWSStack")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStackProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStackPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSStackResourceTypeSchema, {
    propsSchema: AWSStackPropsSchema,
    requestSchema: AWSStackRequestSchema,
    outputsSchema: AWSStackOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSStackResource = createAWSStackDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
