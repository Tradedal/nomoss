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

const FieldItem = Schema.Struct({
  Id: Schema.String.annotate({
    description: "The unique identifier of a field.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
}).annotate({
  description: "Field specific properties.",
  identifier: "FieldItem",
});

const FieldGroup = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A descriptive name for the field group. Helps organize related fields together in the layout interface.",
    }).check(Schema.isMaxCodePoints(100)),
  ),
  Fields: Schema.Array(FieldItem)
    .annotate({
      description:
        "An ordered list of fields to display in this group. The order determines the sequence in which fields appear in the agent interface. Each field is referenced by its unique field ID.",
    })
    .check(Schema.isMaxLength(220)),
}).annotate({
  description: "Consists of a group of fields and associated properties.",
  identifier: "FieldGroup",
});

const Section = Schema.Union(
  [Schema.Struct({ FieldGroup: FieldGroup }).annotate({ title: "FieldGroup" })],
  { mode: "oneOf" },
).annotate({
  description: "A section can be a grouped list of fields.",
  identifier: "Section",
});

const LayoutSections = Schema.Struct({
  Sections: Schema.optionalKey(
    Schema.Array(Section)
      .annotate({
        description:
          "Defines the sections within a panel or tab. Contains field groups that organize related fields together.",
      })
      .check(Schema.isMaxLength(1)),
  ),
}).annotate({
  description: "Sections within a panel or tab of the page layout.",
  identifier: "LayoutSections",
});

const BasicLayout = Schema.Struct({
  TopPanel: Schema.optionalKey(LayoutSections),
  MoreInfo: Schema.optionalKey(LayoutSections),
}).annotate({
  description:
    "Defines the field layout for the agent's case interface. Configures which fields appear in the top panel (immediately visible) and More Info tab (expandable section) of the case view, allowing customization of the agent experience.",
  identifier: "BasicLayout",
});

const LayoutContent = Schema.Union(
  [Schema.Struct({ Basic: BasicLayout }).annotate({ title: "Basic" })],
  { mode: "oneOf" },
).annotate({
  description:
    "Defines the layout structure and field organization for the case interface. Specifies which fields appear in the top panel and More Info tab, and their display order.",
  identifier: "LayoutContent",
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

const Tags = Schema.Array(Tag).annotate({
  description: "The tags that you attach to this layout.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  Content: LayoutContent,
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the Cases domain.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Name: Schema.String.annotate({
    description:
      "A descriptive name for the layout. Must be unique within the Cases domain and should clearly indicate the layout's purpose and field organization.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(Tags),
});

export type AWSLayoutProps = typeof AWSLayoutPropsSchema.Type;

export const AWSLayoutResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cases",
  resource: "layout",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainId"]],
  },
  primaryIdentifier: ["/properties/LayoutArn"],
});

export const AWSLayoutPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLayoutResourceSchema,
);

export type AWSLayoutOutputs = typeof AWSLayoutOutputsSchema.Type;

export const AWSLayoutOutputsSchema = Schema.Struct({
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the layout was created.",
      format: "date-time",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the layout was created or last modified.",
      format: "date-time",
    }),
  ),
  LayoutArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the layout.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  LayoutId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the layout.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
});

export type AWSLayoutRequest = typeof AWSLayoutRequestSchema.Type;

export const AWSLayoutRequestSchema = ResourceInputProperties;

/**
 * The AWSLayoutResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLayoutResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cases"),
  resource: Schema.tag("layout"),
});

/**
 * The AWSLayoutResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLayoutResource<
  Props = AWSLayoutProps,
> extends ResourceDeclaration<typeof AWSLayoutResourceTypeSchema.Type, Props> {
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSLayoutOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSLayoutOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The LayoutArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LayoutArn() {
    return this.readOutput(
      "LayoutArn",
      Schema.requiredKey(AWSLayoutOutputsSchema.fields.LayoutArn),
    );
  }
  /**
   * The LayoutId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LayoutId() {
    return this.readOutput(
      "LayoutId",
      Schema.requiredKey(AWSLayoutOutputsSchema.fields.LayoutId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLayoutOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLayoutOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLayoutDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLayoutDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLayoutResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLayoutResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLayoutResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLayoutResource(fields);
}

/**
 * The AWSLayout function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLayout = Effect.fn("AWSLayout")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLayoutProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLayoutPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLayoutResourceTypeSchema,
    {
      propsSchema: AWSLayoutPropsSchema,
      requestSchema: AWSLayoutRequestSchema,
      outputsSchema: AWSLayoutOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLayoutResource = createAWSLayoutDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
