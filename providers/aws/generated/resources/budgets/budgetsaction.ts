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

const ActionThreshold = Schema.Struct({
  Value: Schema.Finite,
  Type: Schema.Literals(["PERCENTAGE", "ABSOLUTE_VALUE"]),
}).annotate({ identifier: "ActionThreshold" });

const Subscriber = Schema.Struct({
  Type: Schema.Literals(["SNS", "EMAIL"]),
  Address: Schema.String,
}).annotate({ identifier: "Subscriber" });

const IamActionDefinition = Schema.Struct({
  PolicyArn: Schema.String,
  Roles: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
  Groups: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
  Users: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
}).annotate({ identifier: "IamActionDefinition" });

const ScpActionDefinition = Schema.Struct({
  PolicyId: Schema.String,
  TargetIds: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
  ),
}).annotate({ identifier: "ScpActionDefinition" });

const SsmActionDefinition = Schema.Struct({
  Subtype: Schema.Literals(["STOP_EC2_INSTANCES", "STOP_RDS_INSTANCES"]),
  Region: Schema.String,
  InstanceIds: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100),
  ),
}).annotate({ identifier: "SsmActionDefinition" });

const Definition = Schema.Struct({
  IamActionDefinition: Schema.optionalKey(IamActionDefinition),
  ScpActionDefinition: Schema.optionalKey(ScpActionDefinition),
  SsmActionDefinition: Schema.optionalKey(SsmActionDefinition),
}).annotate({ identifier: "Definition" });

const ResourceTag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "ResourceTag" });

const ResourceInputProperties = Schema.Struct({
  BudgetName: Schema.String,
  NotificationType: Schema.Literals(["ACTUAL", "FORECASTED"]),
  ActionType: Schema.Literals([
    "APPLY_IAM_POLICY",
    "APPLY_SCP_POLICY",
    "RUN_SSM_DOCUMENTS",
  ]),
  ActionThreshold: ActionThreshold,
  ExecutionRoleArn: Schema.String,
  ApprovalModel: Schema.optionalKey(Schema.Literals(["AUTOMATIC", "MANUAL"])),
  Subscribers: Schema.Array(Subscriber).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(11),
  ),
  Definition: Definition,
  ResourceTags: Schema.optionalKey(Schema.Array(ResourceTag)),
});

export type AWSBudgetsActionProps = typeof AWSBudgetsActionPropsSchema.Type;

export const AWSBudgetsActionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "budgets",
    resource: "budgetsaction",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ActionType"], ["BudgetName"]],
    },
    primaryIdentifier: ["/properties/ActionId", "/properties/BudgetName"],
  });

export const AWSBudgetsActionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBudgetsActionResourceSchema,
);

export type AWSBudgetsActionOutputs = typeof AWSBudgetsActionOutputsSchema.Type;

export const AWSBudgetsActionOutputsSchema = Schema.Struct({
  ActionId: Schema.optionalKey(Schema.String),
  BudgetName: Schema.String,
});

export type AWSBudgetsActionRequest = typeof AWSBudgetsActionRequestSchema.Type;

export const AWSBudgetsActionRequestSchema = ResourceInputProperties;

/**
 * The AWSBudgetsActionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBudgetsActionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("budgets"),
  resource: Schema.tag("budgetsaction"),
});

/**
 * The AWSBudgetsActionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBudgetsActionResource<
  Props = AWSBudgetsActionProps,
> extends ResourceDeclaration<
  typeof AWSBudgetsActionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ActionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ActionId() {
    return this.readOutput(
      "ActionId",
      Schema.requiredKey(AWSBudgetsActionOutputsSchema.fields.ActionId),
    );
  }
  /**
   * The BudgetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BudgetName() {
    return this.readOutput(
      "BudgetName",
      AWSBudgetsActionOutputsSchema.fields.BudgetName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBudgetsActionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBudgetsActionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBudgetsActionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBudgetsActionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBudgetsActionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBudgetsActionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBudgetsActionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBudgetsActionResource(fields);
}

/**
 * The AWSBudgetsAction function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBudgetsAction = Effect.fn("AWSBudgetsAction")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBudgetsActionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBudgetsActionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBudgetsActionResourceTypeSchema,
      {
        propsSchema: AWSBudgetsActionPropsSchema,
        requestSchema: AWSBudgetsActionRequestSchema,
        outputsSchema: AWSBudgetsActionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBudgetsActionResource =
      createAWSBudgetsActionDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
