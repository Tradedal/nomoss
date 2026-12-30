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

const ResourceInputProperties = Schema.Struct({
  Status: Schema.optionalKey(Schema.String),
  MemberId: Schema.optionalKey(Schema.String),
  Email: Schema.String,
  Message: Schema.optionalKey(Schema.String),
  DisableEmailNotification: Schema.optionalKey(Schema.Boolean),
  DetectorId: Schema.optionalKey(Schema.String),
});

export type AWSMemberProps = typeof AWSMemberPropsSchema.Type;

export const AWSMemberResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "guardduty",
  resource: "member",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DetectorId"], ["MemberId"]],
  },
  primaryIdentifier: ["/properties/DetectorId", "/properties/MemberId"],
});

export const AWSMemberPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMemberResourceSchema,
);

export type AWSMemberOutputs = typeof AWSMemberOutputsSchema.Type;

export const AWSMemberOutputsSchema = Schema.Struct({
  DetectorId: Schema.optionalKey(Schema.String),
  MemberId: Schema.optionalKey(Schema.String),
});

export type AWSMemberRequest = typeof AWSMemberRequestSchema.Type;

export const AWSMemberRequestSchema = ResourceInputProperties;

/**
 * The AWSMemberResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMemberResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("member"),
});

/**
 * The AWSMemberResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMemberResource<
  Props = AWSMemberProps,
> extends ResourceDeclaration<typeof AWSMemberResourceTypeSchema.Type, Props> {
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      Schema.requiredKey(AWSMemberOutputsSchema.fields.DetectorId),
    );
  }
  /**
   * The MemberId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MemberId() {
    return this.readOutput(
      "MemberId",
      Schema.requiredKey(AWSMemberOutputsSchema.fields.MemberId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMemberOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSMemberOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMemberDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMemberDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSMemberResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMemberResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMemberResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMemberResource(fields);
}

/**
 * The AWSMember function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMember = Effect.fn("AWSMember")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMemberProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSMemberPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMemberResourceTypeSchema,
    {
      propsSchema: AWSMemberPropsSchema,
      requestSchema: AWSMemberRequestSchema,
      outputsSchema: AWSMemberOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMemberResource = createAWSMemberDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
