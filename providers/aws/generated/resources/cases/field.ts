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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.*[\\S]$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const Tags = Schema.Array(Tag).annotate({
  description: "The tags that you attach to this field.",
  identifier: "Tags",
});

const FieldType = Schema.Literals([
  "Text",
  "Number",
  "Boolean",
  "DateTime",
  "SingleSelect",
  "Url",
  "User",
]).annotate({
  description:
    "The data type of the field, which determines validation rules, input constraints, and display format. Each type has specific constraints: Text (string input), Number (numeric values), Boolean (true/false), DateTime (date/time picker), SingleSelect (dropdown options), Url (URL validation), User (Amazon Connect user selection).",
  identifier: "FieldType",
});

const TextAttributes = Schema.Struct({
  IsMultiline: Schema.Boolean.annotate({
    description: "Attribute that defines rendering component and validation",
  }),
}).annotate({
  description: "Field attributes for Text field type",
  identifier: "TextAttributes",
});

const FieldAttributes = Schema.Struct({
  Text: Schema.optionalKey(TextAttributes),
}).annotate({
  description: "Union of field attributes",
  identifier: "FieldAttributes",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description explaining the purpose and usage of this field in cases. Helps agents and administrators understand what information should be captured in this field.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the Cases domain.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Name: Schema.String.annotate({
    description:
      "The display name of the field as it appears to agents in the case interface. Should be descriptive and user-friendly (e.g., 'Customer Priority Level', 'Issue Category').",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(Tags),
  Type: FieldType,
  Attributes: Schema.optionalKey(FieldAttributes),
});

export type AWSFieldProps = typeof AWSFieldPropsSchema.Type;

export const AWSFieldResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cases",
  resource: "field",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainId"], ["Type"]],
  },
  primaryIdentifier: ["/properties/FieldArn"],
});

export const AWSFieldPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFieldResourceSchema,
);

export type AWSFieldOutputs = typeof AWSFieldOutputsSchema.Type;

export const AWSFieldOutputsSchema = Schema.Struct({
  FieldArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the field.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  FieldId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of a field.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Namespace: Schema.optionalKey(
    Schema.Literals(["System", "Custom"]).annotate({
      description:
        "Indicates whether this is a System field (predefined by AWS) or a Custom field (created by your organization). System fields cannot be modified or deleted.",
    }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the field was created.",
      format: "date-time",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the field was created or last modified.",
      format: "date-time",
    }),
  ),
});

export type AWSFieldRequest = typeof AWSFieldRequestSchema.Type;

export const AWSFieldRequestSchema = ResourceInputProperties;

/**
 * The AWSFieldResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFieldResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cases"),
  resource: Schema.tag("field"),
});

/**
 * The AWSFieldResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFieldResource<
  Props = AWSFieldProps,
> extends ResourceDeclaration<typeof AWSFieldResourceTypeSchema.Type, Props> {
  /**
   * The FieldArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FieldArn() {
    return this.readOutput(
      "FieldArn",
      Schema.requiredKey(AWSFieldOutputsSchema.fields.FieldArn),
    );
  }
  /**
   * The FieldId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FieldId() {
    return this.readOutput(
      "FieldId",
      Schema.requiredKey(AWSFieldOutputsSchema.fields.FieldId),
    );
  }
  /**
   * The Namespace getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Namespace() {
    return this.readOutput(
      "Namespace",
      Schema.requiredKey(AWSFieldOutputsSchema.fields.Namespace),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSFieldOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSFieldOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFieldOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSFieldOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFieldDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFieldDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSFieldResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFieldResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFieldResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFieldResource(fields);
}

/**
 * The AWSField function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSField = Effect.fn("AWSField")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFieldProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFieldPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSFieldResourceTypeSchema, {
    propsSchema: AWSFieldPropsSchema,
    requestSchema: AWSFieldRequestSchema,
    outputsSchema: AWSFieldOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSFieldResource = createAWSFieldDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
