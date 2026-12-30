// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const RunAs = Schema.Struct({
  Uid: Schema.optionalKey(Schema.Int),
  Gid: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "RunAs" });

const Execution = Schema.Struct({
  IsolationMode: Schema.optionalKey(Schema.String),
  RunAs: Schema.optionalKey(RunAs),
}).annotate({ identifier: "Execution" });

const DefaultConfig = Schema.Struct({ Execution: Execution }).annotate({
  identifier: "DefaultConfig",
});

const ResourceAccessPolicy = Schema.Struct({
  ResourceId: Schema.String,
  Permission: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResourceAccessPolicy" });

const ResourceInputItems = Schema.Array(ResourceAccessPolicy);

const Environment = Schema.Struct({
  Variables: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema),
  ),
  Execution: Schema.optionalKey(Execution),
  ResourceAccessPolicies: Schema.optionalKey(ResourceInputItems),
  AccessSysfs: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Environment" });

const FunctionConfiguration = Schema.Struct({
  MemorySize: Schema.optionalKey(Schema.Int),
  Pinned: Schema.optionalKey(Schema.Boolean),
  ExecArgs: Schema.optionalKey(Schema.String),
  Timeout: Schema.optionalKey(Schema.Int),
  EncodingType: Schema.optionalKey(Schema.String),
  Environment: Schema.optionalKey(Environment),
  Executable: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FunctionConfiguration" });

const Function = Schema.Struct({
  FunctionArn: Schema.String,
  FunctionConfiguration: FunctionConfiguration,
  Id: Schema.String,
}).annotate({ identifier: "Function" });

const Environment_1 = Schema.Struct({
  Variables: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
  Execution: Schema.optionalKey(Execution),
  ResourceAccessPolicies: Schema.optionalKey(ResourceInputItems),
  AccessSysfs: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Environment_1" });

const FunctionConfiguration_1 = Schema.Struct({
  MemorySize: Schema.optionalKey(Schema.Int),
  Pinned: Schema.optionalKey(Schema.Boolean),
  ExecArgs: Schema.optionalKey(Schema.String),
  Timeout: Schema.optionalKey(Schema.Int),
  EncodingType: Schema.optionalKey(Schema.String),
  Environment: Schema.optionalKey(Environment_1),
  Executable: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FunctionConfiguration_1" });

const Function_1 = Schema.Struct({
  FunctionArn: Schema.String,
  FunctionConfiguration: FunctionConfiguration_1,
  Id: Schema.String,
}).annotate({ identifier: "Function_1" });

export type AWSFunctionDefinitionVersionProps =
  typeof AWSFunctionDefinitionVersionPropsSchema.Type;

export const AWSFunctionDefinitionVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "functiondefinitionversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Functions"], ["FunctionDefinitionId"], ["DefaultConfig"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFunctionDefinitionVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DefaultConfig: Schema.optionalKey(DefaultConfig),
    Functions: Schema.Array(Function),
    FunctionDefinitionId: Schema.String,
  }),
  AWSFunctionDefinitionVersionResourceSchema,
);

export type AWSFunctionDefinitionVersionOutputs =
  typeof AWSFunctionDefinitionVersionOutputsSchema.Type;

export const AWSFunctionDefinitionVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSFunctionDefinitionVersionRequest =
  typeof AWSFunctionDefinitionVersionRequestSchema.Type;

export const AWSFunctionDefinitionVersionRequestSchema = Schema.Struct({
  DefaultConfig: Schema.optionalKey(DefaultConfig),
  Functions: Schema.Array(Function_1),
  FunctionDefinitionId: Schema.String,
});

/**
 * The AWSFunctionDefinitionVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFunctionDefinitionVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("functiondefinitionversion"),
});

/**
 * The AWSFunctionDefinitionVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFunctionDefinitionVersionResource<
  Props = AWSFunctionDefinitionVersionProps,
> extends ResourceDeclaration<
  typeof AWSFunctionDefinitionVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFunctionDefinitionVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSFunctionDefinitionVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSFunctionDefinitionVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFunctionDefinitionVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFunctionDefinitionVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSFunctionDefinitionVersionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFunctionDefinitionVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFunctionDefinitionVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFunctionDefinitionVersionResource(fields);
}

/**
 * The AWSFunctionDefinitionVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFunctionDefinitionVersion = Effect.fn(
  "AWSFunctionDefinitionVersion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFunctionDefinitionVersionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSFunctionDefinitionVersionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFunctionDefinitionVersionResourceTypeSchema,
    {
      propsSchema: AWSFunctionDefinitionVersionPropsSchema,
      requestSchema: AWSFunctionDefinitionVersionRequestSchema,
      outputsSchema: AWSFunctionDefinitionVersionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFunctionDefinitionVersionResource =
    createAWSFunctionDefinitionVersionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
