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
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[\\w -]+$", "u"),
);

const EnvironmentParameter = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of an environment profile parameter.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value of an environment profile parameter.",
    }),
  ),
}).annotate({
  description: "The parameter details of an environment profile.",
  identifier: "EnvironmentParameter",
});

const ResourceInputProperties = Schema.Struct({
  AwsAccountId: Schema.String.annotate({
    description:
      "The AWS account in which the Amazon DataZone environment is created.",
  }).check(resourcePattern_1),
  AwsAccountRegion: Schema.String.annotate({
    description: "The AWS region in which this environment profile is created.",
  }).check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of this Amazon DataZone environment profile.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone domain in which this environment profile is created.",
  }).check(resourcePattern_3),
  EnvironmentBlueprintIdentifier: Schema.String.annotate({
    description:
      "The ID of the blueprint with which this environment profile is created.",
  }).check(resourcePattern_4),
  Name: Schema.String.annotate({
    description: "The name of this Amazon DataZone environment profile.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
  ProjectIdentifier: Schema.String.annotate({
    description:
      "The identifier of the project in which to create the environment profile.",
  }).check(resourcePattern_4),
  UserParameters: Schema.optionalKey(
    Schema.Array(EnvironmentParameter).annotate({
      description:
        "The user parameters of this Amazon DataZone environment profile.",
    }),
  ),
});

export type AWSEnvironmentProfileProps =
  typeof AWSEnvironmentProfilePropsSchema.Type;

export const AWSEnvironmentProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "environmentprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainIdentifier"],
        ["EnvironmentBlueprintIdentifier"],
        ["ProjectIdentifier"],
      ],
    },
    primaryIdentifier: ["/properties/DomainId", "/properties/Id"],
  });

export const AWSEnvironmentProfilePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEnvironmentProfileResourceSchema,
);

export type AWSEnvironmentProfileOutputs =
  typeof AWSEnvironmentProfileOutputsSchema.Type;

export const AWSEnvironmentProfileOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when this environment profile was created.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon DataZone user who created this environment profile.",
    }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon DataZone domain in which this environment profile is created.",
    }).check(resourcePattern_3),
  ),
  EnvironmentBlueprintId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the blueprint with which this environment profile is created.",
    }).check(resourcePattern_4),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of this Amazon DataZone environment profile.",
    }).check(resourcePattern_4),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the project in which to create the environment profile.",
    }).check(resourcePattern_4),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when this environment profile was updated.",
      format: "date-time",
    }),
  ),
});

export type AWSEnvironmentProfileRequest =
  typeof AWSEnvironmentProfileRequestSchema.Type;

export const AWSEnvironmentProfileRequestSchema = ResourceInputProperties;

/**
 * The AWSEnvironmentProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("environmentprofile"),
});

/**
 * The AWSEnvironmentProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentProfileResource<
  Props = AWSEnvironmentProfileProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEnvironmentProfileOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSEnvironmentProfileOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSEnvironmentProfileOutputsSchema.fields.DomainId),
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
        AWSEnvironmentProfileOutputsSchema.fields.EnvironmentBlueprintId,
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
      Schema.requiredKey(AWSEnvironmentProfileOutputsSchema.fields.Id),
    );
  }
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSEnvironmentProfileOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSEnvironmentProfileOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSEnvironmentProfileOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEnvironmentProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentProfileResource(fields);
}

/**
 * The AWSEnvironmentProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironmentProfile = Effect.fn("AWSEnvironmentProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEnvironmentProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEnvironmentProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEnvironmentProfileResourceTypeSchema,
      {
        propsSchema: AWSEnvironmentProfilePropsSchema,
        requestSchema: AWSEnvironmentProfileRequestSchema,
        outputsSchema: AWSEnvironmentProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEnvironmentProfileResource =
      createAWSEnvironmentProfileDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
