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

const FunctionDefinitionVersion = Schema.Struct({
  DefaultConfig: Schema.optionalKey(DefaultConfig),
  Functions: Schema.Array(Function),
}).annotate({ identifier: "FunctionDefinitionVersion" });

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

const FunctionDefinitionVersion_1 = Schema.Struct({
  DefaultConfig: Schema.optionalKey(DefaultConfig),
  Functions: Schema.Array(Function_1),
}).annotate({ identifier: "FunctionDefinitionVersion_1" });

export type AWSFunctionDefinitionProps =
  typeof AWSFunctionDefinitionPropsSchema.Type;

export const AWSFunctionDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "greengrass",
    resource: "functiondefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InitialVersion"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFunctionDefinitionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String,
    InitialVersion: Schema.optionalKey(FunctionDefinitionVersion),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema),
    ),
  }),
  AWSFunctionDefinitionResourceSchema,
);

export type AWSFunctionDefinitionOutputs =
  typeof AWSFunctionDefinitionOutputsSchema.Type;

export const AWSFunctionDefinitionOutputsSchema = Schema.Struct({
  LatestVersionArn: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
});

export type AWSFunctionDefinitionRequest =
  typeof AWSFunctionDefinitionRequestSchema.Type;

export const AWSFunctionDefinitionRequestSchema = Schema.Struct({
  Name: Schema.String,
  InitialVersion: Schema.optionalKey(FunctionDefinitionVersion_1),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ),
});

/**
 * The AWSFunctionDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFunctionDefinitionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("greengrass"),
  resource: Schema.tag("functiondefinition"),
});

/**
 * The AWSFunctionDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFunctionDefinitionResource<
  Props = AWSFunctionDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSFunctionDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The LatestVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersionArn() {
    return this.readOutput(
      "LatestVersionArn",
      Schema.requiredKey(
        AWSFunctionDefinitionOutputsSchema.fields.LatestVersionArn,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSFunctionDefinitionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSFunctionDefinitionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFunctionDefinitionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSFunctionDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFunctionDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFunctionDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFunctionDefinitionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFunctionDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFunctionDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFunctionDefinitionResource(fields);
}

/**
 * The AWSFunctionDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFunctionDefinition = Effect.fn("AWSFunctionDefinition")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFunctionDefinitionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFunctionDefinitionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFunctionDefinitionResourceTypeSchema,
      {
        propsSchema: AWSFunctionDefinitionPropsSchema,
        requestSchema: AWSFunctionDefinitionRequestSchema,
        outputsSchema: AWSFunctionDefinitionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFunctionDefinitionResource =
      createAWSFunctionDefinitionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
