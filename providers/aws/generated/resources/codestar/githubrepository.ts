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

const S3 = Schema.Struct({
  ObjectVersion: Schema.optionalKey(Schema.String),
  Bucket: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "S3" });

const Code = Schema.Struct({ S3: S3 }).annotate({ identifier: "Code" });

const ResourceInputProperties = Schema.Struct({
  EnableIssues: Schema.optionalKey(Schema.Boolean),
  ConnectionArn: Schema.optionalKey(Schema.String),
  RepositoryName: Schema.String,
  RepositoryAccessToken: Schema.optionalKey(Schema.String),
  RepositoryOwner: Schema.String,
  IsPrivate: Schema.optionalKey(Schema.Boolean),
  Code: Schema.optionalKey(Code),
  RepositoryDescription: Schema.optionalKey(Schema.String),
});

export type AWSGitHubRepositoryProps =
  typeof AWSGitHubRepositoryPropsSchema.Type;

export const AWSGitHubRepositoryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codestar",
    resource: "githubrepository",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSGitHubRepositoryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGitHubRepositoryResourceSchema,
);

export type AWSGitHubRepositoryOutputs =
  typeof AWSGitHubRepositoryOutputsSchema.Type;

export const AWSGitHubRepositoryOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSGitHubRepositoryRequest =
  typeof AWSGitHubRepositoryRequestSchema.Type;

export const AWSGitHubRepositoryRequestSchema = ResourceInputProperties;

/**
 * The AWSGitHubRepositoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGitHubRepositoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codestar"),
  resource: Schema.tag("githubrepository"),
});

/**
 * The AWSGitHubRepositoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGitHubRepositoryResource<
  Props = AWSGitHubRepositoryProps,
> extends ResourceDeclaration<
  typeof AWSGitHubRepositoryResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSGitHubRepositoryOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGitHubRepositoryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGitHubRepositoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGitHubRepositoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGitHubRepositoryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGitHubRepositoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGitHubRepositoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGitHubRepositoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGitHubRepositoryResource(fields);
}

/**
 * The AWSGitHubRepository function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGitHubRepository = Effect.fn("AWSGitHubRepository")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGitHubRepositoryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGitHubRepositoryPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGitHubRepositoryResourceTypeSchema,
      {
        propsSchema: AWSGitHubRepositoryPropsSchema,
        requestSchema: AWSGitHubRepositoryRequestSchema,
        outputsSchema: AWSGitHubRepositoryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGitHubRepositoryResource =
      createAWSGitHubRepositoryDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
