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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-f]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-f]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9\\-\\._]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\p{L}||\\p{M}||\\p{Z}||\\p{S}||\\p{N}||\\p{P}]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+$", "u"),
);

const VpcConfig = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1)).check(
      Schema.isMaxLength(5),
    ),
  ),
  SubnetIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_2)).check(
      Schema.isMaxLength(16),
    ),
  ),
}).annotate({ identifier: "VpcConfig" });

const RunConfigurations = Schema.Struct({
  VpcConfig: Schema.optionalKey(VpcConfig),
}).annotate({ identifier: "RunConfigurations" });

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.annotate({ description: "Resource tag value" }).check(
      Schema.isMaxCodePoints(256),
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Resource tag value" }).check(
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ description: "A map of resource tags", identifier: "TagMap" });

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.annotate({ description: "Resource tag value" }).check(
    Schema.isMaxCodePoints(256),
  ),
).annotate({ description: "A map of resource tags", identifier: "TagMap_1" });

export type AWSConfigurationProps = typeof AWSConfigurationPropsSchema.Type;

export const AWSConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "omics",
    resource: "configuration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RunConfigurations"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "User-friendly name for the configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Optional description for the configuration.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_5,
      ),
    ),
    RunConfigurations: RunConfigurations,
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSConfigurationResourceSchema,
);

export type AWSConfigurationOutputs = typeof AWSConfigurationOutputsSchema.Type;

export const AWSConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique resource identifier for the configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(190),
      resourcePattern_6,
    ),
  ),
  Uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier for the configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_5,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "ACTIVE",
      "UPDATING",
      "DELETING",
      "DELETED",
      "FAILED",
    ]).annotate({ description: "Current configuration status." }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "Configuration creation timestamp.",
      format: "date-time",
    }),
  ),
  Name: Schema.String.annotate({
    description: "User-friendly name for the configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
});

export type AWSConfigurationRequest = typeof AWSConfigurationRequestSchema.Type;

export const AWSConfigurationRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "User-friendly name for the configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the configuration.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  RunConfigurations: RunConfigurations,
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("omics"),
  resource: Schema.tag("configuration"),
});

/**
 * The AWSConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationResource<
  Props = AWSConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Uuid getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uuid() {
    return this.readOutput(
      "Uuid",
      Schema.requiredKey(AWSConfigurationOutputsSchema.fields.Uuid),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSConfigurationOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSConfigurationOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSConfigurationOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfigurationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationResource(fields);
}

/**
 * The AWSConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfiguration = Effect.fn("AWSConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationResourceTypeSchema,
      {
        propsSchema: AWSConfigurationPropsSchema,
        requestSchema: AWSConfigurationRequestSchema,
        outputsSchema: AWSConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationResource =
      createAWSConfigurationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
