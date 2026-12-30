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
  new globalThis.RegExp("^https:\\/\\/.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(http:\\/\\/|https:\\/\\/)[a-zA-Z0-9-_.]+(?::[0-9]{1,5})?$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.css)?$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.(svg|png))?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.(ttf|woff|woff2|otf))?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(https?:\\/\\/[a-zA-Z0-9-_.+%/]+\\.(svg|ico))?$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^(https?|ftp|file):\\/\\/([^\\s]*)$", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]*$", "u"),
);

const SamlProviderConfiguration = Schema.Struct({
  AuthenticationUrl: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1284),
    resourcePattern_1,
  ),
}).annotate({ identifier: "SamlProviderConfiguration" });

const OpenIDConnectProviderConfiguration = Schema.Struct({
  SecretsArn: Schema.String.check(
    Schema.isMaxCodePoints(1284),
    resourcePattern_2,
  ),
  SecretsRole: Schema.String.check(
    Schema.isMaxCodePoints(1284),
    resourcePattern_2,
  ),
}).annotate({ identifier: "OpenIDConnectProviderConfiguration" });

const IdentityProviderConfiguration = Schema.Union(
  [
    Schema.Struct({ SamlConfiguration: SamlProviderConfiguration }).annotate({
      title: "SamlConfiguration",
    }),
    Schema.Struct({
      OpenIDConnectConfiguration: OpenIDConnectProviderConfiguration,
    }).annotate({ title: "OpenIDConnectConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IdentityProviderConfiguration" });

const WebExperienceSamplePromptsControlMode = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "WebExperienceSamplePromptsControlMode" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const Origin = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(http:\\/\\/|https:\\/\\/)[a-zA-Z0-9-_.]+(?::[0-9]{1,5})?$",
    identifier: "Origin",
  }),
);

const CustomizationConfiguration = Schema.Struct({
  CustomCSSUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_4),
  ),
  LogoUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_5),
  ),
  FontUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_6),
  ),
  FaviconUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_7),
  ),
}).annotate({ identifier: "CustomizationConfiguration" });

const BrowserExtension = Schema.Literals(["FIREFOX", "CHROME"]).annotate({
  identifier: "BrowserExtension",
});

const BrowserExtensionConfiguration = Schema.Struct({
  EnabledBrowserExtensions: Schema.Array(BrowserExtension).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(2),
    Schema.isUnique(),
  ),
}).annotate({ identifier: "BrowserExtensionConfiguration" });

const ResourceInputProperties = Schema.Struct({
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_8,
  ),
  IdentityProviderConfiguration: Schema.optionalKey(
    IdentityProviderConfiguration,
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_2),
  ),
  SamplePromptsControlMode: Schema.optionalKey(
    WebExperienceSamplePromptsControlMode,
  ),
  Subtitle: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500), resourcePattern_9),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  Title: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(500), resourcePattern_9),
  ),
  WelcomeMessage: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(300)),
  ),
  Origins: Schema.optionalKey(
    Schema.Array(Origin).check(Schema.isMinLength(0), Schema.isMaxLength(10)),
  ),
  CustomizationConfiguration: Schema.optionalKey(CustomizationConfiguration),
  BrowserExtensionConfiguration: Schema.optionalKey(
    BrowserExtensionConfiguration,
  ),
});

const WebExperienceStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "DELETING",
  "FAILED",
  "PENDING_AUTH_CONFIG",
]).annotate({ identifier: "WebExperienceStatus" });

export type AWSWebExperienceProps = typeof AWSWebExperiencePropsSchema.Type;

export const AWSWebExperienceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "qbusiness",
    resource: "webexperience",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationId",
      "/properties/WebExperienceId",
    ],
  });

export const AWSWebExperiencePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWebExperienceResourceSchema,
);

export type AWSWebExperienceOutputs = typeof AWSWebExperienceOutputsSchema.Type;

export const AWSWebExperienceOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DefaultEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_10,
    ),
  ),
  Status: Schema.optionalKey(WebExperienceStatus),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  WebExperienceArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_2),
  ),
  WebExperienceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_11,
    ),
  ),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_8,
  ),
});

export type AWSWebExperienceRequest = typeof AWSWebExperienceRequestSchema.Type;

export const AWSWebExperienceRequestSchema = ResourceInputProperties;

/**
 * The AWSWebExperienceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebExperienceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("webexperience"),
});

/**
 * The AWSWebExperienceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebExperienceResource<
  Props = AWSWebExperienceProps,
> extends ResourceDeclaration<
  typeof AWSWebExperienceResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSWebExperienceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DefaultEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DefaultEndpoint() {
    return this.readOutput(
      "DefaultEndpoint",
      Schema.requiredKey(AWSWebExperienceOutputsSchema.fields.DefaultEndpoint),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSWebExperienceOutputsSchema.fields.Status),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSWebExperienceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The WebExperienceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebExperienceArn() {
    return this.readOutput(
      "WebExperienceArn",
      Schema.requiredKey(AWSWebExperienceOutputsSchema.fields.WebExperienceArn),
    );
  }
  /**
   * The WebExperienceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebExperienceId() {
    return this.readOutput(
      "WebExperienceId",
      Schema.requiredKey(AWSWebExperienceOutputsSchema.fields.WebExperienceId),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSWebExperienceOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebExperienceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWebExperienceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebExperienceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebExperienceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWebExperienceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebExperienceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebExperienceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebExperienceResource(fields);
}

/**
 * The AWSWebExperience function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebExperience = Effect.fn("AWSWebExperience")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWebExperienceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWebExperiencePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWebExperienceResourceTypeSchema,
      {
        propsSchema: AWSWebExperiencePropsSchema,
        requestSchema: AWSWebExperienceRequestSchema,
        outputsSchema: AWSWebExperienceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWebExperienceResource =
      createAWSWebExperienceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
