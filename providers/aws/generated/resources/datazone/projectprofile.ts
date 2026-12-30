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
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-?(iso|gov)?-{1}[a-z]*-{1}[0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w -]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\.:/=+@-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[\\w \\.:/=+@-]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^dzd[_-][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9_\\-]+$", "u"),
);

const DeploymentMode = Schema.Literals(["ON_CREATE", "ON_DEMAND"]).annotate({
  identifier: "DeploymentMode",
});

const EnvironmentConfigurationParameter = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  Value: Schema.optionalKey(Schema.String),
  IsEditable: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "EnvironmentConfigurationParameter" });

const EnvironmentConfigurationParametersDetails = Schema.Struct({
  SsmPath: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ParameterOverrides: Schema.optionalKey(
    Schema.Array(EnvironmentConfigurationParameter),
  ),
  ResolvedParameters: Schema.optionalKey(
    Schema.Array(EnvironmentConfigurationParameter),
  ),
}).annotate({ identifier: "EnvironmentConfigurationParametersDetails" });

const AwsAccount = Schema.Struct({
  AwsAccountId: Schema.String.check(resourcePattern_2),
}).annotate({ identifier: "AwsAccount" });

const Region = Schema.Struct({
  RegionName: Schema.String.check(
    Schema.isMinCodePoints(4),
    Schema.isMaxCodePoints(16),
    resourcePattern_3,
  ),
}).annotate({ identifier: "Region" });

const EnvironmentConfiguration = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  EnvironmentConfigurationId: Schema.optionalKey(
    Schema.String.check(resourcePattern_5),
  ),
  EnvironmentBlueprintId: Schema.String.check(resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  DeploymentMode: Schema.optionalKey(DeploymentMode),
  ConfigurationParameters: Schema.optionalKey(
    EnvironmentConfigurationParametersDetails,
  ),
  AwsAccount: Schema.optionalKey(AwsAccount),
  AwsRegion: Region,
  DeploymentOrder: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(16),
    ),
  ),
}).annotate({ identifier: "EnvironmentConfiguration" });

const Status = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "Status",
});

const ResourceTagParameter = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
  IsValueEditable: Schema.Boolean,
}).annotate({ identifier: "ResourceTagParameter" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
  DomainIdentifier: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
  DomainUnitIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_9,
    ),
  ),
  EnvironmentConfigurations: Schema.optionalKey(
    Schema.Array(EnvironmentConfiguration),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_4,
  ),
  Status: Schema.optionalKey(Status),
  UseDefaultConfigurations: Schema.optionalKey(Schema.Boolean),
  ProjectResourceTags: Schema.optionalKey(Schema.Array(ResourceTagParameter)),
  AllowCustomProjectResourceTags: Schema.optionalKey(Schema.Boolean),
  ProjectResourceTagsDescription: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSProjectProfileProps = typeof AWSProjectProfilePropsSchema.Type;

export const AWSProjectProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "projectprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainIdentifier"], ["UseDefaultConfigurations"]],
    },
    primaryIdentifier: [
      "/properties/DomainIdentifier",
      "/properties/Identifier",
    ],
  });

export const AWSProjectProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectProfileResourceSchema,
);

export type AWSProjectProfileOutputs =
  typeof AWSProjectProfileOutputsSchema.Type;

export const AWSProjectProfileOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CreatedBy: Schema.optionalKey(Schema.String),
  DomainId: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
  DomainUnitId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_9,
    ),
  ),
  Id: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Identifier: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DomainIdentifier: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
});

export type AWSProjectProfileRequest =
  typeof AWSProjectProfileRequestSchema.Type;

export const AWSProjectProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("projectprofile"),
});

/**
 * The AWSProjectProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectProfileResource<
  Props = AWSProjectProfileProps,
> extends ResourceDeclaration<
  typeof AWSProjectProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The DomainUnitId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainUnitId() {
    return this.readOutput(
      "DomainUnitId",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.DomainUnitId),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.Identifier),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSProjectProfileOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The DomainIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainIdentifier() {
    return this.readOutput(
      "DomainIdentifier",
      Schema.requiredKey(
        AWSProjectProfileOutputsSchema.fields.DomainIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSProjectProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectProfileResource(fields);
}

/**
 * The AWSProjectProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProjectProfile = Effect.fn("AWSProjectProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSProjectProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSProjectProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSProjectProfileResourceTypeSchema,
      {
        propsSchema: AWSProjectProfilePropsSchema,
        requestSchema: AWSProjectProfileRequestSchema,
        outputsSchema: AWSProjectProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSProjectProfileResource =
      createAWSProjectProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
