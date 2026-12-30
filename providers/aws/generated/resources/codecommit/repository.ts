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

const RepositoryTrigger = Schema.Struct({
  CustomData: Schema.optionalKey(Schema.String),
  Events: Schema.Array(Schema.String),
  Branches: Schema.optionalKey(Schema.Array(Schema.String)),
  DestinationArn: Schema.String,
  Name: Schema.String,
}).annotate({ identifier: "RepositoryTrigger" });

const S3 = Schema.Struct({
  ObjectVersion: Schema.optionalKey(Schema.String),
  Bucket: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "S3" });

const Code = Schema.Struct({
  S3: S3,
  BranchName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Code" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  KmsKeyId: Schema.optionalKey(Schema.String),
  RepositoryName: Schema.String,
  Triggers: Schema.optionalKey(Schema.Array(RepositoryTrigger)),
  Code: Schema.optionalKey(Code),
  RepositoryDescription: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSRepositoryProps = typeof AWSRepositoryPropsSchema.Type;

export const AWSRepositoryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codecommit",
  resource: "repository",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSRepositoryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRepositoryResourceSchema,
);

export type AWSRepositoryOutputs = typeof AWSRepositoryOutputsSchema.Type;

export const AWSRepositoryOutputsSchema = Schema.Struct({
  CloneUrlHttp: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
  CloneUrlSsh: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});

export type AWSRepositoryRequest = typeof AWSRepositoryRequestSchema.Type;

export const AWSRepositoryRequestSchema = ResourceInputProperties;

/**
 * The AWSRepositoryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRepositoryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codecommit"),
  resource: Schema.tag("repository"),
});

/**
 * The AWSRepositoryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRepositoryResource<
  Props = AWSRepositoryProps,
> extends ResourceDeclaration<
  typeof AWSRepositoryResourceTypeSchema.Type,
  Props
> {
  /**
   * The CloneUrlHttp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloneUrlHttp() {
    return this.readOutput(
      "CloneUrlHttp",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.CloneUrlHttp),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.Id),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.Name),
    );
  }
  /**
   * The CloneUrlSsh getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloneUrlSsh() {
    return this.readOutput(
      "CloneUrlSsh",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.CloneUrlSsh),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRepositoryOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRepositoryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRepositoryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRepositoryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRepositoryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRepositoryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRepositoryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRepositoryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRepositoryResource(fields);
}

/**
 * The AWSRepository function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRepository = Effect.fn("AWSRepository")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRepositoryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRepositoryPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRepositoryResourceTypeSchema,
    {
      propsSchema: AWSRepositoryPropsSchema,
      requestSchema: AWSRepositoryRequestSchema,
      outputsSchema: AWSRepositoryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRepositoryResource = createAWSRepositoryDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
