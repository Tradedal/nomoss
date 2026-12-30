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
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov|iso(-b)?))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const RegionName = Schema.String.annotate({
  description: "The AWS region name.",
}).check(
  Schema.isMaxCodePoints(20).annotate({
    expected: "a string with at most 20 code points",
    identifier: "RegionName",
  }),
);

const RegionConfiguration = Schema.Struct({
  SseKmsKeyId: Schema.String.annotate({
    description:
      "The AWS Key Management Service key ID or Key Alias to use to encrypt your replication set.",
  }).check(Schema.isMaxCodePoints(2048)),
}).annotate({
  description: "The ReplicationSet regional configuration.",
  identifier: "RegionConfiguration",
});

const ReplicationRegion = Schema.Struct({
  RegionName: Schema.optionalKey(RegionName),
  RegionConfiguration: Schema.optionalKey(RegionConfiguration),
}).annotate({
  description: "The ReplicationSet regional configuration.",
  identifier: "ReplicationRegion",
});

const RegionList = Schema.Array(ReplicationRegion).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(3),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "RegionList",
  }),
);

const DeletionProtected = Schema.Boolean.annotate({
  description: "Configures the ReplicationSet deletion protection.",
  identifier: "DeletionProtected",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to tag a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Regions: RegionList,
  DeletionProtected: Schema.optionalKey(DeletionProtected),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to apply to the replication set." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

const Arn = Schema.String.annotate({
  description: "The ARN of the ReplicationSet.",
}).check(
  Schema.isMaxCodePoints(1000),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-(cn|us-gov|iso(-b)?))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    identifier: "Arn",
  }),
);

export type AWSReplicationSetProps = typeof AWSReplicationSetPropsSchema.Type;

export const AWSReplicationSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssmincidents",
    resource: "replicationset",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSReplicationSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSReplicationSetResourceSchema,
);

export type AWSReplicationSetOutputs =
  typeof AWSReplicationSetOutputsSchema.Type;

export const AWSReplicationSetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
});

export type AWSReplicationSetRequest =
  typeof AWSReplicationSetRequestSchema.Type;

export const AWSReplicationSetRequestSchema = ResourceInputProperties;

/**
 * The AWSReplicationSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSReplicationSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmincidents"),
  resource: Schema.tag("replicationset"),
});

/**
 * The AWSReplicationSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSReplicationSetResource<
  Props = AWSReplicationSetProps,
> extends ResourceDeclaration<
  typeof AWSReplicationSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSReplicationSetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSReplicationSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSReplicationSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSReplicationSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSReplicationSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSReplicationSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSReplicationSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSReplicationSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSReplicationSetResource(fields);
}

/**
 * The AWSReplicationSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSReplicationSet = Effect.fn("AWSReplicationSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSReplicationSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSReplicationSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSReplicationSetResourceTypeSchema,
      {
        propsSchema: AWSReplicationSetPropsSchema,
        requestSchema: AWSReplicationSetRequestSchema,
        outputsSchema: AWSReplicationSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSReplicationSetResource =
      createAWSReplicationSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
