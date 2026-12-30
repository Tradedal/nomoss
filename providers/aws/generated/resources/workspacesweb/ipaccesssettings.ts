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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const EncryptionContextMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "EncryptionContextMap" });

const IpRule = Schema.Struct({
  IpRange: Schema.String.annotate({
    description: "A single IP address or an IP address range in CIDR notation",
  }),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "IpRule" });

const ResourceInputItems = Schema.Array(IpRule).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(100),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const EncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "EncryptionContextMap_1" });

export type AWSIpAccessSettingsProps =
  typeof AWSIpAccessSettingsPropsSchema.Type;

export const AWSIpAccessSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "ipaccesssettings",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AdditionalEncryptionContext"], ["CustomerManagedKey"]],
    },
    primaryIdentifier: ["/properties/IpAccessSettingsArn"],
  });

export const AWSIpAccessSettingsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
    CustomerManagedKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_4,
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_2,
      ),
    ),
    DisplayName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
    ),
    IpRules: ResourceInputItems,
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSIpAccessSettingsResourceSchema,
);

export type AWSIpAccessSettingsOutputs =
  typeof AWSIpAccessSettingsOutputsSchema.Type;

export const AWSIpAccessSettingsOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_5,
      ),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  IpAccessSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
});

export type AWSIpAccessSettingsRequest =
  typeof AWSIpAccessSettingsRequestSchema.Type;

export const AWSIpAccessSettingsRequestSchema = Schema.Struct({
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap_1),
  CustomerManagedKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  IpRules: ResourceInputItems,
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSIpAccessSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIpAccessSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("ipaccesssettings"),
});

/**
 * The AWSIpAccessSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIpAccessSettingsResource<
  Props = AWSIpAccessSettingsProps,
> extends ResourceDeclaration<
  typeof AWSIpAccessSettingsResourceTypeSchema.Type,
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
        AWSIpAccessSettingsOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSIpAccessSettingsOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The IpAccessSettingsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpAccessSettingsArn() {
    return this.readOutput(
      "IpAccessSettingsArn",
      Schema.requiredKey(
        AWSIpAccessSettingsOutputsSchema.fields.IpAccessSettingsArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIpAccessSettingsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIpAccessSettingsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIpAccessSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIpAccessSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIpAccessSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIpAccessSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIpAccessSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIpAccessSettingsResource(fields);
}

/**
 * The AWSIpAccessSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIpAccessSettings = Effect.fn("AWSIpAccessSettings")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIpAccessSettingsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIpAccessSettingsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIpAccessSettingsResourceTypeSchema,
      {
        propsSchema: AWSIpAccessSettingsPropsSchema,
        requestSchema: AWSIpAccessSettingsRequestSchema,
        outputsSchema: AWSIpAccessSettingsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIpAccessSettingsResource =
      createAWSIpAccessSettingsDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
