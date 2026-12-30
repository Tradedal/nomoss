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

const Attribute = Schema.Struct({
  Name: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Attribute" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String,
  StackName: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  AppVisibility: Schema.String,
  Attributes: Schema.Array(Attribute).check(Schema.isUnique()),
});

export type AWSEntitlementProps = typeof AWSEntitlementPropsSchema.Type;

export const AWSEntitlementResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "appstream",
    resource: "entitlement",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["StackName"]],
    },
    primaryIdentifier: ["/properties/StackName", "/properties/Name"],
  },
);

export const AWSEntitlementPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEntitlementResourceSchema,
);

export type AWSEntitlementOutputs = typeof AWSEntitlementOutputsSchema.Type;

export const AWSEntitlementOutputsSchema = Schema.Struct({
  CreatedTime: Schema.optionalKey(Schema.String),
  LastModifiedTime: Schema.optionalKey(Schema.String),
  StackName: Schema.String,
  Name: Schema.String,
});

export type AWSEntitlementRequest = typeof AWSEntitlementRequestSchema.Type;

export const AWSEntitlementRequestSchema = ResourceInputProperties;

/**
 * The AWSEntitlementResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEntitlementResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("entitlement"),
});

/**
 * The AWSEntitlementResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEntitlementResource<
  Props = AWSEntitlementProps,
> extends ResourceDeclaration<
  typeof AWSEntitlementResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSEntitlementOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSEntitlementOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The StackName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackName() {
    return this.readOutput(
      "StackName",
      AWSEntitlementOutputsSchema.fields.StackName,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSEntitlementOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEntitlementOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEntitlementOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEntitlementDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEntitlementDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEntitlementResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEntitlementResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEntitlementResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEntitlementResource(fields);
}

/**
 * The AWSEntitlement function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEntitlement = Effect.fn("AWSEntitlement")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEntitlementProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEntitlementPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEntitlementResourceTypeSchema,
    {
      propsSchema: AWSEntitlementPropsSchema,
      requestSchema: AWSEntitlementRequestSchema,
      outputsSchema: AWSEntitlementOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEntitlementResource = createAWSEntitlementDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
