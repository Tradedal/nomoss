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
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const DomainName = Schema.String.annotate({
  description: "The unique name of the domain.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "DomainName",
  }),
);

const ObjectTypeName = Schema.String.annotate({
  description: "The name of the domain object type.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_][a-zA-Z_0-9-]*$",
    identifier: "ObjectTypeName",
  }),
);

const Description = Schema.String.annotate({
  description: "Description of the domain object type.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(10000).annotate({
    expected: "a string with at most 10000 code points",
    identifier: "Description",
  }),
);

const EncryptionKey = Schema.String.annotate({
  description: "The default encryption key",
}).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "EncryptionKey",
  }),
);

const DomainObjectTypeField = Schema.Struct({
  Source: Schema.String.annotate({
    description: "The source field name.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  Target: Schema.String.annotate({
    description: "The target field name.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ContentType: Schema.optionalKey(
    Schema.Literals(["STRING", "NUMBER"]).annotate({
      description: "The content type of the field.",
    }),
  ),
  FeatureType: Schema.optionalKey(
    Schema.Literals(["TEXTUAL", "CATEGORICAL"]).annotate({
      description: "The feature type of the field.",
    }),
  ),
}).annotate({
  description: "Represents a field in a DomainObjectType.",
  identifier: "DomainObjectTypeField",
});

const DomainObjectTypeFields = Schema.Record(
  Schema.String.check(resourcePattern_3),
  DomainObjectTypeField,
).annotate({
  description: "A map of the name and ObjectType field.",
  identifier: "DomainObjectTypeFields",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const Tags = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  DomainName: DomainName,
  ObjectTypeName: ObjectTypeName,
  Description: Schema.optionalKey(Description),
  EncryptionKey: Schema.optionalKey(EncryptionKey),
  Fields: DomainObjectTypeFields,
  Tags: Schema.optionalKey(Tags),
});

export type AWSDomainObjectTypeProps =
  typeof AWSDomainObjectTypePropsSchema.Type;

export const AWSDomainObjectTypeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "customerprofiles",
    resource: "domainobjecttype",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["ObjectTypeName"], ["Fields"]],
    },
    primaryIdentifier: ["/properties/DomainName", "/properties/ObjectTypeName"],
  });

export const AWSDomainObjectTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainObjectTypeResourceSchema,
);

export type AWSDomainObjectTypeOutputs =
  typeof AWSDomainObjectTypeOutputsSchema.Type;

export const AWSDomainObjectTypeOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the domain object type was created.",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when the domain object type was most recently edited.",
    }),
  ),
  DomainName: DomainName,
  ObjectTypeName: ObjectTypeName,
});

export type AWSDomainObjectTypeRequest =
  typeof AWSDomainObjectTypeRequestSchema.Type;

export const AWSDomainObjectTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainObjectTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainObjectTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("domainobjecttype"),
});

/**
 * The AWSDomainObjectTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainObjectTypeResource<
  Props = AWSDomainObjectTypeProps,
> extends ResourceDeclaration<
  typeof AWSDomainObjectTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDomainObjectTypeOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSDomainObjectTypeOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSDomainObjectTypeOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The ObjectTypeName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ObjectTypeName() {
    return this.readOutput(
      "ObjectTypeName",
      AWSDomainObjectTypeOutputsSchema.fields.ObjectTypeName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainObjectTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDomainObjectTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainObjectTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainObjectTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDomainObjectTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainObjectTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainObjectTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainObjectTypeResource(fields);
}

/**
 * The AWSDomainObjectType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomainObjectType = Effect.fn("AWSDomainObjectType")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDomainObjectTypeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSDomainObjectTypePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDomainObjectTypeResourceTypeSchema,
      {
        propsSchema: AWSDomainObjectTypePropsSchema,
        requestSchema: AWSDomainObjectTypeRequestSchema,
        outputsSchema: AWSDomainObjectTypeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDomainObjectTypeResource =
      createAWSDomainObjectTypeDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
