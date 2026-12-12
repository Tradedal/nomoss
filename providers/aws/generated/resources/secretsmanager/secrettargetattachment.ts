// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputProperties = Schema.Struct({
  SecretId: Schema.String,
  TargetType: Schema.String,
  TargetId: Schema.String,
});

export type AWSSecretTargetAttachmentProps =
  typeof AWSSecretTargetAttachmentPropsSchema.Type;

export const AWSSecretTargetAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "secretsmanager",
    resource: "secrettargetattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecretId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSecretTargetAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecretTargetAttachmentResourceSchema,
);

export type AWSSecretTargetAttachmentOutputs =
  typeof AWSSecretTargetAttachmentOutputsSchema.Type;

export const AWSSecretTargetAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSecretTargetAttachmentRequest =
  typeof AWSSecretTargetAttachmentRequestSchema.Type;

export const AWSSecretTargetAttachmentRequestSchema = ResourceInputProperties;

export const AWSSecretTargetAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("secretsmanager"),
  resource: Schema.Literal("secrettargetattachment"),
});

/**
 * The AWSSecretTargetAttachmentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSSecretTargetAttachmentResource<
  Props = AWSSecretTargetAttachmentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "secretsmanager";
  readonly resource: "secrettargetattachment";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "secretsmanager",
        resource: "secrettargetattachment",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSSecretTargetAttachmentOutputs>["Id"] {
    const value: Required<AWSSecretTargetAttachmentOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSSecretTargetAttachmentOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<
    Name extends keyof typeof AWSSecretTargetAttachmentOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSecretTargetAttachmentOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSSecretTargetAttachmentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSSecretTargetAttachmentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecretTargetAttachmentResource<Props> {
  const resource: AWSSecretTargetAttachmentResource<Props> =
    new AWSSecretTargetAttachmentResource<Props>(key, props, binding);
  return resource;
}

export const AWSSecretTargetAttachment = Effect.fn("AWSSecretTargetAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSSecretTargetAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSSecretTargetAttachmentPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSSecretTargetAttachmentResourceTypeSchema,
      {
        propsSchema: AWSSecretTargetAttachmentPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSSecretTargetAttachmentRequestSchema,
        outputsSchema: AWSSecretTargetAttachmentOutputsSchema,
        props,
      },
    );
    const resource: AWSSecretTargetAttachmentResource =
      createAWSSecretTargetAttachmentDeclaration(
        key,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
