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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w+\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^subnet-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[0-9a-z]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  SecurityGroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
  SubnetIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_3,
    ),
  ).check(Schema.isMinLength(2), Schema.isMaxLength(3)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  VpcId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
});

export type AWSNetworkSettingsProps = typeof AWSNetworkSettingsPropsSchema.Type;

export const AWSNetworkSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "networksettings",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/NetworkSettingsArn"],
  });

export const AWSNetworkSettingsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkSettingsResourceSchema,
);

export type AWSNetworkSettingsOutputs =
  typeof AWSNetworkSettingsOutputsSchema.Type;

export const AWSNetworkSettingsOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_5,
      ),
    ),
  ),
  NetworkSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
});

export type AWSNetworkSettingsRequest =
  typeof AWSNetworkSettingsRequestSchema.Type;

export const AWSNetworkSettingsRequestSchema = ResourceInputProperties;

/**
 * The AWSNetworkSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("networksettings"),
});

/**
 * The AWSNetworkSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkSettingsResource<
  Props = AWSNetworkSettingsProps,
> extends ResourceDeclaration<
  typeof AWSNetworkSettingsResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociatedPortalArns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedPortalArns() {
    return this.readOutput(
      "AssociatedPortalArns",
      Schema.requiredKey(
        AWSNetworkSettingsOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The NetworkSettingsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkSettingsArn() {
    return this.readOutput(
      "NetworkSettingsArn",
      Schema.requiredKey(
        AWSNetworkSettingsOutputsSchema.fields.NetworkSettingsArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkSettingsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNetworkSettingsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNetworkSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkSettingsResource(fields);
}

/**
 * The AWSNetworkSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkSettings = Effect.fn("AWSNetworkSettings")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNetworkSettingsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNetworkSettingsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNetworkSettingsResourceTypeSchema,
      {
        propsSchema: AWSNetworkSettingsPropsSchema,
        requestSchema: AWSNetworkSettingsRequestSchema,
        outputsSchema: AWSNetworkSettingsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNetworkSettingsResource =
      createAWSNetworkSettingsDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
