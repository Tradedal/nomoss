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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const ThemeValue = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Children: Schema.optionalKey(
    Schema.Array(Schema.suspend((): Schema.Codec<ThemeValues> => ThemeValues)),
  ),
}).annotate({ identifier: "ThemeValue" });

const ThemeValues = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(ThemeValue),
}).annotate({ identifier: "ThemeValues" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "Tags" });

const ThemeValue_1 = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Children: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<ThemeValues_1> => ThemeValues_1),
    ),
  ),
}).annotate({ identifier: "ThemeValue_1" });

const ThemeValues_1 = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(ThemeValue_1),
}).annotate({ identifier: "ThemeValues_1" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({ identifier: "Tags_1" });

export type AWSThemeProps = typeof AWSThemePropsSchema.Type;

export const AWSThemeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplifyuibuilder",
  resource: "theme",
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

export const AWSThemePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.optionalKey(Schema.String),
    EnvironmentName: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    Overrides: Schema.optionalKey(Schema.Array(ThemeValues)),
    Tags: Schema.optionalKey(Tags),
    Values: Schema.optionalKey(Schema.Array(ThemeValues)),
  }),
  AWSThemeResourceSchema,
);

export type AWSThemeOutputs = typeof AWSThemeOutputsSchema.Type;

export const AWSThemeOutputsSchema = Schema.Struct({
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

export type AWSThemeRequest = typeof AWSThemeRequestSchema.Type;

export const AWSThemeRequestSchema = Schema.Struct({
  AppId: Schema.optionalKey(Schema.String),
  EnvironmentName: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Overrides: Schema.optionalKey(Schema.Array(ThemeValues_1)),
  Tags: Schema.optionalKey(Tags_1),
  Values: Schema.optionalKey(Schema.Array(ThemeValues_1)),
});

/**
 * The AWSThemeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThemeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplifyuibuilder"),
  resource: Schema.tag("theme"),
});

/**
 * The AWSThemeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThemeResource<
  Props = AWSThemeProps,
> extends ResourceDeclaration<typeof AWSThemeResourceTypeSchema.Type, Props> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.Id),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput(
      "AppId",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.AppId),
    );
  }
  /**
   * The EnvironmentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentName() {
    return this.readOutput(
      "EnvironmentName",
      Schema.requiredKey(AWSThemeOutputsSchema.fields.EnvironmentName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThemeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSThemeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThemeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThemeDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSThemeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThemeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThemeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThemeResource(fields);
}

/**
 * The AWSTheme function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTheme = Effect.fn("AWSTheme")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSThemeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSThemePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSThemeResourceTypeSchema, {
    propsSchema: AWSThemePropsSchema,
    requestSchema: AWSThemeRequestSchema,
    outputsSchema: AWSThemeOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSThemeResource = createAWSThemeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type ThemeValue = {
  readonly Value?: string;
  readonly Children?: globalThis.ReadonlyArray<ThemeValues>;
};

type ThemeValues = {
  readonly Key?: string;
  readonly Value?: ThemeValue;
};

type Tags = {
  readonly [x: string]: string | ResourceOutput<string>;
};

type ThemeValue_1 = {
  readonly Value?: string;
  readonly Children?: globalThis.ReadonlyArray<ThemeValues_1>;
};

type ThemeValues_1 = {
  readonly Key?: string;
  readonly Value?: ThemeValue_1;
};

type Tags_1 = {
  readonly [x: string]: string;
};
