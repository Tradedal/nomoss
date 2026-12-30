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

const CatalogResource = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "CatalogResource",
});

const CatalogIdString = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12).annotate({
    expected: "a string with at most 12 code points",
    identifier: "CatalogIdString",
  }),
);

const NameString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "NameString",
  }),
);

const DatabaseResource = Schema.Struct({
  CatalogId: CatalogIdString,
  Name: NameString,
}).annotate({ identifier: "DatabaseResource" });

const TableWildcard = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "TableWildcard",
});

const TableResource = Schema.Struct({
  CatalogId: CatalogIdString,
  DatabaseName: NameString,
  Name: Schema.optionalKey(NameString),
  TableWildcard: Schema.optionalKey(TableWildcard),
}).annotate({ identifier: "TableResource" });

const ColumnNames = Schema.Array(NameString).annotate({
  identifier: "ColumnNames",
});

const TableWithColumnsResource = Schema.Struct({
  CatalogId: CatalogIdString,
  DatabaseName: NameString,
  Name: NameString,
  ColumnNames: ColumnNames,
}).annotate({ identifier: "TableWithColumnsResource" });

const Resource = Schema.Struct({
  Catalog: Schema.optionalKey(CatalogResource),
  Database: Schema.optionalKey(DatabaseResource),
  Table: Schema.optionalKey(TableResource),
  TableWithColumns: Schema.optionalKey(TableWithColumnsResource),
}).annotate({ identifier: "Resource" });

const LFTagKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "LFTagKey",
  }),
);

const LFTagValue = Schema.String.check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "LFTagValue",
  }),
);

const TagValueList = Schema.Array(LFTagValue).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(50).annotate({
    expected: "a value with a length of at most 50",
    identifier: "TagValueList",
  }),
);

const LFTagPair = Schema.Struct({
  CatalogId: CatalogIdString,
  TagKey: LFTagKey,
  TagValues: TagValueList,
}).annotate({ identifier: "LFTagPair" });

const LFTagsList = Schema.Array(LFTagPair).annotate({
  identifier: "LFTagsList",
});

const ResourceInputProperties = Schema.Struct({
  Resource: Resource,
  LFTags: LFTagsList,
});

export type AWSTagAssociationProps = typeof AWSTagAssociationPropsSchema.Type;

export const AWSTagAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lakeformation",
    resource: "tagassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["Resource"], ["LFTags"]],
    },
    primaryIdentifier: [
      "/properties/ResourceIdentifier",
      "/properties/TagsIdentifier",
    ],
  });

export const AWSTagAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTagAssociationResourceSchema,
);

export type AWSTagAssociationOutputs =
  typeof AWSTagAssociationOutputsSchema.Type;

export const AWSTagAssociationOutputsSchema = Schema.Struct({
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique string identifying the resource. Used as primary identifier, which ideally should be a string",
    }),
  ),
  TagsIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique string identifying the resource's tags. Used as primary identifier, which ideally should be a string",
    }),
  ),
});

export type AWSTagAssociationRequest =
  typeof AWSTagAssociationRequestSchema.Type;

export const AWSTagAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSTagAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTagAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lakeformation"),
  resource: Schema.tag("tagassociation"),
});

/**
 * The AWSTagAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTagAssociationResource<
  Props = AWSTagAssociationProps,
> extends ResourceDeclaration<
  typeof AWSTagAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceIdentifier() {
    return this.readOutput(
      "ResourceIdentifier",
      Schema.requiredKey(
        AWSTagAssociationOutputsSchema.fields.ResourceIdentifier,
      ),
    );
  }
  /**
   * The TagsIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TagsIdentifier() {
    return this.readOutput(
      "TagsIdentifier",
      Schema.requiredKey(AWSTagAssociationOutputsSchema.fields.TagsIdentifier),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTagAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTagAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTagAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTagAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTagAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTagAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTagAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTagAssociationResource(fields);
}

/**
 * The AWSTagAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTagAssociation = Effect.fn("AWSTagAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTagAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTagAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTagAssociationResourceTypeSchema,
      {
        propsSchema: AWSTagAssociationPropsSchema,
        requestSchema: AWSTagAssociationRequestSchema,
        outputsSchema: AWSTagAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTagAssociationResource =
      createAWSTagAssociationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
