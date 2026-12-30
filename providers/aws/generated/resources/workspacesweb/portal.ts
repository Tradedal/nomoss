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

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_8 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const EncryptionContextMap = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "EncryptionContextMap" });

const AuthenticationType = Schema.Literals([
  "Standard",
  "IAM_Identity_Center",
]).annotate({ identifier: "AuthenticationType" });

const InstanceType = Schema.Literals([
  "standard.regular",
  "standard.large",
  "standard.xlarge",
]).annotate({ identifier: "InstanceType" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const BrowserType = Schema.Literal("Chrome").annotate({
  identifier: "BrowserType",
});

const PortalStatus = Schema.Literals([
  "Incomplete",
  "Pending",
  "Active",
]).annotate({ identifier: "PortalStatus" });

const RendererType = Schema.Literal("AppStream").annotate({
  identifier: "RendererType",
});

const EncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "EncryptionContextMap_1" });

export type AWSPortalProps = typeof AWSPortalPropsSchema.Type;

export const AWSPortalResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "workspacesweb",
  resource: "portal",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AdditionalEncryptionContext"], ["CustomerManagedKey"]],
  },
  primaryIdentifier: ["/properties/PortalArn"],
});

export const AWSPortalPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
    AuthenticationType: Schema.optionalKey(AuthenticationType),
    BrowserSettingsArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    CustomerManagedKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_4,
      ),
    ),
    DataProtectionSettingsArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    DisplayName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_5,
      ),
    ),
    InstanceType: Schema.optionalKey(InstanceType),
    IpAccessSettingsArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    MaxConcurrentSessions: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(5000),
      ),
    ),
    NetworkSettingsArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    PortalCustomDomain: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_6),
    ),
    SessionLoggerArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    TrustStoreArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    UserAccessLoggingSettingsArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
    UserSettingsArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ),
  }),
  AWSPortalResourceSchema,
);

export type AWSPortalOutputs = typeof AWSPortalOutputsSchema.Type;

export const AWSPortalOutputsSchema = Schema.Struct({
  BrowserType: Schema.optionalKey(BrowserType),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  PortalArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  PortalEndpoint: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(253),
      resourcePattern_6,
    ),
  ),
  PortalStatus: Schema.optionalKey(PortalStatus),
  RendererType: Schema.optionalKey(RendererType),
  ServiceProviderSamlMetadata: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(204800), resourcePattern_7),
  ),
  StatusReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_8,
    ),
  ),
});

export type AWSPortalRequest = typeof AWSPortalRequestSchema.Type;

export const AWSPortalRequestSchema = Schema.Struct({
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap_1),
  AuthenticationType: Schema.optionalKey(AuthenticationType),
  BrowserSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  CustomerManagedKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  DataProtectionSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_5,
    ),
  ),
  InstanceType: Schema.optionalKey(InstanceType),
  IpAccessSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  MaxConcurrentSessions: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(5000),
    ),
  ),
  NetworkSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  PortalCustomDomain: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_6),
  ),
  SessionLoggerArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  TrustStoreArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  UserAccessLoggingSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  UserSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
});

/**
 * The AWSPortalResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPortalResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("portal"),
});

/**
 * The AWSPortalResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPortalResource<
  Props = AWSPortalProps,
> extends ResourceDeclaration<typeof AWSPortalResourceTypeSchema.Type, Props> {
  /**
   * The BrowserType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BrowserType() {
    return this.readOutput(
      "BrowserType",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.BrowserType),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The PortalArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalArn() {
    return this.readOutput(
      "PortalArn",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalArn),
    );
  }
  /**
   * The PortalEndpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalEndpoint() {
    return this.readOutput(
      "PortalEndpoint",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalEndpoint),
    );
  }
  /**
   * The PortalStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PortalStatus() {
    return this.readOutput(
      "PortalStatus",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.PortalStatus),
    );
  }
  /**
   * The RendererType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RendererType() {
    return this.readOutput(
      "RendererType",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.RendererType),
    );
  }
  /**
   * The ServiceProviderSamlMetadata getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceProviderSamlMetadata() {
    return this.readOutput(
      "ServiceProviderSamlMetadata",
      Schema.requiredKey(
        AWSPortalOutputsSchema.fields.ServiceProviderSamlMetadata,
      ),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(AWSPortalOutputsSchema.fields.StatusReason),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPortalOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPortalOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPortalDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPortalDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPortalResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPortalResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPortalResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPortalResource(fields);
}

/**
 * The AWSPortal function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPortal = Effect.fn("AWSPortal")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPortalProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPortalPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPortalResourceTypeSchema,
    {
      propsSchema: AWSPortalPropsSchema,
      requestSchema: AWSPortalRequestSchema,
      outputsSchema: AWSPortalOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPortalResource = createAWSPortalDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
