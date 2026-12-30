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
  new globalThis.RegExp("^[^<>&'`~\\\\]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(https?:\\/\\/|mailto:).*", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "(^s3:\\/\\/[a-z0-9][a-z0-9\\.\\-]{1,61}[a-z0-9]\\/.+$)|(^(?=(.{4})*$)[A-Za-z0-9+/]*={0,2}$)",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(\\.?)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)*[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^\\/(\\S)*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_10 = Schema.isPattern(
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

const MimeType = Schema.Literals([
  "image/png",
  "image/jpeg",
  "image/x-icon",
]).annotate({ identifier: "MimeType" });

const ImageMetadata = Schema.Struct({
  MimeType: MimeType,
  FileExtension: Schema.String.check(
    Schema.isMaxCodePoints(131072),
    resourcePattern_1,
  ),
  LastUploadTimestamp: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "ImageMetadata" });

const LocalizedBrandingStrings = Schema.Struct({
  BrowserTabTitle: Schema.String.check(resourcePattern_2),
  WelcomeText: Schema.String.check(resourcePattern_2),
  LoginTitle: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  LoginDescription: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  LoginButtonText: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  ContactLink: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  ContactButtonText: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  LoadingText: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
}).annotate({ identifier: "LocalizedBrandingStrings" });

const LocalizedBrandingStringMap = Schema.Record(
  Schema.String.check(resourcePattern_4),
  LocalizedBrandingStrings,
).annotate({ identifier: "LocalizedBrandingStringMap" });

const ColorTheme = Schema.Literals(["Light", "Dark"]).annotate({
  identifier: "ColorTheme",
});

const BrandingConfiguration = Schema.Struct({
  Logo: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Wallpaper: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Favicon: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  LogoMetadata: Schema.optionalKey(ImageMetadata),
  WallpaperMetadata: Schema.optionalKey(ImageMetadata),
  FaviconMetadata: Schema.optionalKey(ImageMetadata),
  LocalizedStrings: Schema.optionalKey(LocalizedBrandingStringMap),
  ColorTheme: Schema.optionalKey(ColorTheme),
  TermsOfService: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(153600)),
  ),
}).annotate({ identifier: "BrandingConfiguration" });

const CookieSpecification = Schema.Struct({
  Domain: Schema.String.check(Schema.isMaxCodePoints(253), resourcePattern_6),
  Name: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(4096))),
  Path: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2000), resourcePattern_7),
  ),
}).annotate({ identifier: "CookieSpecification" });

const CookieSynchronizationConfiguration = Schema.Struct({
  Allowlist: Schema.Array(CookieSpecification).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(10),
  ),
  Blocklist: Schema.optionalKey(
    Schema.Array(CookieSpecification).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
}).annotate({ identifier: "CookieSynchronizationConfiguration" });

const EnabledType = Schema.Literals(["Disabled", "Enabled"]).annotate({
  identifier: "EnabledType",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_8,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_8),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const ToolbarType = Schema.Literals(["Floating", "Docked"]).annotate({
  identifier: "ToolbarType",
});

const VisualMode = Schema.Literals(["Dark", "Light"]).annotate({
  identifier: "VisualMode",
});

const ToolbarItem = Schema.Literals([
  "Windows",
  "DualMonitor",
  "FullScreen",
  "Webcam",
  "Microphone",
]).annotate({ identifier: "ToolbarItem" });

const MaxDisplayResolution = Schema.Literals([
  "size4096X2160",
  "size3840X2160",
  "size3440X1440",
  "size2560X1440",
  "size1920X1080",
  "size1280X720",
  "size1024X768",
  "size800X600",
]).annotate({ identifier: "MaxDisplayResolution" });

const ToolbarConfiguration = Schema.Struct({
  ToolbarType: Schema.optionalKey(ToolbarType),
  VisualMode: Schema.optionalKey(VisualMode),
  HiddenToolbarItems: Schema.optionalKey(Schema.Array(ToolbarItem)),
  MaxDisplayResolution: Schema.optionalKey(MaxDisplayResolution),
}).annotate({ identifier: "ToolbarConfiguration" });

const EncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "EncryptionContextMap_1" });

export type AWSUserSettingsProps = typeof AWSUserSettingsPropsSchema.Type;

export const AWSUserSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "usersettings",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/UserSettingsArn"],
  });

export const AWSUserSettingsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
    BrandingConfiguration: Schema.optionalKey(BrandingConfiguration),
    CookieSynchronizationConfiguration: Schema.optionalKey(
      CookieSynchronizationConfiguration,
    ),
    CopyAllowed: EnabledType,
    CustomerManagedKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_9,
      ),
    ),
    DisconnectTimeoutInMinutes: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(600),
      ),
    ),
    DownloadAllowed: EnabledType,
    IdleDisconnectTimeoutInMinutes: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(60),
      ),
    ),
    PasteAllowed: EnabledType,
    PrintAllowed: EnabledType,
    Tags: Schema.optionalKey(ResourceInputItems),
    ToolbarConfiguration: Schema.optionalKey(ToolbarConfiguration),
    UploadAllowed: EnabledType,
    DeepLinkAllowed: Schema.optionalKey(EnabledType),
    WebAuthnAllowed: Schema.optionalKey(EnabledType),
  }),
  AWSUserSettingsResourceSchema,
);

export type AWSUserSettingsOutputs = typeof AWSUserSettingsOutputsSchema.Type;

export const AWSUserSettingsOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_10,
      ),
    ),
  ),
  UserSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_10,
    ),
  ),
});

export type AWSUserSettingsRequest = typeof AWSUserSettingsRequestSchema.Type;

export const AWSUserSettingsRequestSchema = Schema.Struct({
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap_1),
  BrandingConfiguration: Schema.optionalKey(BrandingConfiguration),
  CookieSynchronizationConfiguration: Schema.optionalKey(
    CookieSynchronizationConfiguration,
  ),
  CopyAllowed: EnabledType,
  CustomerManagedKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
  DisconnectTimeoutInMinutes: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  DownloadAllowed: EnabledType,
  IdleDisconnectTimeoutInMinutes: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(60),
    ),
  ),
  PasteAllowed: EnabledType,
  PrintAllowed: EnabledType,
  Tags: Schema.optionalKey(ResourceInputItems),
  ToolbarConfiguration: Schema.optionalKey(ToolbarConfiguration),
  UploadAllowed: EnabledType,
  DeepLinkAllowed: Schema.optionalKey(EnabledType),
  WebAuthnAllowed: Schema.optionalKey(EnabledType),
});

/**
 * The AWSUserSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("usersettings"),
});

/**
 * The AWSUserSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserSettingsResource<
  Props = AWSUserSettingsProps,
> extends ResourceDeclaration<
  typeof AWSUserSettingsResourceTypeSchema.Type,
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
        AWSUserSettingsOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The UserSettingsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserSettingsArn() {
    return this.readOutput(
      "UserSettingsArn",
      Schema.requiredKey(AWSUserSettingsOutputsSchema.fields.UserSettingsArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserSettingsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserSettingsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserSettingsResource(fields);
}

/**
 * The AWSUserSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserSettings = Effect.fn("AWSUserSettings")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserSettingsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserSettingsPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserSettingsResourceTypeSchema,
    {
      propsSchema: AWSUserSettingsPropsSchema,
      requestSchema: AWSUserSettingsRequestSchema,
      outputsSchema: AWSUserSettingsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserSettingsResource = createAWSUserSettingsDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
