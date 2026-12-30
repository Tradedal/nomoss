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
  new globalThis.RegExp(
    "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|[\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}\\t\\n\\r ]+)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "(^([0-9a-f]{10}-|)[A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12}$|^[a-zA-Z_0-9+=,.@-]+$|^arn:aws:iam::\\d{12}:.+$)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const OwnerGroupProperties = Schema.Struct({
  GroupIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the domain unit owners group.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description: "The properties of the domain unit owners group.",
  identifier: "OwnerGroupProperties",
});

const OwnerUserProperties = Schema.Struct({
  UserIdentifier: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the owner user." }).check(
      resourcePattern_2,
    ),
  ),
}).annotate({
  description: "The properties of the owner user.",
  identifier: "OwnerUserProperties",
});

const OwnerProperties = Schema.Union(
  [
    Schema.Struct({ Group: Schema.optionalKey(OwnerGroupProperties) }).annotate(
      { description: "The properties of a domain unit's owner." },
    ),
    Schema.Struct({ User: Schema.optionalKey(OwnerUserProperties) }).annotate({
      description: "The properties of a domain unit's owner.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OwnerProperties" });

const ResourceInputProperties = Schema.Struct({
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the domain in which you want to add the entity owner.",
  }).check(resourcePattern_3),
  EntityIdentifier: Schema.String.annotate({
    description: "The ID of the entity to which you want to add an owner.",
  }),
  EntityType: Schema.Literal("DOMAIN_UNIT").annotate({
    description: "The type of an entity.",
  }),
  Owner: OwnerProperties,
});

export type AWSOwnerProps = typeof AWSOwnerPropsSchema.Type;

export const AWSOwnerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datazone",
  resource: "owner",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["DomainIdentifier"],
      ["EntityIdentifier"],
      ["EntityType"],
      ["Owner"],
    ],
  },
  primaryIdentifier: [
    "/properties/DomainIdentifier",
    "/properties/EntityType",
    "/properties/EntityIdentifier",
    "/properties/OwnerType",
    "/properties/OwnerIdentifier",
  ],
});

export const AWSOwnerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOwnerResourceSchema,
);

export type AWSOwnerOutputs = typeof AWSOwnerOutputsSchema.Type;

export const AWSOwnerOutputsSchema = Schema.Struct({
  OwnerType: Schema.optionalKey(Schema.Literals(["USER", "GROUP"])),
  OwnerIdentifier: Schema.optionalKey(Schema.String),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the domain in which you want to add the entity owner.",
  }).check(resourcePattern_3),
  EntityType: Schema.Literal("DOMAIN_UNIT").annotate({
    description: "The type of an entity.",
  }),
  EntityIdentifier: Schema.String.annotate({
    description: "The ID of the entity to which you want to add an owner.",
  }),
});

export type AWSOwnerRequest = typeof AWSOwnerRequestSchema.Type;

export const AWSOwnerRequestSchema = ResourceInputProperties;

/**
 * The AWSOwnerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOwnerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("owner"),
});

/**
 * The AWSOwnerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOwnerResource<
  Props = AWSOwnerProps,
> extends ResourceDeclaration<typeof AWSOwnerResourceTypeSchema.Type, Props> {
  /**
   * The OwnerType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerType() {
    return this.readOutput(
      "OwnerType",
      Schema.requiredKey(AWSOwnerOutputsSchema.fields.OwnerType),
    );
  }
  /**
   * The OwnerIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerIdentifier() {
    return this.readOutput(
      "OwnerIdentifier",
      Schema.requiredKey(AWSOwnerOutputsSchema.fields.OwnerIdentifier),
    );
  }
  /**
   * The DomainIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainIdentifier() {
    return this.readOutput(
      "DomainIdentifier",
      AWSOwnerOutputsSchema.fields.DomainIdentifier,
    );
  }
  /**
   * The EntityType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntityType() {
    return this.readOutput(
      "EntityType",
      AWSOwnerOutputsSchema.fields.EntityType,
    );
  }
  /**
   * The EntityIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntityIdentifier() {
    return this.readOutput(
      "EntityIdentifier",
      AWSOwnerOutputsSchema.fields.EntityIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOwnerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSOwnerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOwnerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOwnerDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSOwnerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOwnerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOwnerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOwnerResource(fields);
}

/**
 * The AWSOwner function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOwner = Effect.fn("AWSOwner")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOwnerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOwnerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSOwnerResourceTypeSchema, {
    propsSchema: AWSOwnerPropsSchema,
    requestSchema: AWSOwnerRequestSchema,
    outputsSchema: AWSOwnerOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSOwnerResource = createAWSOwnerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
