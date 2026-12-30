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
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(https?|ftp|file):\\/\\/([^\\s]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
    "u",
  ),
);

const BasicAuthConfiguration = Schema.Struct({
  SecretArn: Schema.String.check(
    Schema.isMaxCodePoints(1284),
    resourcePattern_1,
  ),
  RoleArn: Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_1),
}).annotate({ identifier: "BasicAuthConfiguration" });

const OAuth2ClientCredentialConfiguration = Schema.Struct({
  SecretArn: Schema.String.check(
    Schema.isMaxCodePoints(1284),
    resourcePattern_1,
  ),
  RoleArn: Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_1),
  AuthorizationUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  TokenUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "OAuth2ClientCredentialConfiguration" });

const NoAuthConfiguration = Schema.Record(Schema.String, Schema.Never).annotate(
  { identifier: "NoAuthConfiguration" },
);

const PluginAuthConfiguration = Schema.Union(
  [
    Schema.Struct({ BasicAuthConfiguration: BasicAuthConfiguration }).annotate({
      title: "BasicAuthConfiguration",
    }),
    Schema.Struct({
      OAuth2ClientCredentialConfiguration: OAuth2ClientCredentialConfiguration,
    }).annotate({ title: "OAuth2ClientCredentialConfiguration" }),
    Schema.Struct({ NoAuthConfiguration: NoAuthConfiguration }).annotate({
      title: "NoAuthConfiguration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "PluginAuthConfiguration" });

const APISchemaType = Schema.Literal("OPEN_API_V3").annotate({
  identifier: "APISchemaType",
});

const S3 = Schema.Struct({
  Bucket: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
}).annotate({ identifier: "S3" });

const APISchema = Schema.Union(
  [
    Schema.Struct({ Payload: Schema.String }).annotate({ title: "Payload" }),
    Schema.Struct({ S3: S3 }).annotate({ title: "S3" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "APISchema" });

const CustomPluginConfiguration = Schema.Struct({
  Description: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
  ),
  ApiSchemaType: APISchemaType,
  ApiSchema: APISchema,
}).annotate({ identifier: "CustomPluginConfiguration" });

const PluginState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "PluginState",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const PluginType = Schema.Literals([
  "SERVICE_NOW",
  "SALESFORCE",
  "JIRA",
  "ZENDESK",
  "CUSTOM",
  "QUICKSIGHT",
  "SERVICENOW_NOW_PLATFORM",
  "JIRA_CLOUD",
  "SALESFORCE_CRM",
  "ZENDESK_SUITE",
  "ATLASSIAN_CONFLUENCE",
  "GOOGLE_CALENDAR",
  "MICROSOFT_TEAMS",
  "MICROSOFT_EXCHANGE",
  "PAGERDUTY_ADVANCE",
  "SMARTSHEET",
  "ASANA",
]).annotate({ identifier: "PluginType" });

const ResourceInputProperties = Schema.Struct({
  ApplicationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_4,
    ),
  ),
  AuthConfiguration: PluginAuthConfiguration,
  CustomPluginConfiguration: Schema.optionalKey(CustomPluginConfiguration),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_5,
  ),
  ServerUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  State: Schema.optionalKey(PluginState),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
  Type: PluginType,
});

const PluginBuildStatus = Schema.Literals([
  "READY",
  "CREATE_IN_PROGRESS",
  "CREATE_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_FAILED",
  "DELETE_IN_PROGRESS",
  "DELETE_FAILED",
]).annotate({ identifier: "PluginBuildStatus" });

export type AWSPluginProps = typeof AWSPluginPropsSchema.Type;

export const AWSPluginResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qbusiness",
  resource: "plugin",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApplicationId"], ["Type"]],
  },
  primaryIdentifier: ["/properties/ApplicationId", "/properties/PluginId"],
});

export const AWSPluginPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPluginResourceSchema,
);

export type AWSPluginOutputs = typeof AWSPluginOutputsSchema.Type;

export const AWSPluginOutputsSchema = Schema.Struct({
  BuildStatus: Schema.optionalKey(PluginBuildStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  PluginArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_1),
  ),
  PluginId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_6,
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ApplicationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_4,
    ),
  ),
});

export type AWSPluginRequest = typeof AWSPluginRequestSchema.Type;

export const AWSPluginRequestSchema = ResourceInputProperties;

/**
 * The AWSPluginResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPluginResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("plugin"),
});

/**
 * The AWSPluginResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPluginResource<
  Props = AWSPluginProps,
> extends ResourceDeclaration<typeof AWSPluginResourceTypeSchema.Type, Props> {
  /**
   * The BuildStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BuildStatus() {
    return this.readOutput(
      "BuildStatus",
      Schema.requiredKey(AWSPluginOutputsSchema.fields.BuildStatus),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPluginOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The PluginArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PluginArn() {
    return this.readOutput(
      "PluginArn",
      Schema.requiredKey(AWSPluginOutputsSchema.fields.PluginArn),
    );
  }
  /**
   * The PluginId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PluginId() {
    return this.readOutput(
      "PluginId",
      Schema.requiredKey(AWSPluginOutputsSchema.fields.PluginId),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSPluginOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      Schema.requiredKey(AWSPluginOutputsSchema.fields.ApplicationId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPluginOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPluginOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPluginDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPluginDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPluginResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPluginResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPluginResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPluginResource(fields);
}

/**
 * The AWSPlugin function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlugin = Effect.fn("AWSPlugin")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPluginProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPluginPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPluginResourceTypeSchema,
    {
      propsSchema: AWSPluginPropsSchema,
      requestSchema: AWSPluginRequestSchema,
      outputsSchema: AWSPluginOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPluginResource = createAWSPluginDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
