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
  new globalThis.RegExp("^[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/.+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:iam::\\d{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)*\\/[a-zA-Z0-9+=,.@_-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[^:]*:iam::(aws|\\d{12}):policy\\/[\\w+=,.@-]*$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(16),
    resourcePattern_1,
  ),
).check(Schema.isMinLength(0));

const Parameter = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "Parameter" });

const RegionalParameter = Schema.Struct({
  Parameters: Schema.optionalKey(Parameter),
  Region: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "RegionalParameter" });

const LakeFormationConfiguration = Schema.Struct({
  LocationRegistrationExcludeS3Locations: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  LocationRegistrationRole: Schema.optionalKey(
    Schema.String.check(resourcePattern_4),
  ),
}).annotate({ identifier: "LakeFormationConfiguration" });

const ProvisioningConfiguration = Schema.Union(
  [
    Schema.Struct({
      LakeFormationConfiguration: LakeFormationConfiguration,
    }).annotate({ title: "LakeFormationConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ProvisioningConfiguration" });

const ResourceInputItems_1 = Schema.Array(ProvisioningConfiguration);

const Parameter_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({ identifier: "Parameter_1" });

const RegionalParameter_1 = Schema.Struct({
  Parameters: Schema.optionalKey(Parameter_1),
  Region: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "RegionalParameter_1" });

export type AWSEnvironmentBlueprintConfigurationProps =
  typeof AWSEnvironmentBlueprintConfigurationPropsSchema.Type;

export const AWSEnvironmentBlueprintConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "environmentblueprintconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainIdentifier"], ["EnvironmentBlueprintIdentifier"]],
    },
    primaryIdentifier: [
      "/properties/DomainId",
      "/properties/EnvironmentBlueprintId",
    ],
  });

export const AWSEnvironmentBlueprintConfigurationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      GlobalParameters: Schema.optionalKey(
        Schema.Record(
          Schema.String.check(resourcePattern_2),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ).annotate({
          description: "Region-agnostic environment blueprint parameters.",
        }),
      ),
      EnabledRegions: ResourceInputItems,
      EnvironmentBlueprintIdentifier: Schema.String.check(resourcePattern_5),
      RegionalParameters: Schema.optionalKey(
        Schema.Array(RegionalParameter).check(Schema.isUnique()),
      ),
      ProvisioningRoleArn: Schema.optionalKey(
        Schema.String.check(resourcePattern_4),
      ),
      ProvisioningConfigurations: Schema.optionalKey(ResourceInputItems_1),
      DomainIdentifier: Schema.String.check(resourcePattern_6),
      EnvironmentRolePermissionBoundary: Schema.optionalKey(
        Schema.String.check(resourcePattern_7),
      ),
      ManageAccessRoleArn: Schema.optionalKey(
        Schema.String.check(resourcePattern_4),
      ),
    }),
    AWSEnvironmentBlueprintConfigurationResourceSchema,
  );

export type AWSEnvironmentBlueprintConfigurationOutputs =
  typeof AWSEnvironmentBlueprintConfigurationOutputsSchema.Type;

export const AWSEnvironmentBlueprintConfigurationOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DomainId: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  EnvironmentBlueprintId: Schema.optionalKey(
    Schema.String.check(resourcePattern_5),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
});

export type AWSEnvironmentBlueprintConfigurationRequest =
  typeof AWSEnvironmentBlueprintConfigurationRequestSchema.Type;

export const AWSEnvironmentBlueprintConfigurationRequestSchema = Schema.Struct({
  GlobalParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({
      description: "Region-agnostic environment blueprint parameters.",
    }),
  ),
  EnabledRegions: ResourceInputItems,
  EnvironmentBlueprintIdentifier: Schema.String.check(resourcePattern_5),
  RegionalParameters: Schema.optionalKey(
    Schema.Array(RegionalParameter_1).check(Schema.isUnique()),
  ),
  ProvisioningRoleArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_4),
  ),
  ProvisioningConfigurations: Schema.optionalKey(ResourceInputItems_1),
  DomainIdentifier: Schema.String.check(resourcePattern_6),
  EnvironmentRolePermissionBoundary: Schema.optionalKey(
    Schema.String.check(resourcePattern_7),
  ),
  ManageAccessRoleArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_4),
  ),
});

/**
 * The AWSEnvironmentBlueprintConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentBlueprintConfigurationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("datazone"),
    resource: Schema.tag("environmentblueprintconfiguration"),
  });

/**
 * The AWSEnvironmentBlueprintConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentBlueprintConfigurationResource<
  Props = AWSEnvironmentBlueprintConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentBlueprintConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSEnvironmentBlueprintConfigurationOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(
        AWSEnvironmentBlueprintConfigurationOutputsSchema.fields.DomainId,
      ),
    );
  }
  /**
   * The EnvironmentBlueprintId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentBlueprintId() {
    return this.readOutput(
      "EnvironmentBlueprintId",
      Schema.requiredKey(
        AWSEnvironmentBlueprintConfigurationOutputsSchema.fields
          .EnvironmentBlueprintId,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSEnvironmentBlueprintConfigurationOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSEnvironmentBlueprintConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEnvironmentBlueprintConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnvironmentBlueprintConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentBlueprintConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSEnvironmentBlueprintConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentBlueprintConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentBlueprintConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentBlueprintConfigurationResource(fields);
}

/**
 * The AWSEnvironmentBlueprintConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironmentBlueprintConfiguration = Effect.fn(
  "AWSEnvironmentBlueprintConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentBlueprintConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEnvironmentBlueprintConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentBlueprintConfigurationResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentBlueprintConfigurationPropsSchema,
      requestSchema: AWSEnvironmentBlueprintConfigurationRequestSchema,
      outputsSchema: AWSEnvironmentBlueprintConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentBlueprintConfigurationResource =
    createAWSEnvironmentBlueprintConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
