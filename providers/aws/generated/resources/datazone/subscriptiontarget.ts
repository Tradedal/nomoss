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
  new globalThis.RegExp("^(?![0-9_])\\w+$|^_\\w*[a-zA-Z0-9]\\w*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[^\\.]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9:/_-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^dzd[-_][a-zA-Z0-9_-]{1,36}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,36}$", "u"),
);

const SubscriptionTargetForm = Schema.Struct({
  FormName: Schema.String.annotate({
    description:
      "The form name included in the subscription target configuration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Content: Schema.String.annotate({
    description: "The content of the subscription target configuration.",
  }),
}).annotate({
  description: "The details of the subscription target configuration.",
  identifier: "SubscriptionTargetForm",
});

const ResourceInputProperties = Schema.Struct({
  ApplicableAssetTypes: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ).annotate({
    description:
      "The asset types that can be included in the subscription target.",
  }),
  AuthorizedPrincipals: Schema.Array(Schema.String.check(resourcePattern_3))
    .annotate({
      description: "The authorized principals of the subscription target.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  DomainIdentifier: Schema.String.annotate({
    description:
      "The ID of the Amazon DataZone domain in which subscription target would be created.",
  }).check(resourcePattern_4),
  EnvironmentIdentifier: Schema.String.annotate({
    description:
      "The ID of the environment in which subscription target would be created.",
  }).check(resourcePattern_5),
  ManageAccessRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The manage access role that is used to create the subscription target.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of the subscription target.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Provider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The provider of the subscription target.",
    }),
  ),
  SubscriptionTargetConfig: Schema.Array(SubscriptionTargetForm).annotate({
    description: "The configuration of the subscription target.",
  }),
  Type: Schema.String.annotate({
    description: "The type of the subscription target.",
  }),
});

export type AWSSubscriptionTargetProps =
  typeof AWSSubscriptionTargetPropsSchema.Type;

export const AWSSubscriptionTargetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "datazone",
    resource: "subscriptiontarget",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Type"], ["DomainIdentifier"], ["EnvironmentIdentifier"]],
    },
    primaryIdentifier: [
      "/properties/DomainId",
      "/properties/EnvironmentId",
      "/properties/Id",
    ],
  });

export const AWSSubscriptionTargetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSubscriptionTargetResourceSchema,
);

export type AWSSubscriptionTargetOutputs =
  typeof AWSSubscriptionTargetOutputsSchema.Type;

export const AWSSubscriptionTargetOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the subscription target was created.",
      format: "date-time",
    }),
  ),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon DataZone user who created the subscription target.",
    }),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Amazon DataZone domain in which subscription target is created.",
    }).check(resourcePattern_4),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the environment in which subscription target is created.",
    }).check(resourcePattern_5),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the subscription target.",
    }).check(resourcePattern_5),
  ),
  ProjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the project specified in the subscription target.",
    }).check(resourcePattern_5),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the subscription target was updated.",
      format: "date-time",
    }),
  ),
  UpdatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon DataZone user who updated the subscription target.",
    }),
  ),
});

export type AWSSubscriptionTargetRequest =
  typeof AWSSubscriptionTargetRequestSchema.Type;

export const AWSSubscriptionTargetRequestSchema = ResourceInputProperties;

/**
 * The AWSSubscriptionTargetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriptionTargetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datazone"),
  resource: Schema.tag("subscriptiontarget"),
});

/**
 * The AWSSubscriptionTargetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriptionTargetResource<
  Props = AWSSubscriptionTargetProps,
> extends ResourceDeclaration<
  typeof AWSSubscriptionTargetResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The DomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainId() {
    return this.readOutput(
      "DomainId",
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.DomainId),
    );
  }
  /**
   * The EnvironmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentId() {
    return this.readOutput(
      "EnvironmentId",
      Schema.requiredKey(
        AWSSubscriptionTargetOutputsSchema.fields.EnvironmentId,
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
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.Id),
    );
  }
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The UpdatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedBy() {
    return this.readOutput(
      "UpdatedBy",
      Schema.requiredKey(AWSSubscriptionTargetOutputsSchema.fields.UpdatedBy),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubscriptionTargetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSSubscriptionTargetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSubscriptionTargetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriptionTargetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubscriptionTargetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionTargetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriptionTargetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriptionTargetResource(fields);
}

/**
 * The AWSSubscriptionTarget function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscriptionTarget = Effect.fn("AWSSubscriptionTarget")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSubscriptionTargetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSubscriptionTargetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSubscriptionTargetResourceTypeSchema,
      {
        propsSchema: AWSSubscriptionTargetPropsSchema,
        requestSchema: AWSSubscriptionTargetRequestSchema,
        outputsSchema: AWSSubscriptionTargetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSubscriptionTargetResource =
      createAWSSubscriptionTargetDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
