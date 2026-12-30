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

const GitConfig = Schema.Struct({
  SecretArn: Schema.optionalKey(Schema.String),
  RepositoryUrl: Schema.String,
  Branch: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GitConfig" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  GitConfig: GitConfig,
  CodeRepositoryName: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSCodeRepositoryProps = typeof AWSCodeRepositoryPropsSchema.Type;

export const AWSCodeRepositoryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sagemaker",
    resource: "coderepository",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CodeRepositoryName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCodeRepositoryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCodeRepositoryResourceSchema,
);

export type AWSCodeRepositoryOutputs =
  typeof AWSCodeRepositoryOutputsSchema.Type;

export const AWSCodeRepositoryOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSCodeRepositoryRequest =
  typeof AWSCodeRepositoryRequestSchema.Type;

export const AWSCodeRepositoryRequestSchema = ResourceInputProperties;

/**
 * The AWSCodeRepositoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCodeRepositoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("coderepository"),
});

/**
 * The AWSCodeRepositoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCodeRepositoryResource<
  Props = AWSCodeRepositoryProps,
> extends ResourceDeclaration<
  typeof AWSCodeRepositoryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCodeRepositoryOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCodeRepositoryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCodeRepositoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCodeRepositoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCodeRepositoryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCodeRepositoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCodeRepositoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCodeRepositoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCodeRepositoryResource(fields);
}

/**
 * The AWSCodeRepository function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCodeRepository = Effect.fn("AWSCodeRepository")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCodeRepositoryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCodeRepositoryPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCodeRepositoryResourceTypeSchema,
      {
        propsSchema: AWSCodeRepositoryPropsSchema,
        requestSchema: AWSCodeRepositoryRequestSchema,
        outputsSchema: AWSCodeRepositoryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCodeRepositoryResource =
      createAWSCodeRepositoryDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
