// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface ResourceInputProperties {
  readonly SecretId: string;
  readonly TargetType: string;
  readonly TargetId: string;
}
const ResourceInputProperties = Schema.Struct({
  SecretId: Schema.String,
  TargetType: Schema.String,
  TargetId: Schema.String,
});
export type AWSSecretTargetAttachmentProps = ResourceInputProperties;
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
export interface AWSSecretTargetAttachmentOutputs {
  readonly Id?: string;
}
export const AWSSecretTargetAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export type AWSSecretTargetAttachmentRequest = ResourceInputProperties;
export const AWSSecretTargetAttachmentRequestSchema = ResourceInputProperties;
/**
 * The AWSSecretTargetAttachmentRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSecretTargetAttachmentRelationshipIssues = [];
export const AWSSecretTargetAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("secretsmanager"),
  resource: Schema.Literal("secrettargetattachment"),
});
/**
 * The AWSSecretTargetAttachmentResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSSecretTargetAttachment resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSecretTargetAttachment = Effect.fn("AWSSecretTargetAttachment")(
  function* (input: {
    logicalId: string;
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
