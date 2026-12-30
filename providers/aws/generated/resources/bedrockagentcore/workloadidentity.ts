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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_.-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("\\w+:(\\/?\\/?)[^\\s]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name of the workload identity. The name must be unique within your account.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  AllowedResourceOauth2ReturnUrls: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ).annotate({
      description:
        "The list of allowed OAuth2 return URLs for resources associated with this workload identity.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSWorkloadIdentityProps =
  typeof AWSWorkloadIdentityPropsSchema.Type;

export const AWSWorkloadIdentityResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "workloadidentity",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSWorkloadIdentityPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkloadIdentityResourceSchema,
);

export type AWSWorkloadIdentityOutputs =
  typeof AWSWorkloadIdentityOutputsSchema.Type;

export const AWSWorkloadIdentityOutputsSchema = Schema.Struct({
  WorkloadIdentityArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the workload identity.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The timestamp when the workload identity was created.",
    }).check(Schema.isFinite()),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The timestamp when the workload identity was last updated.",
    }).check(Schema.isFinite()),
  ),
  Name: Schema.String.annotate({
    description:
      "The name of the workload identity. The name must be unique within your account.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
});

export type AWSWorkloadIdentityRequest =
  typeof AWSWorkloadIdentityRequestSchema.Type;

export const AWSWorkloadIdentityRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkloadIdentityResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkloadIdentityResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("workloadidentity"),
});

/**
 * The AWSWorkloadIdentityResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkloadIdentityResource<
  Props = AWSWorkloadIdentityProps,
> extends ResourceDeclaration<
  typeof AWSWorkloadIdentityResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkloadIdentityArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkloadIdentityArn() {
    return this.readOutput(
      "WorkloadIdentityArn",
      Schema.requiredKey(
        AWSWorkloadIdentityOutputsSchema.fields.WorkloadIdentityArn,
      ),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSWorkloadIdentityOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSWorkloadIdentityOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSWorkloadIdentityOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkloadIdentityOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkloadIdentityOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkloadIdentityDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkloadIdentityDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkloadIdentityResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkloadIdentityResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkloadIdentityResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkloadIdentityResource(fields);
}

/**
 * The AWSWorkloadIdentity function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkloadIdentity = Effect.fn("AWSWorkloadIdentity")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWorkloadIdentityProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWorkloadIdentityPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWorkloadIdentityResourceTypeSchema,
      {
        propsSchema: AWSWorkloadIdentityPropsSchema,
        requestSchema: AWSWorkloadIdentityRequestSchema,
        outputsSchema: AWSWorkloadIdentityOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWorkloadIdentityResource =
      createAWSWorkloadIdentityDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
