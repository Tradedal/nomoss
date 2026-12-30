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
  new globalThis.RegExp("^[a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_0-9- \\t]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(schemamapping\\/.*)$",
    "u",
  ),
);

const EntityName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9-]*$",
    identifier: "EntityName",
  }),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "Description",
  }),
);

const AttributeName = Schema.String.check(
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_0-9- \\t]*$",
    identifier: "AttributeName",
  }),
);

const SchemaAttributeType = Schema.Literals([
  "NAME",
  "NAME_FIRST",
  "NAME_MIDDLE",
  "NAME_LAST",
  "ADDRESS",
  "ADDRESS_STREET1",
  "ADDRESS_STREET2",
  "ADDRESS_STREET3",
  "ADDRESS_CITY",
  "ADDRESS_STATE",
  "ADDRESS_COUNTRY",
  "ADDRESS_POSTALCODE",
  "PHONE",
  "PHONE_NUMBER",
  "PHONE_COUNTRYCODE",
  "EMAIL_ADDRESS",
  "UNIQUE_ID",
  "DATE",
  "STRING",
  "PROVIDER_ID",
]).annotate({ identifier: "SchemaAttributeType" });

const Hashed = Schema.Boolean.annotate({ identifier: "Hashed" });

const SchemaInputAttribute = Schema.Struct({
  FieldName: AttributeName,
  Type: SchemaAttributeType,
  SubType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subtype of the Attribute. Would be required only when type is PROVIDER_ID",
    }),
  ),
  GroupName: Schema.optionalKey(AttributeName),
  MatchKey: Schema.optionalKey(AttributeName),
  Hashed: Schema.optionalKey(Hashed),
}).annotate({ identifier: "SchemaInputAttribute" });

const MappedInputFields = Schema.Array(SchemaInputAttribute).check(
  Schema.isMinLength(2),
  Schema.isMaxLength(35).annotate({
    expected: "a value with a length of at most 35",
    identifier: "MappedInputFields",
  }),
);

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
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  SchemaName: EntityName,
  Description: Schema.optionalKey(Description),
  MappedInputFields: MappedInputFields,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(200),
      Schema.isUnique(),
    ),
  ),
});

const SchemaMappingArn = Schema.String.annotate({
  description: "The SchemaMapping arn associated with the Schema",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):entityresolution:.*:[0-9]+:(schemamapping\\/.*)$",
    identifier: "SchemaMappingArn",
  }),
);

const CreatedAt = Schema.String.annotate({
  description: "The time of this SchemaMapping got created",
  identifier: "CreatedAt",
});

const UpdatedAt = Schema.String.annotate({
  description: "The time of this SchemaMapping got last updated at",
  identifier: "UpdatedAt",
});

const HasWorkflows = Schema.Boolean.annotate({
  description:
    "The boolean value that indicates whether or not a SchemaMapping has MatchingWorkflows that are associated with",
  identifier: "HasWorkflows",
});

export type AWSSchemaMappingProps = typeof AWSSchemaMappingPropsSchema.Type;

export const AWSSchemaMappingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "entityresolution",
    resource: "schemamapping",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SchemaName"]],
    },
    primaryIdentifier: ["/properties/SchemaName"],
  });

export const AWSSchemaMappingPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSchemaMappingResourceSchema,
);

export type AWSSchemaMappingOutputs = typeof AWSSchemaMappingOutputsSchema.Type;

export const AWSSchemaMappingOutputsSchema = Schema.Struct({
  SchemaArn: Schema.optionalKey(SchemaMappingArn),
  CreatedAt: Schema.optionalKey(CreatedAt),
  UpdatedAt: Schema.optionalKey(UpdatedAt),
  HasWorkflows: Schema.optionalKey(HasWorkflows),
  SchemaName: EntityName,
});

export type AWSSchemaMappingRequest = typeof AWSSchemaMappingRequestSchema.Type;

export const AWSSchemaMappingRequestSchema = ResourceInputProperties;

/**
 * The AWSSchemaMappingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSchemaMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("entityresolution"),
  resource: Schema.tag("schemamapping"),
});

/**
 * The AWSSchemaMappingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSchemaMappingResource<
  Props = AWSSchemaMappingProps,
> extends ResourceDeclaration<
  typeof AWSSchemaMappingResourceTypeSchema.Type,
  Props
> {
  /**
   * The SchemaArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SchemaArn() {
    return this.readOutput(
      "SchemaArn",
      Schema.requiredKey(AWSSchemaMappingOutputsSchema.fields.SchemaArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSchemaMappingOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSSchemaMappingOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The HasWorkflows getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HasWorkflows() {
    return this.readOutput(
      "HasWorkflows",
      Schema.requiredKey(AWSSchemaMappingOutputsSchema.fields.HasWorkflows),
    );
  }
  /**
   * The SchemaName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SchemaName() {
    return this.readOutput(
      "SchemaName",
      AWSSchemaMappingOutputsSchema.fields.SchemaName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSchemaMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSchemaMappingOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSchemaMappingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSchemaMappingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSchemaMappingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSchemaMappingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSchemaMappingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSchemaMappingResource(fields);
}

/**
 * The AWSSchemaMapping function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSchemaMapping = Effect.fn("AWSSchemaMapping")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSchemaMappingProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSchemaMappingPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSchemaMappingResourceTypeSchema,
      {
        propsSchema: AWSSchemaMappingPropsSchema,
        requestSchema: AWSSchemaMappingRequestSchema,
        outputsSchema: AWSSchemaMappingOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSchemaMappingResource =
      createAWSSchemaMappingDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
