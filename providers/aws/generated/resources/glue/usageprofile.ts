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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9\\-:_]{1,64}", "u"),
);

const ConfigurationObject = Schema.Union([
  Schema.Union([
    Schema.Null,
    Schema.String,
    Schema.Finite,
    Schema.Boolean,
    Schema.Struct({
      DefaultValue: Schema.String,
      AllowedValues: Schema.optionalKey(Schema.Array(Schema.String)),
      MinValue: Schema.optionalKey(Schema.String),
      MaxValue: Schema.optionalKey(Schema.String),
    }),
    Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
  ]),
  Schema.Union(
    [
      Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Struct({
          DefaultValue: Schema.optionalKey(Schema.String),
          AllowedValues: Schema.Array(Schema.String),
          MinValue: Schema.optionalKey(Schema.String),
          MaxValue: Schema.optionalKey(Schema.String),
        }),
        Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      ]),
      Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Struct({
          DefaultValue: Schema.optionalKey(Schema.String),
          AllowedValues: Schema.optionalKey(Schema.Array(Schema.String)),
          MinValue: Schema.String,
          MaxValue: Schema.String,
        }),
        Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      ]),
    ],
    { mode: "oneOf" },
  ),
]).annotate({ identifier: "ConfigurationObject" });

const ProfileConfiguration = Schema.Union([
  Schema.Union([
    Schema.Null,
    Schema.String,
    Schema.Finite,
    Schema.Boolean,
    Schema.Struct({
      JobConfiguration: Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          ConfigurationObject,
        ),
        Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      ]),
      SessionConfiguration: Schema.optionalKey(
        Schema.Union([
          Schema.Null,
          Schema.String,
          Schema.Finite,
          Schema.Boolean,
          Schema.Record(
            Schema.String.check(resourcePattern_1),
            ConfigurationObject,
          ),
          Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
        ]),
      ),
    }),
    Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
  ]),
  Schema.Union([
    Schema.Null,
    Schema.String,
    Schema.Finite,
    Schema.Boolean,
    Schema.Struct({
      JobConfiguration: Schema.optionalKey(
        Schema.Union([
          Schema.Null,
          Schema.String,
          Schema.Finite,
          Schema.Boolean,
          Schema.Record(
            Schema.String.check(resourcePattern_1),
            ConfigurationObject,
          ),
          Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
        ]),
      ),
      SessionConfiguration: Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          ConfigurationObject,
        ),
        Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
      ]),
    }),
    Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
  ]),
]).annotate({ identifier: "ProfileConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A key to identify the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "Corresponding tag value for the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the UsageProfile.",
  }).check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the UsageProfile.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_2,
    ),
  ),
  Configuration: Schema.optionalKey(ProfileConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags to be applied to this UsageProfiles.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSUsageProfileProps = typeof AWSUsageProfilePropsSchema.Type;

export const AWSUsageProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "usageprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSUsageProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUsageProfileResourceSchema,
);

export type AWSUsageProfileOutputs = typeof AWSUsageProfileOutputsSchema.Type;

export const AWSUsageProfileOutputsSchema = Schema.Struct({
  CreatedOn: Schema.optionalKey(
    Schema.String.annotate({ description: "Creation time." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
  ),
  Name: Schema.String.annotate({
    description: "The name of the UsageProfile.",
  }).check(Schema.isMinCodePoints(5), Schema.isMaxCodePoints(128)),
});

export type AWSUsageProfileRequest = typeof AWSUsageProfileRequestSchema.Type;

export const AWSUsageProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSUsageProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUsageProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("usageprofile"),
});

/**
 * The AWSUsageProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUsageProfileResource<
  Props = AWSUsageProfileProps,
> extends ResourceDeclaration<
  typeof AWSUsageProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedOn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedOn() {
    return this.readOutput(
      "CreatedOn",
      Schema.requiredKey(AWSUsageProfileOutputsSchema.fields.CreatedOn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSUsageProfileOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUsageProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUsageProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUsageProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUsageProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUsageProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUsageProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUsageProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUsageProfileResource(fields);
}

/**
 * The AWSUsageProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUsageProfile = Effect.fn("AWSUsageProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUsageProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUsageProfilePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUsageProfileResourceTypeSchema,
    {
      propsSchema: AWSUsageProfilePropsSchema,
      requestSchema: AWSUsageProfileRequestSchema,
      outputsSchema: AWSUsageProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUsageProfileResource = createAWSUsageProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
