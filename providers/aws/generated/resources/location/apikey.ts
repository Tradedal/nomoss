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
    "^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^([A-Za-z][A-Za-z\\d_]*\\.)+[A-Za-z][A-Za-z\\d_]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([A-Fa-f0-9]{2}:){19}[A-Fa-f0-9]{2}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-]+(\\.[A-Za-z0-9\\-]+)+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(geo|geo-routes|geo-places|geo-maps):\\w*\\*?$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "(^arn(:[a-z0-9]+([.-][a-z0-9]+)*):geo(:([a-z0-9]+([.-][a-z0-9]+)*))(:[0-9]+):((\\*)|([-a-z]+[/][*-._\\w]+))$)|(^arn(:[a-z0-9]+([.-][a-z0-9]+)*):(geo-routes|geo-places|geo-maps)(:((\\*)|([a-z0-9]+([.-][a-z0-9]+)*)))::((provider[\\/][*-._\\w]+))$)",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^([\\w!$&()*+,./:;=?@\\x60-]|%([\\dA-Fa-f]{2}|[\\dA-Fa-f]?\\*))+$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9 _=@:.+-/]*$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[-._\\w]+$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

const Iso8601UTC = Schema.String.annotate({
  description:
    "The datetime value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ss.sssZ)",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([0-2]\\d{3})-(0[0-9]|1[0-2])-([0-2]\\d|3[01])T([01]\\d|2[0-4]):([0-5]\\d):([0-6]\\d)((\\.\\d{3})?)Z$",
    identifier: "iso8601UTC",
  }),
);

const AndroidApp = Schema.Struct({
  Package: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  CertificateFingerprint: Schema.String.check(
    Schema.isMinCodePoints(59),
    Schema.isMaxCodePoints(59),
    resourcePattern_3,
  ),
}).annotate({ identifier: "AndroidApp" });

const AppleApp = Schema.Struct({
  BundleId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(155),
    resourcePattern_4,
  ),
}).annotate({ identifier: "AppleApp" });

const ApiKeyRestrictions = Schema.Struct({
  AllowActions: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(200),
      resourcePattern_5,
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(24)),
  AllowResources: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_6),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(8)),
  AllowReferers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(253), resourcePattern_7),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  AllowAndroidApps: Schema.optionalKey(
    Schema.Array(AndroidApp).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5),
    ),
  ),
  AllowAppleApps: Schema.optionalKey(
    Schema.Array(AppleApp).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "ApiKeyRestrictions" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_8,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_9),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  ExpireTime: Schema.optionalKey(Iso8601UTC),
  ForceUpdate: Schema.optionalKey(Schema.Boolean),
  KeyName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_10,
  ),
  NoExpiry: Schema.optionalKey(Schema.Boolean),
  Restrictions: ApiKeyRestrictions,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
  ForceDelete: Schema.optionalKey(Schema.Boolean),
});

export type AWSAPIKeyProps = typeof AWSAPIKeyPropsSchema.Type;

export const AWSAPIKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "location",
  resource: "apikey",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KeyName"]],
  },
  primaryIdentifier: ["/properties/KeyName"],
});

export const AWSAPIKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAPIKeyResourceSchema,
);

export type AWSAPIKeyOutputs = typeof AWSAPIKeyOutputsSchema.Type;

export const AWSAPIKeyOutputsSchema = Schema.Struct({
  CreateTime: Schema.optionalKey(Iso8601UTC),
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_11),
  ),
  KeyArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1600), resourcePattern_11),
  ),
  UpdateTime: Schema.optionalKey(Iso8601UTC),
  KeyName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_10,
  ),
});

export type AWSAPIKeyRequest = typeof AWSAPIKeyRequestSchema.Type;

export const AWSAPIKeyRequestSchema = ResourceInputProperties;

/**
 * The AWSAPIKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAPIKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("location"),
  resource: Schema.tag("apikey"),
});

/**
 * The AWSAPIKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAPIKeyResource<
  Props = AWSAPIKeyProps,
> extends ResourceDeclaration<typeof AWSAPIKeyResourceTypeSchema.Type, Props> {
  /**
   * The CreateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateTime() {
    return this.readOutput(
      "CreateTime",
      Schema.requiredKey(AWSAPIKeyOutputsSchema.fields.CreateTime),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAPIKeyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The KeyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyArn() {
    return this.readOutput(
      "KeyArn",
      Schema.requiredKey(AWSAPIKeyOutputsSchema.fields.KeyArn),
    );
  }
  /**
   * The UpdateTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateTime() {
    return this.readOutput(
      "UpdateTime",
      Schema.requiredKey(AWSAPIKeyOutputsSchema.fields.UpdateTime),
    );
  }
  /**
   * The KeyName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyName() {
    return this.readOutput("KeyName", AWSAPIKeyOutputsSchema.fields.KeyName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAPIKeyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAPIKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAPIKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAPIKeyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAPIKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAPIKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAPIKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAPIKeyResource(fields);
}

/**
 * The AWSAPIKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAPIKey = Effect.fn("AWSAPIKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAPIKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAPIKeyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAPIKeyResourceTypeSchema,
    {
      propsSchema: AWSAPIKeyPropsSchema,
      requestSchema: AWSAPIKeyRequestSchema,
      outputsSchema: AWSAPIKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAPIKeyResource = createAWSAPIKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
