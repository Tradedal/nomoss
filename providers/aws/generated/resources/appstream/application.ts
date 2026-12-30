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
  S3Key: Schema.String,
}).annotate({ identifier: "S3Location" });

const Arn = Schema.String.annotate({ identifier: "Arn" });

const PlatformType = Schema.String.annotate({ identifier: "PlatformType" });

const Tag = Schema.Union(
  [
    Schema.Struct({ Key: Schema.String, Value: Schema.String }),
    Schema.Struct({ TagKey: Schema.String, TagValue: Schema.String }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Tag" });

const ApplicationAttribute = Schema.String.annotate({
  identifier: "ApplicationAttribute",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String,
  DisplayName: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  LaunchPath: Schema.String,
  LaunchParameters: Schema.optionalKey(Schema.String),
  WorkingDirectory: Schema.optionalKey(Schema.String),
  InstanceFamilies: Schema.Array(Schema.String).check(Schema.isUnique()),
  IconS3Location: S3Location,
  AppBlockArn: Arn,
  Platforms: Schema.Array(PlatformType).check(Schema.isUnique()),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
  AttributesToDelete: Schema.optionalKey(
    Schema.Array(ApplicationAttribute).check(Schema.isUnique()),
  ),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "appstream",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["InstanceFamilies"], ["Platforms"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  CreatedTime: Schema.optionalKey(Schema.String),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
