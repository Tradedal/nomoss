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
    "^(ALL|([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}){0,1})$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([a-z0-9-]{1,63}[.]{1}[a-z0-9-]{1,63})([:][a-z0-9-]{1,63}){0,2}(\\/[a-z0-9]{12}){0,1}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-z0-9]+)|(arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+))$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[1-9][0-9]{0,7}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock:[a-z0-9-]{1,20}:[0-9]{12}:guardrail\\/[a-z0-9]+$",
    "u",
  ),
);

const SelectiveContentGuarding = Schema.Struct({
  System: Schema.optionalKey(
    Schema.Literals(["SELECTIVE", "COMPREHENSIVE"]).annotate({
      description: "Selective guarding mode for system prompts",
    }),
  ),
  Messages: Schema.optionalKey(
    Schema.Literals(["SELECTIVE", "COMPREHENSIVE"]).annotate({
      description: "Selective guarding mode for user messages",
    }),
  ),
}).annotate({
  description: "Selective content guarding controls for enforced guardrails",
  identifier: "SelectiveContentGuarding",
});

const ModelEnforcement = Schema.Struct({
  IncludedModels: Schema.Array(
    Schema.String.annotate({ description: "Model identifier or ALL" }).check(
      resourcePattern_1,
    ),
  )
    .annotate({ description: "Models to enforce the guardrail on" })
    .check(Schema.isMinLength(1)),
  ExcludedModels: Schema.Array(
    Schema.String.annotate({
      description: "Model identifier to exclude",
    }).check(resourcePattern_2),
  )
    .annotate({
      description:
        "Models to exclude from enforcement. If a model is in both lists, it is excluded",
    })
    .check(Schema.isMinLength(0)),
}).annotate({
  description:
    "Model-specific information for the enforced guardrail configuration. If not present, the configuration is enforced on all models",
  identifier: "ModelEnforcement",
});

const ResourceInputProperties = Schema.Struct({
  GuardrailIdentifier: Schema.String.annotate({
    description: "Identifier for the guardrail, could be the ID or the ARN",
  }).check(Schema.isMaxCodePoints(2048), resourcePattern_3),
  GuardrailVersion: Schema.String.annotate({
    description: "Numerical guardrail version (not DRAFT)",
  }).check(resourcePattern_4),
  SelectiveContentGuarding: Schema.optionalKey(SelectiveContentGuarding),
  ModelEnforcement: Schema.optionalKey(ModelEnforcement),
});

const ConfigOwner = Schema.Literals(["ACCOUNT", "ORGANIZATION"]).annotate({
  description: "Configuration owner type",
  identifier: "ConfigOwner",
});

export type AWSEnforcedGuardrailConfigurationProps =
  typeof AWSEnforcedGuardrailConfigurationPropsSchema.Type;

export const AWSEnforcedGuardrailConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "enforcedguardrailconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/ConfigId"],
  });

export const AWSEnforcedGuardrailConfigurationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSEnforcedGuardrailConfigurationResourceSchema,
  );

export type AWSEnforcedGuardrailConfigurationOutputs =
  typeof AWSEnforcedGuardrailConfigurationOutputsSchema.Type;

export const AWSEnforcedGuardrailConfigurationOutputsSchema = Schema.Struct({
  ConfigId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique ID for the account enforced configuration",
    }).check(resourcePattern_5),
  ),
  GuardrailArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN representation for the guardrail",
    }).check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  ),
  GuardrailId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique ID for the guardrail",
    }).check(Schema.isMaxCodePoints(64), resourcePattern_5),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the configuration was created",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the role used to create the configuration",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the configuration was last updated",
      format: "date-time",
    }),
  ),
  UpdatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the role used to update the configuration",
    }),
  ),
  Owner: Schema.optionalKey(ConfigOwner),
});

export type AWSEnforcedGuardrailConfigurationRequest =
  typeof AWSEnforcedGuardrailConfigurationRequestSchema.Type;

export const AWSEnforcedGuardrailConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSEnforcedGuardrailConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnforcedGuardrailConfigurationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("bedrock"),
    resource: Schema.tag("enforcedguardrailconfiguration"),
  });

/**
 * The AWSEnforcedGuardrailConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnforcedGuardrailConfigurationResource<
  Props = AWSEnforcedGuardrailConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSEnforcedGuardrailConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigId() {
    return this.readOutput(
      "ConfigId",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.ConfigId,
      ),
    );
  }
  /**
   * The GuardrailArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GuardrailArn() {
    return this.readOutput(
      "GuardrailArn",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.GuardrailArn,
      ),
    );
  }
  /**
   * The GuardrailId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GuardrailId() {
    return this.readOutput(
      "GuardrailId",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.GuardrailId,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.CreatedBy,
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
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The UpdatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedBy() {
    return this.readOutput(
      "UpdatedBy",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.UpdatedBy,
      ),
    );
  }
  /**
   * The Owner getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Owner() {
    return this.readOutput(
      "Owner",
      Schema.requiredKey(
        AWSEnforcedGuardrailConfigurationOutputsSchema.fields.Owner,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSEnforcedGuardrailConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEnforcedGuardrailConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnforcedGuardrailConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnforcedGuardrailConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSEnforcedGuardrailConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnforcedGuardrailConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnforcedGuardrailConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnforcedGuardrailConfigurationResource(fields);
}

/**
 * The AWSEnforcedGuardrailConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnforcedGuardrailConfiguration = Effect.fn(
  "AWSEnforcedGuardrailConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnforcedGuardrailConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEnforcedGuardrailConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnforcedGuardrailConfigurationResourceTypeSchema,
    {
      propsSchema: AWSEnforcedGuardrailConfigurationPropsSchema,
      requestSchema: AWSEnforcedGuardrailConfigurationRequestSchema,
      outputsSchema: AWSEnforcedGuardrailConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnforcedGuardrailConfigurationResource =
    createAWSEnforcedGuardrailConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
