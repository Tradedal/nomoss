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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_][a-zA-Z_\\-0-9.:]*[a-zA-Z0-9_]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[^\\u0000-\\u001F\\u007F]+", "u"),
);

const AssetProperty = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided actual UUID for property",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "String-friendly customer provided external ID",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  LogicalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided ID for property.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Alias: Schema.optionalKey(
    Schema.String.annotate({
      description: "The property alias that identifies the property.",
    }),
  ),
  NotificationState: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "The MQTT notification state (ENABLED or DISABLED) for this asset property.",
    }),
  ),
  Unit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unit of measure (such as Newtons or RPM) of the asset property. If you don't specify a value for this parameter, the service uses the value of the assetModelProperty in the asset model.",
    }),
  ),
}).annotate({
  description:
    "The asset property's definition, alias, unit, and notification state.",
  identifier: "AssetProperty",
});

const ResourceInputItems = Schema.Array(AssetProperty);

const AssetHierarchy = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Customer provided actual UUID for property",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
  ExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "String-friendly customer provided external ID",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  LogicalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The LogicalID of a hierarchy in the parent asset's model.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  ChildAssetId: Schema.String.annotate({
    description: "The ID of the child asset to be associated.",
  }),
}).annotate({
  description:
    "A hierarchy specifies allowed parent/child asset relationships.",
  identifier: "AssetHierarchy",
});

const ResourceInputItems_1 = Schema.Array(AssetHierarchy);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag).annotate({
  description: "A list of key-value pairs that contain metadata for the asset.",
});

export type AWSAssetProps = typeof AWSAssetPropsSchema.Type;

export const AWSAssetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "asset",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AssetId"],
});

export const AWSAssetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssetExternalId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The External ID of the asset",
      }).check(
        Schema.isMinCodePoints(2),
        Schema.isMaxCodePoints(128),
        resourcePattern_2,
      ),
    ),
    AssetModelId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iotsitewise"),
            resource: Schema.Literal("assetmodel"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AssetModelId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the asset model from which to create the asset.",
      }),
    ]),
    AssetName: Schema.String.annotate({
      description: "A unique, friendly name for the asset.",
    }),
    AssetDescription: Schema.optionalKey(
      Schema.String.annotate({ description: "A description for the asset" }),
    ),
    AssetProperties: Schema.optionalKey(ResourceInputItems),
    AssetHierarchies: Schema.optionalKey(ResourceInputItems_1),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSAssetResourceSchema,
);

export type AWSAssetOutputs = typeof AWSAssetOutputsSchema.Type;

export const AWSAssetOutputsSchema = Schema.Struct({
  AssetArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the asset" }),
  ),
  AssetId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the asset" }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_1,
    ),
  ),
});

export type AWSAssetRequest = typeof AWSAssetRequestSchema.Type;

export const AWSAssetRequestSchema = Schema.Struct({
  AssetExternalId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The External ID of the asset",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  AssetModelId: Schema.String.annotate({
    description: "The ID of the asset model from which to create the asset.",
  }),
  AssetName: Schema.String.annotate({
    description: "A unique, friendly name for the asset.",
  }),
  AssetDescription: Schema.optionalKey(
    Schema.String.annotate({ description: "A description for the asset" }),
  ),
  AssetProperties: Schema.optionalKey(ResourceInputItems),
  AssetHierarchies: Schema.optionalKey(ResourceInputItems_1),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSAssetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAssetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("asset"),
});

/**
 * The AWSAssetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAssetResource<
  Props = AWSAssetProps,
> extends ResourceDeclaration<typeof AWSAssetResourceTypeSchema.Type, Props> {
  /**
   * The AssetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssetArn() {
    return this.readOutput(
      "AssetArn",
      Schema.requiredKey(AWSAssetOutputsSchema.fields.AssetArn),
    );
  }
  /**
   * The AssetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssetId() {
    return this.readOutput(
      "AssetId",
      Schema.requiredKey(AWSAssetOutputsSchema.fields.AssetId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAssetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAssetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAssetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAssetDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAssetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAssetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAssetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAssetResource(fields);
}

/**
 * The AWSAsset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAsset = Effect.fn("AWSAsset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAssetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAssetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAssetResourceTypeSchema, {
    propsSchema: AWSAssetPropsSchema,
    requestSchema: AWSAssetRequestSchema,
    outputsSchema: AWSAssetOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAssetResource = createAWSAssetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
