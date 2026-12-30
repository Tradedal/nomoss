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
    "^$|[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*(:[a-zA-Z0-9-]+)?$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/task-template\\/[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89aAbB][a-f0-9]{3}-[a-f0-9]{12}$",
    "u",
  ),
);

const FieldIdentifier = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the task template field",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
}).annotate({
  description: "the identifier (name) for the task template field",
  identifier: "FieldIdentifier",
});

const InvisibleFieldInfo = Schema.Struct({ Id: FieldIdentifier }).annotate({
  description: "Invisible field info",
  identifier: "InvisibleFieldInfo",
});

const InvisibleTaskTemplateFields = Schema.Array(InvisibleFieldInfo)
  .annotate({ description: "The list of the task template's invisible fields" })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "InvisibleTaskTemplateFields",
    }),
  );

const RequiredFieldInfo = Schema.Struct({ Id: FieldIdentifier }).annotate({
  description: "Required field info",
  identifier: "RequiredFieldInfo",
});

const RequiredTaskTemplateFields = Schema.Array(RequiredFieldInfo)
  .annotate({ description: "The list of the task template's required fields" })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "RequiredTaskTemplateFields",
    }),
  );

const ReadOnlyFieldInfo = Schema.Struct({ Id: FieldIdentifier }).annotate({
  description: "ReadOnly field info",
  identifier: "ReadOnlyFieldInfo",
});

const ReadOnlyTaskTemplateFields = Schema.Array(ReadOnlyFieldInfo)
  .annotate({ description: "The list of the task template's read only fields" })
  .check(
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "ReadOnlyTaskTemplateFields",
    }),
  );

const FieldValue = Schema.String.annotate({
  description: "the default value for the task template's field",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "FieldValue",
  }),
);

const DefaultFieldValue = Schema.Struct({
  Id: FieldIdentifier,
  DefaultValue: FieldValue,
}).annotate({
  description: "the default value for the task template's field",
  identifier: "DefaultFieldValue",
});

const FieldType = Schema.Literals([
  "NAME",
  "DESCRIPTION",
  "SCHEDULED_TIME",
  "QUICK_CONNECT",
  "URL",
  "NUMBER",
  "TEXT",
  "TEXT_AREA",
  "DATE_TIME",
  "BOOLEAN",
  "SINGLE_SELECT",
  "EMAIL",
  "EXPIRY_DURATION",
  "SELF_ASSIGN",
]).annotate({
  description: "The type of the task template's field",
  identifier: "FieldType",
});

const FieldOption = Schema.String.annotate({
  description: "Single select field identifier",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "FieldOption",
  }),
);

const Field = Schema.Struct({
  Id: FieldIdentifier,
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the task template's field",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  Type: FieldType,
  SingleSelectOptions: Schema.optionalKey(
    Schema.Array(FieldOption)
      .annotate({
        description: "list of field options to be used with single select",
      })
      .check(Schema.isMaxLength(50)),
  ),
}).annotate({
  description: "A task template field object.",
  identifier: "Field",
});

const Status = Schema.Literals(["ACTIVE", "INACTIVE"]).annotate({
  description: "The status of the task template",
  identifier: "Status",
});

const ClientToken = Schema.String.annotate({
  description: "the client token string in uuid format",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^$|[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$",
    identifier: "ClientToken",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. . You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier (arn) of the instance.",
  }).check(resourcePattern_3),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the task template.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the task template.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  ContactFlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the contact flow.",
    }).check(resourcePattern_4),
  ),
  SelfAssignContactFlowArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the contact flow.",
    }).check(resourcePattern_4),
  ),
  Constraints: Schema.optionalKey(
    Schema.Struct({
      InvisibleFields: Schema.optionalKey(InvisibleTaskTemplateFields),
      RequiredFields: Schema.optionalKey(RequiredTaskTemplateFields),
      ReadOnlyFields: Schema.optionalKey(ReadOnlyTaskTemplateFields),
    }).annotate({ description: "The constraints for the task template" }),
  ),
  Defaults: Schema.optionalKey(
    Schema.Array(DefaultFieldValue)
      .annotate({ description: "" })
      .check(Schema.isMaxLength(50)),
  ),
  Fields: Schema.optionalKey(
    Schema.Array(Field)
      .annotate({ description: "The list of task template's fields" })
      .check(Schema.isMaxLength(50)),
  ),
  Status: Schema.optionalKey(Status),
  ClientToken: Schema.optionalKey(ClientToken),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSTaskTemplateProps = typeof AWSTaskTemplatePropsSchema.Type;

export const AWSTaskTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "tasktemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSTaskTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTaskTemplateResourceSchema,
);

export type AWSTaskTemplateOutputs = typeof AWSTaskTemplateOutputsSchema.Type;

export const AWSTaskTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier (arn) of the task template.",
    }).check(resourcePattern_5),
  ),
});

export type AWSTaskTemplateRequest = typeof AWSTaskTemplateRequestSchema.Type;

export const AWSTaskTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSTaskTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTaskTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("tasktemplate"),
});

/**
 * The AWSTaskTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTaskTemplateResource<
  Props = AWSTaskTemplateProps,
> extends ResourceDeclaration<
  typeof AWSTaskTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTaskTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTaskTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTaskTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTaskTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTaskTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTaskTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTaskTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTaskTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTaskTemplateResource(fields);
}

/**
 * The AWSTaskTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTaskTemplate = Effect.fn("AWSTaskTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTaskTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTaskTemplatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTaskTemplateResourceTypeSchema,
    {
      propsSchema: AWSTaskTemplatePropsSchema,
      requestSchema: AWSTaskTemplateRequestSchema,
      outputsSchema: AWSTaskTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTaskTemplateResource = createAWSTaskTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
