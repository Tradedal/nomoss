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
  type ResourceOutput,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^boolean|string|number$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const Predicate = Schema.Struct({
  Or: Schema.optionalKey(
    Schema.Array(Schema.suspend((): Schema.Codec<Predicate> => Predicate)),
  ),
  And: Schema.optionalKey(
    Schema.Array(Schema.suspend((): Schema.Codec<Predicate> => Predicate)),
  ),
  Field: Schema.optionalKey(Schema.String),
  Operator: Schema.optionalKey(Schema.String),
  Operand: Schema.optionalKey(Schema.String),
  OperandType: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "Predicate" });

const ComponentBindingPropertiesValueProperties = Schema.Struct({
  Model: Schema.optionalKey(Schema.String),
  Field: Schema.optionalKey(Schema.String),
  Predicates: Schema.optionalKey(Schema.Array(Predicate)),
  UserAttribute: Schema.optionalKey(Schema.String),
  Bucket: Schema.optionalKey(Schema.String),
  Key: Schema.optionalKey(Schema.String),
  DefaultValue: Schema.optionalKey(Schema.String),
  SlotName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentBindingPropertiesValueProperties" });

const ComponentBindingPropertiesValue = Schema.Struct({
  Type: Schema.optionalKey(Schema.String),
  BindingProperties: Schema.optionalKey(
    ComponentBindingPropertiesValueProperties,
  ),
  DefaultValue: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentBindingPropertiesValue" });

const ComponentBindingProperties = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ComponentBindingPropertiesValue,
).annotate({ identifier: "ComponentBindingProperties" });

const ComponentPropertyBindingProperties = Schema.Struct({
  Property: Schema.String,
  Field: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentPropertyBindingProperties" });

const FormBindingElement = Schema.Struct({
  Element: Schema.String,
  Property: Schema.String,
}).annotate({ identifier: "FormBindingElement" });

const FormBindings = Schema.Record(
  Schema.String.check(resourcePattern_2),
  FormBindingElement,
).annotate({ identifier: "FormBindings" });

const ComponentConditionProperty = Schema.Struct({
  Property: Schema.optionalKey(Schema.String),
  Field: Schema.optionalKey(Schema.String),
  Operator: Schema.optionalKey(Schema.String),
  Operand: Schema.optionalKey(Schema.String),
  Then: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<ComponentProperty> => ComponentProperty),
  ),
  Else: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<ComponentProperty> => ComponentProperty),
  ),
  OperandType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentConditionProperty" });

const ComponentProperty = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  BindingProperties: Schema.optionalKey(ComponentPropertyBindingProperties),
  CollectionBindingProperties: Schema.optionalKey(
    ComponentPropertyBindingProperties,
  ),
  DefaultValue: Schema.optionalKey(Schema.String),
  Model: Schema.optionalKey(Schema.String),
  Bindings: Schema.optionalKey(FormBindings),
  Event: Schema.optionalKey(Schema.String),
  UserAttribute: Schema.optionalKey(Schema.String),
  Concat: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<ComponentProperty> => ComponentProperty),
    ),
  ),
  Condition: Schema.optionalKey(ComponentConditionProperty),
  Configured: Schema.optionalKey(Schema.Boolean),
  Type: Schema.optionalKey(Schema.String),
  ImportedValue: Schema.optionalKey(Schema.String),
  ComponentName: Schema.optionalKey(Schema.String),
  Property: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentProperty" });

const ComponentProperties = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ComponentProperty,
).annotate({ identifier: "ComponentProperties" });

const MutationActionSetStateParameter = Schema.Struct({
  ComponentName: Schema.String,
  Property: Schema.String,
  Set: ComponentProperty,
}).annotate({ identifier: "MutationActionSetStateParameter" });

const ActionParameters = Schema.Struct({
  Type: Schema.optionalKey(ComponentProperty),
  Url: Schema.optionalKey(ComponentProperty),
  Anchor: Schema.optionalKey(ComponentProperty),
  Target: Schema.optionalKey(ComponentProperty),
  Global: Schema.optionalKey(ComponentProperty),
  Model: Schema.optionalKey(Schema.String),
  Id: Schema.optionalKey(ComponentProperty),
  Fields: Schema.optionalKey(ComponentProperties),
  State: Schema.optionalKey(MutationActionSetStateParameter),
}).annotate({ identifier: "ActionParameters" });

const ComponentEvent = Schema.Struct({
  Action: Schema.optionalKey(Schema.String),
  Parameters: Schema.optionalKey(ActionParameters),
  BindingEvent: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentEvent" });

const ComponentEvents = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ComponentEvent,
).annotate({ identifier: "ComponentEvents" });

const ComponentChild = Schema.Struct({
  ComponentType: Schema.String,
  Name: Schema.String,
  Properties: ComponentProperties,
  Children: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<ComponentChild> => ComponentChild),
    ),
  ),
  Events: Schema.optionalKey(ComponentEvents),
  SourceId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentChild" });

const SortDirection = Schema.Literals(["ASC", "DESC"]).annotate({
  identifier: "SortDirection",
});

const SortProperty = Schema.Struct({
  Field: Schema.String,
  Direction: SortDirection,
}).annotate({ identifier: "SortProperty" });

const ComponentDataConfiguration = Schema.Struct({
  Model: Schema.String,
  Sort: Schema.optionalKey(Schema.Array(SortProperty)),
  Predicate: Schema.optionalKey(Predicate),
  Identifiers: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "ComponentDataConfiguration" });

const ComponentCollectionProperties = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ComponentDataConfiguration,
).annotate({ identifier: "ComponentCollectionProperties" });

const ComponentOverridesValue = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({ identifier: "ComponentOverridesValue" });

const ComponentOverrides = Schema.Record(
  Schema.String.check(resourcePattern_2),
  ComponentOverridesValue,
).annotate({ identifier: "ComponentOverrides" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "Tags" });

const ComponentVariantValues = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "ComponentVariantValues" });

const ComponentVariant = Schema.Struct({
  VariantValues: Schema.optionalKey(ComponentVariantValues),
  Overrides: Schema.optionalKey(ComponentOverrides),
}).annotate({ identifier: "ComponentVariant" });

const ComponentChild_1 = Schema.Struct({
  ComponentType: Schema.String,
  Name: Schema.String,
  Properties: ComponentProperties,
  Children: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<ComponentChild_1> => ComponentChild_1),
    ),
  ),
  Events: Schema.optionalKey(ComponentEvents),
  SourceId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ComponentChild_1" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({ identifier: "Tags_1" });

const ComponentVariantValues_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({ identifier: "ComponentVariantValues_1" });

const ComponentVariant_1 = Schema.Struct({
  VariantValues: Schema.optionalKey(ComponentVariantValues_1),
  Overrides: Schema.optionalKey(ComponentOverrides),
}).annotate({ identifier: "ComponentVariant_1" });

export type AWSComponentProps = typeof AWSComponentPropsSchema.Type;

export const AWSComponentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplifyuibuilder",
  resource: "component",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AppId"], ["EnvironmentName"]],
  },
  primaryIdentifier: [
    "/properties/AppId",
    "/properties/EnvironmentName",
    "/properties/Id",
  ],
});

export const AWSComponentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.optionalKey(Schema.String),
    BindingProperties: Schema.optionalKey(ComponentBindingProperties),
    Children: Schema.optionalKey(Schema.Array(ComponentChild)),
    CollectionProperties: Schema.optionalKey(ComponentCollectionProperties),
    ComponentType: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    EnvironmentName: Schema.optionalKey(Schema.String),
    Events: Schema.optionalKey(ComponentEvents),
    Name: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    Overrides: Schema.optionalKey(ComponentOverrides),
    Properties: Schema.optionalKey(ComponentProperties),
    SchemaVersion: Schema.optionalKey(Schema.String),
    SourceId: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(Tags),
    Variants: Schema.optionalKey(Schema.Array(ComponentVariant)),
  }),
  AWSComponentResourceSchema,
);

export type AWSComponentOutputs = typeof AWSComponentOutputsSchema.Type;

export const AWSComponentOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Id: Schema.optionalKey(Schema.String),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  AppId: Schema.optionalKey(Schema.String),
  EnvironmentName: Schema.optionalKey(Schema.String),
});

export type AWSComponentRequest = typeof AWSComponentRequestSchema.Type;

export const AWSComponentRequestSchema = Schema.Struct({
  AppId: Schema.optionalKey(Schema.String),
  BindingProperties: Schema.optionalKey(ComponentBindingProperties),
  Children: Schema.optionalKey(Schema.Array(ComponentChild_1)),
  CollectionProperties: Schema.optionalKey(ComponentCollectionProperties),
  ComponentType: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  EnvironmentName: Schema.optionalKey(Schema.String),
  Events: Schema.optionalKey(ComponentEvents),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Overrides: Schema.optionalKey(ComponentOverrides),
  Properties: Schema.optionalKey(ComponentProperties),
  SchemaVersion: Schema.optionalKey(Schema.String),
  SourceId: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Tags_1),
  Variants: Schema.optionalKey(Schema.Array(ComponentVariant_1)),
});

/**
 * The AWSComponentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSComponentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplifyuibuilder"),
  resource: Schema.tag("component"),
});

/**
 * The AWSComponentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSComponentResource<
  Props = AWSComponentProps,
> extends ResourceDeclaration<
  typeof AWSComponentResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.Id),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput(
      "AppId",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.AppId),
    );
  }
  /**
   * The EnvironmentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentName() {
    return this.readOutput(
      "EnvironmentName",
      Schema.requiredKey(AWSComponentOutputsSchema.fields.EnvironmentName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSComponentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSComponentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSComponentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSComponentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSComponentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSComponentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSComponentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSComponentResource(fields);
}

/**
 * The AWSComponent function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSComponent = Effect.fn("AWSComponent")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSComponentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSComponentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSComponentResourceTypeSchema,
    {
      propsSchema: AWSComponentPropsSchema,
      requestSchema: AWSComponentRequestSchema,
      outputsSchema: AWSComponentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSComponentResource = createAWSComponentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type Predicate = {
  readonly Or?: globalThis.ReadonlyArray<Predicate>;
  readonly And?: globalThis.ReadonlyArray<Predicate>;
  readonly Field?: string;
  readonly Operator?: string;
  readonly Operand?: string;
  readonly OperandType?: string;
};

type ComponentBindingPropertiesValueProperties = {
  readonly Model?: string;
  readonly Field?: string;
  readonly Predicates?: globalThis.ReadonlyArray<Predicate>;
  readonly UserAttribute?: string;
  readonly Bucket?: string;
  readonly Key?: string;
  readonly DefaultValue?: string;
  readonly SlotName?: string;
};

type ComponentBindingPropertiesValue = {
  readonly Type?: string;
  readonly BindingProperties?: ComponentBindingPropertiesValueProperties;
  readonly DefaultValue?: string;
};

type ComponentBindingProperties = {
  readonly [x: string]: ComponentBindingPropertiesValue;
};

type ComponentPropertyBindingProperties = {
  readonly Property: string;
  readonly Field?: string;
};

type FormBindingElement = {
  readonly Element: string;
  readonly Property: string;
};

type FormBindings = {
  readonly [x: string]: FormBindingElement;
};

type ComponentConditionProperty = {
  readonly Property?: string;
  readonly Field?: string;
  readonly Operator?: string;
  readonly Operand?: string;
  readonly Then?: ComponentProperty;
  readonly Else?: ComponentProperty;
  readonly OperandType?: string;
};

type ComponentProperty = {
  readonly Value?: string;
  readonly BindingProperties?: ComponentPropertyBindingProperties;
  readonly CollectionBindingProperties?: ComponentPropertyBindingProperties;
  readonly DefaultValue?: string;
  readonly Model?: string;
  readonly Bindings?: FormBindings;
  readonly Event?: string;
  readonly UserAttribute?: string;
  readonly Concat?: globalThis.ReadonlyArray<ComponentProperty>;
  readonly Condition?: ComponentConditionProperty;
  readonly Configured?: boolean;
  readonly Type?: string;
  readonly ImportedValue?: string;
  readonly ComponentName?: string;
  readonly Property?: string;
};

type ComponentProperties = {
  readonly [x: string]: ComponentProperty;
};

type MutationActionSetStateParameter = {
  readonly ComponentName: string;
  readonly Property: string;
  readonly Set: ComponentProperty;
};

type ActionParameters = {
  readonly Type?: ComponentProperty;
  readonly Url?: ComponentProperty;
  readonly Anchor?: ComponentProperty;
  readonly Target?: ComponentProperty;
  readonly Global?: ComponentProperty;
  readonly Model?: string;
  readonly Id?: ComponentProperty;
  readonly Fields?: ComponentProperties;
  readonly State?: MutationActionSetStateParameter;
};

type ComponentEvent = {
  readonly Action?: string;
  readonly Parameters?: ActionParameters;
  readonly BindingEvent?: string;
};

type ComponentEvents = {
  readonly [x: string]: ComponentEvent;
};

type ComponentChild = {
  readonly ComponentType: string;
  readonly Name: string;
  readonly Properties: ComponentProperties;
  readonly Children?: globalThis.ReadonlyArray<ComponentChild>;
  readonly Events?: ComponentEvents;
  readonly SourceId?: string;
};

type SortDirection = "ASC" | "DESC";

type SortProperty = {
  readonly Field: string;
  readonly Direction: SortDirection;
};

type ComponentDataConfiguration = {
  readonly Model: string;
  readonly Sort?: globalThis.ReadonlyArray<SortProperty>;
  readonly Predicate?: Predicate;
  readonly Identifiers?: globalThis.ReadonlyArray<string>;
};

type ComponentCollectionProperties = {
  readonly [x: string]: ComponentDataConfiguration;
};

type ComponentOverridesValue = {
  readonly [x: string]: string;
};

type ComponentOverrides = {
  readonly [x: string]: ComponentOverridesValue;
};

type Tags = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type ComponentVariantValues = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type ComponentVariant = {
  readonly VariantValues?: ComponentVariantValues;
  readonly Overrides?: ComponentOverrides;
};

type ComponentChild_1 = {
  readonly ComponentType: string;
  readonly Name: string;
  readonly Properties: ComponentProperties;
  readonly Children?: globalThis.ReadonlyArray<ComponentChild_1>;
  readonly Events?: ComponentEvents;
  readonly SourceId?: string;
};

type Tags_1 = {
  readonly [x: string]: string;
};

type ComponentVariantValues_1 = {
  readonly [x: string]: string;
};

type ComponentVariant_1 = {
  readonly VariantValues?: ComponentVariantValues_1;
  readonly Overrides?: ComponentOverrides;
};
