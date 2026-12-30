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

const LayoutConfiguration = Schema.Struct({
  DefaultLayout: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of a layout.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
}).annotate({
  description:
    "Specifies the default layout to use when displaying cases created from this template. The layout determines which fields are visible and their arrangement in the agent interface.",
  identifier: "LayoutConfiguration",
});

const RequiredField = Schema.Struct({
  FieldId: Schema.String.annotate({
    description: "The unique identifier of a field.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
}).annotate({
  description: "Wrapper object containing a field identifier",
  identifier: "RequiredField",
});

const TemplateRule = Schema.Struct({
  CaseRuleId: Schema.String.annotate({
    description: "The unique identifier of a case rule.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  FieldId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the field that this rule applies to.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
}).annotate({
  description:
    "Links a case rule to a specific field within this template. When specified, the rule's conditions will be evaluated for the associated field, controlling behavior like required status, visibility, or available options.",
  identifier: "TemplateRule",
});

const TemplateStatus = Schema.Literals(["Active", "Inactive"]).annotate({
  description:
    "The current status of the template. Active templates can be used to create new cases, while Inactive templates are disabled but preserved for existing cases.",
  identifier: "TemplateStatus",
});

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

const ResourceInputProperties = Schema.Struct({
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the Cases domain.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Name: Schema.String.annotate({
    description: "A name for the template. It must be unique per domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description explaining the purpose and use case for this template. Should indicate what types of cases this template is designed for and any specific workflow it supports.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  LayoutConfiguration: Schema.optionalKey(LayoutConfiguration),
  RequiredFields: Schema.optionalKey(
    Schema.Array(RequiredField)
      .annotate({
        description:
          "A list of fields that must contain a value for a case to be successfully created with this template.",
      })
      .check(Schema.isMaxLength(100)),
  ),
  Rules: Schema.optionalKey(
    Schema.Array(TemplateRule)
      .annotate({
        description:
          "A list of case rules (also known as case field conditions) on a template.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  Status: Schema.optionalKey(TemplateStatus),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags that you attach to this template.",
    }),
  ),
});

export type AWSTemplateProps = typeof AWSTemplatePropsSchema.Type;

export const AWSTemplateResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cases",
  resource: "template",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainId"]],
  },
  primaryIdentifier: ["/properties/TemplateArn"],
});

export const AWSTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTemplateResourceSchema,
);

export type AWSTemplateOutputs = typeof AWSTemplateOutputsSchema.Type;

export const AWSTemplateOutputsSchema = Schema.Struct({
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the template was created.",
      format: "date-time",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which the template was created or last modified.",
      format: "date-time",
    }),
  ),
  TemplateArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the template.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  TemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of a template.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
});

export type AWSTemplateRequest = typeof AWSTemplateRequestSchema.Type;

export const AWSTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cases"),
  resource: Schema.tag("template"),
});

/**
 * The AWSTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTemplateResource<
  Props = AWSTemplateProps,
> extends ResourceDeclaration<
  typeof AWSTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSTemplateOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSTemplateOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The TemplateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateArn() {
    return this.readOutput(
      "TemplateArn",
      Schema.requiredKey(AWSTemplateOutputsSchema.fields.TemplateArn),
    );
  }
  /**
   * The TemplateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateId() {
    return this.readOutput(
      "TemplateId",
      Schema.requiredKey(AWSTemplateOutputsSchema.fields.TemplateId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTemplateResource(fields);
}

/**
 * The AWSTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTemplate = Effect.fn("AWSTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTemplatePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTemplateResourceTypeSchema,
    {
      propsSchema: AWSTemplatePropsSchema,
      requestSchema: AWSTemplateRequestSchema,
      outputsSchema: AWSTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTemplateResource = createAWSTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
