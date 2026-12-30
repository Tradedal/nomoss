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
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]{2}-[a-z]{4,10}-\\d$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{0,36}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const EnvironmentParameter = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of an environment parameter.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value of an environment parameter.",
    }),
  ),
}).annotate({
  description: "The parameter details of an environment.",
  identifier: "EnvironmentParameter",
});

const ResourceInputProperties = Schema.Struct({
  EnvironmentAccountIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account in which the Amazon DataZone environment is created.",
    }).check(resourcePattern_1),
  ),
  EnvironmentAccountRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS region in which the Amazon DataZone environment is created.",
    }).check(resourcePattern_2),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Amazon DataZone environment.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The identifier of the Amazon DataZone domain in which the environment would be created.",
  }).check(resourcePattern_3),
  EnvironmentBlueprintIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the environment blueprint.",
    }),
  ),
  DeploymentOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The deployment order for the environment.",
    }).check(Schema.isInt()),
  ),
  EnvironmentConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the environment configuration.",
    }),
  ),
  EnvironmentProfileIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment profile with which the Amazon DataZone environment would be created.",
    }).check(resourcePattern_4),
  ),
  GlossaryTerms: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_5))
      .annotate({
        description:
          "The glossary terms that can be used in the Amazon DataZone environment.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20)),
  ),
  EnvironmentRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Environment role arn for custom aws environment permissions",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the environment.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ProjectIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone project in which the environment would be created.",
  }).check(resourcePattern_5),
  UserParameters: Schema.optionalKey(
    Schema.Array(EnvironmentParameter).annotate({
      description: "The user parameters of the Amazon DataZone environment.",
    }),
  ),
});

const EnvironmentStatus = Schema.Literals([
  "ACTIVE",
  "CREATING",
  "UPDATING",
  "DELETING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "DELETE_FAILED",
  "VALIDATION_FAILED",
  "SUSPENDED",
  "DISABLED",
  "EXPIRED",
  "DELETED",
  "INACCESSIBLE",
]).annotate({
  description: "The status of the Amazon DataZone environment.",
  identifier: "EnvironmentStatus",
});

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "datazone",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainIdentifier"],
        ["EnvironmentProfileIdentifier"],
        ["ProjectIdentifier"],
        ["UserParameters"],
        ["EnvironmentAccountIdentifier"],
        ["EnvironmentAccountRegion"],
        ["EnvironmentBlueprintIdentifier"],
        ["DeploymentOrder"],
        ["EnvironmentConfigurationId"],
      ],
    },
    primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  AwsAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account in which the Amazon DataZone environment is created.",
    }).check(resourcePattern_1),
  ),
  AwsAccountRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS region in which the Amazon DataZone environment is created.",
    }).check(resourcePattern_2),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the environment was created.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon DataZone user who created the environment.",
    }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the Amazon DataZone domain in which the environment is created.",
    }).check(resourcePattern_3),
  ),
  EnvironmentBlueprintId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the blueprint with which the Amazon DataZone environment was created.",
    }).check(resourcePattern_5),
  ),
  EnvironmentProfileId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment profile with which the Amazon DataZone environment was created.",
    }).check(resourcePattern_4),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Amazon DataZone environment.",
    }).check(resourcePattern_5),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon DataZone project in which the environment is created.",
    }).check(resourcePattern_5),
  ),
  Provider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The provider of the Amazon DataZone environment.",
    }),
  ),
  Status: Schema.optionalKey(EnvironmentStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the environment was updated.",
      format: "date-time",
    }),
  ),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The AwsAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountId() {
    return this.readOutput(
      "AwsAccountId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.AwsAccountId),
    );
  }
  /**
   * The AwsAccountRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AwsAccountRegion() {
    return this.readOutput(
      "AwsAccountRegion",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.AwsAccountRegion),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.DomainId),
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
        AWSEnvironmentOutputsSchema.fields.EnvironmentBlueprintId,
      ),
    );
  }
  /**
   * The EnvironmentProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentProfileId() {
    return this.readOutput(
      "EnvironmentProfileId",
      Schema.requiredKey(
        AWSEnvironmentOutputsSchema.fields.EnvironmentProfileId,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The Provider getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Provider() {
    return this.readOutput(
      "Provider",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Provider),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
