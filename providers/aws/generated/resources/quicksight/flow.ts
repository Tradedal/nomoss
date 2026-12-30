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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp('^(?!\\s+$)[^{}"\\\\<>]*$', "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const Permission = Schema.Struct({
  Actions: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  Principal: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Permission" });

const ResourceInputProperties = Schema.Struct({
  AwsAccountId: Schema.String.check(
    Schema.isMinCodePoints(12),
    Schema.isMaxCodePoints(12),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
  FlowDefinition: Schema.Json.annotate({ expected: "JSON value" }),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Permissions: Schema.optionalKey(Schema.Array(Permission)),
});

const FlowPublishState = Schema.Literals([
  "PUBLISHED",
  "DRAFT",
  "PENDING_APPROVAL",
]).annotate({ identifier: "FlowPublishState" });

const StepAliasMapping = Schema.Struct({
  StepId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  StepAlias: Schema.String,
}).annotate({ identifier: "StepAliasMapping" });

export type AWSFlowProps = typeof AWSFlowPropsSchema.Type;

export const AWSFlowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "quicksight",
  resource: "flow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AwsAccountId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSFlowPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowResourceSchema,
);

export type AWSFlowOutputs = typeof AWSFlowOutputsSchema.Type;

export const AWSFlowOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  FlowId: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  PublishState: Schema.optionalKey(FlowPublishState),
  StepAliases: Schema.optionalKey(Schema.Array(StepAliasMapping)),
});

export type AWSFlowRequest = typeof AWSFlowRequestSchema.Type;

export const AWSFlowRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("quicksight"),
  resource: Schema.tag("flow"),
});

/**
 * The AWSFlowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowResource<Props = AWSFlowProps> extends ResourceDeclaration<
  typeof AWSFlowResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The FlowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowId() {
    return this.readOutput(
      "FlowId",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.FlowId),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The PublishState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublishState() {
    return this.readOutput(
      "PublishState",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.PublishState),
    );
  }
  /**
   * The StepAliases getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StepAliases() {
    return this.readOutput(
      "StepAliases",
      Schema.requiredKey(AWSFlowOutputsSchema.fields.StepAliases),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFlowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFlowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowResource(fields);
}

/**
 * The AWSFlow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlow = Effect.fn("AWSFlow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFlowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFlowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFlowResourceTypeSchema, {
    propsSchema: AWSFlowPropsSchema,
    requestSchema: AWSFlowRequestSchema,
    outputsSchema: AWSFlowOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFlowResource = createAWSFlowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
