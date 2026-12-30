// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\-_]+$", "u"),
);

const ResourceAssociation = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description: "The ARN of the resource to associate with the tenant",
  }).check(Schema.isMinLength(1)),
}).annotate({
  description: "The resource to associate with the tenant",
  identifier: "ResourceAssociation",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key of the key-value tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value of the key-value tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "An object that defines the tags (keys and values) that you want to associate with the tenant.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  TenantName: Schema.String.annotate({
    description: "The name of the tenant.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  ResourceAssociations: Schema.optionalKey(
    Schema.Array(ResourceAssociation)
      .annotate({
        description: "The list of resources to associate with the tenant.",
      })
      .check(Schema.isMinLength(0)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags (keys and values) associated with the tenant.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSTenantProps = typeof AWSTenantPropsSchema.Type;

export const AWSTenantResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ses",
  resource: "tenant",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TenantName"]],
  },
  primaryIdentifier: ["/properties/TenantName"],
});

export const AWSTenantPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTenantResourceSchema,
);

export type AWSTenantOutputs = typeof AWSTenantOutputsSchema.Type;

export const AWSTenantOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the tenant.",
    }).check(Schema.isMinLength(1)),
  ),
  TenantName: Schema.String.annotate({
    description: "The name of the tenant.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSTenantRequest = typeof AWSTenantRequestSchema.Type;

export const AWSTenantRequestSchema = ResourceInputProperties;

/**
 * The AWSTenantResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTenantResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("tenant"),
});

/**
 * The AWSTenantResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTenantResource<
  Props = AWSTenantProps,
> extends ResourceDeclaration<typeof AWSTenantResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTenantOutputsSchema.fields.Arn),
    );
  }
  /**
   * The TenantName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TenantName() {
    return this.readOutput(
      "TenantName",
      AWSTenantOutputsSchema.fields.TenantName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTenantOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTenantOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTenantDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTenantDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTenantResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTenantResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTenantResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTenantResource(fields);
}

/**
 * The AWSTenant function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTenant = Effect.fn("AWSTenant")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTenantProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTenantPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTenantResourceTypeSchema,
    {
      propsSchema: AWSTenantPropsSchema,
      requestSchema: AWSTenantRequestSchema,
      outputsSchema: AWSTenantOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTenantResource = createAWSTenantDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
