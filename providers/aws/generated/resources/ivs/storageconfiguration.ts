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
  new globalThis.RegExp("^[a-z0-9-.]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:ivs:[a-z0-9-]+:[0-9]+:storage-configuration\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const S3StorageConfiguration = Schema.Struct({
  BucketName: Schema.String.annotate({
    description:
      "Location (S3 bucket name) where recorded videos will be stored. Note that the StorageConfiguration and S3 bucket must be in the same region as the Composition.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
}).annotate({
  description:
    "A complex type that describes an S3 location where recorded videos will be stored.",
  identifier: "S3StorageConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Storage Configuration Name.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  ),
  S3: S3StorageConfiguration,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the asset model.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSStorageConfigurationProps =
  typeof AWSStorageConfigurationPropsSchema.Type;

export const AWSStorageConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivs",
    resource: "storageconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["S3"], ["S3", "BucketName"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSStorageConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStorageConfigurationResourceSchema,
);

export type AWSStorageConfigurationOutputs =
  typeof AWSStorageConfigurationOutputsSchema.Type;

export const AWSStorageConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Storage Configuration ARN is automatically generated on creation and assigned as the unique identifier.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
  ),
});

export type AWSStorageConfigurationRequest =
  typeof AWSStorageConfigurationRequestSchema.Type;

export const AWSStorageConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSStorageConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStorageConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("storageconfiguration"),
});

/**
 * The AWSStorageConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStorageConfigurationResource<
  Props = AWSStorageConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSStorageConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSStorageConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStorageConfigurationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSStorageConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStorageConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStorageConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStorageConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStorageConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStorageConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStorageConfigurationResource(fields);
}

/**
 * The AWSStorageConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStorageConfiguration = Effect.fn("AWSStorageConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStorageConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStorageConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStorageConfigurationResourceTypeSchema,
      {
        propsSchema: AWSStorageConfigurationPropsSchema,
        requestSchema: AWSStorageConfigurationRequestSchema,
        outputsSchema: AWSStorageConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStorageConfigurationResource =
      createAWSStorageConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
