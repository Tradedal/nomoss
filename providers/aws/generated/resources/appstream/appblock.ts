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

const S3Location = Schema.Struct({
  S3Bucket: Schema.String,
  S3Key: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Location" });

const ScriptDetails = Schema.Struct({
  ScriptS3Location: S3Location,
  ExecutablePath: Schema.String,
  ExecutableParameters: Schema.optionalKey(Schema.String),
  TimeoutInSeconds: Schema.Int,
}).annotate({ identifier: "ScriptDetails" });

const Tag = Schema.Union(
  [
    Schema.Struct({ Key: Schema.String, Value: Schema.String }),
    Schema.Struct({ TagKey: Schema.String, TagValue: Schema.String }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Tag" });

const PackagingType = Schema.String.annotate({ identifier: "PackagingType" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  DisplayName: Schema.optionalKey(Schema.String),
  SourceS3Location: S3Location,
  SetupScriptDetails: Schema.optionalKey(ScriptDetails),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  PackagingType: Schema.optionalKey(PackagingType),
  PostSetupScriptDetails: Schema.optionalKey(ScriptDetails),
});

const Arn = Schema.String.annotate({ identifier: "Arn" });

export type AWSAppBlockProps = typeof AWSAppBlockPropsSchema.Type;

export const AWSAppBlockResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appstream",
  resource: "appblock",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["DisplayName"],
      ["Description"],
      ["SourceS3Location"],
      ["SetupScriptDetails"],
      ["PackagingType"],
      ["PostSetupScriptDetails"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSAppBlockPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppBlockResourceSchema,
);

export type AWSAppBlockOutputs = typeof AWSAppBlockOutputsSchema.Type;

export const AWSAppBlockOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  CreatedTime: Schema.optionalKey(Schema.String),
});

export type AWSAppBlockRequest = typeof AWSAppBlockRequestSchema.Type;

export const AWSAppBlockRequestSchema = ResourceInputProperties;

/**
 * The AWSAppBlockResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppBlockResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("appblock"),
});

/**
 * The AWSAppBlockResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppBlockResource<
  Props = AWSAppBlockProps,
> extends ResourceDeclaration<
  typeof AWSAppBlockResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAppBlockOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSAppBlockOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppBlockOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppBlockOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppBlockDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppBlockDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppBlockResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppBlockResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppBlockResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppBlockResource(fields);
}

/**
 * The AWSAppBlock function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppBlock = Effect.fn("AWSAppBlock")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppBlockProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppBlockPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAppBlockResourceTypeSchema,
    {
      propsSchema: AWSAppBlockPropsSchema,
      requestSchema: AWSAppBlockRequestSchema,
      outputsSchema: AWSAppBlockOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAppBlockResource = createAWSAppBlockDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
