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
  new globalThis.RegExp("^([^\\s]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([a-zA-Z0-9_.:/=+\\-@\\s]+)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([a-zA-Z0-9_.:/=+\\-@\\s]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^([a-z0-9A-Z]*)$", "u"),
);

const ResourceType = Schema.String.annotate({
  description: "An AWS resource type",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^([^\\s]*)$",
    identifier: "ResourceType",
  }),
);

const Resource = Schema.String.annotate({
  description: "A resource ARN or URI.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^([^\\s]*)$",
    identifier: "Resource",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({ description: "A tag.", identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  ResourceTypeList: Schema.Array(ResourceType).check(Schema.isUnique()),
  Resources: Schema.optionalKey(
    Schema.Array(Resource).check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const Base62Id = Schema.String.annotate({ description: "A Base62 ID" }).check(
  Schema.isMinCodePoints(22),
  Schema.isMaxCodePoints(22),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^([a-z0-9A-Z]*)$",
    identifier: "Base62Id",
  }),
);

export type AWSResourceSetProps = typeof AWSResourceSetPropsSchema.Type;

export const AWSResourceSetResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "fms",
    resource: "resourceset",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  },
);

export const AWSResourceSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceSetResourceSchema,
);

export type AWSResourceSetOutputs = typeof AWSResourceSetOutputsSchema.Type;

export const AWSResourceSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Base62Id),
});

export type AWSResourceSetRequest = typeof AWSResourceSetRequestSchema.Type;

export const AWSResourceSetRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fms"),
  resource: Schema.tag("resourceset"),
});

/**
 * The AWSResourceSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceSetResource<
  Props = AWSResourceSetProps,
> extends ResourceDeclaration<
  typeof AWSResourceSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSResourceSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResourceSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResourceSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResourceSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceSetResource(fields);
}

/**
 * The AWSResourceSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceSet = Effect.fn("AWSResourceSet")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResourceSetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSResourceSetPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResourceSetResourceTypeSchema,
    {
      propsSchema: AWSResourceSetPropsSchema,
      requestSchema: AWSResourceSetRequestSchema,
      outputsSchema: AWSResourceSetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResourceSetResource = createAWSResourceSetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
