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
    "^((([a-zA-Z][a-zA-Z0-9+.-]*):\\/\\/(\\*|[\\w%._\\-\\+~#=@]+)?(\\/[^@\\s]*)?(?:\\?([^*\\s]+(?:\\*?)))?)|(\\*|[\\w%._\\-\\+~#=@]+\\.[\\w%._\\-\\+~#=@]+)(?::(\\d{1,5}))?(\\/[^@\\s]*)?(?:\\?([^*\\s]+(?:\\*?)))?|(([a-zA-Z][a-zA-Z0-9+.-]*):(\\/\\/)?\\*))$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\{[\\S\\s]*\\}\\s*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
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

const Category = Schema.Literals([
  "Cults",
  "Gambling",
  "Nudity",
  "Pornography",
  "SexEducation",
  "Tasteless",
  "Violence",
  "DownloadSites",
  "ImageSharing",
  "PeerToPeer",
  "StreamingMediaAndDownloads",
  "GenerativeAI",
  "CriminalActivity",
  "Hacking",
  "HateAndIntolerance",
  "IllegalDrug",
  "IllegalSoftware",
  "SchoolCheating",
  "SelfHarm",
  "Weapons",
  "Chat",
  "Games",
  "InstantMessaging",
  "ProfessionalNetwork",
  "SocialNetworking",
  "WebBasedEmail",
  "ParkedDomains",
]).annotate({ identifier: "Category" });

const WebContentFilteringPolicy = Schema.Struct({
  BlockedCategories: Schema.optionalKey(
    Schema.Array(Category).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
      Schema.isUnique(),
    ),
  ),
  AllowedUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_3)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1000),
    ),
  ),
  BlockedUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_3)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1000),
    ),
  ),
}).annotate({ identifier: "WebContentFilteringPolicy" });

const EncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "EncryptionContextMap_1" });

export type AWSBrowserSettingsProps = typeof AWSBrowserSettingsPropsSchema.Type;

export const AWSBrowserSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "browsersettings",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AdditionalEncryptionContext"], ["CustomerManagedKey"]],
    },
    primaryIdentifier: ["/properties/BrowserSettingsArn"],
  });

export const AWSBrowserSettingsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
    BrowserPolicy: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(2),
        Schema.isMaxCodePoints(131072),
        resourcePattern_4,
      ),
    ),
    CustomerManagedKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_5,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
    WebContentFilteringPolicy: Schema.optionalKey(WebContentFilteringPolicy),
  }),
  AWSBrowserSettingsResourceSchema,
);

export type AWSBrowserSettingsOutputs =
  typeof AWSBrowserSettingsOutputsSchema.Type;

export const AWSBrowserSettingsOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_6,
      ),
    ),
  ),
  BrowserSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
});

export type AWSBrowserSettingsRequest =
  typeof AWSBrowserSettingsRequestSchema.Type;

export const AWSBrowserSettingsRequestSchema = Schema.Struct({
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap_1),
  BrowserPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(131072),
      resourcePattern_4,
    ),
  ),
  CustomerManagedKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
  WebContentFilteringPolicy: Schema.optionalKey(WebContentFilteringPolicy),
});

/**
 * The AWSBrowserSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBrowserSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("browsersettings"),
});

/**
 * The AWSBrowserSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBrowserSettingsResource<
  Props = AWSBrowserSettingsProps,
> extends ResourceDeclaration<
  typeof AWSBrowserSettingsResourceTypeSchema.Type,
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
        AWSBrowserSettingsOutputsSchema.fields.AssociatedPortalArns,
      ),
    );
  }
  /**
   * The BrowserSettingsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BrowserSettingsArn() {
    return this.readOutput(
      "BrowserSettingsArn",
      Schema.requiredKey(
        AWSBrowserSettingsOutputsSchema.fields.BrowserSettingsArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBrowserSettingsOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBrowserSettingsOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBrowserSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBrowserSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBrowserSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBrowserSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBrowserSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBrowserSettingsResource(fields);
}

/**
 * The AWSBrowserSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBrowserSettings = Effect.fn("AWSBrowserSettings")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBrowserSettingsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBrowserSettingsPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBrowserSettingsResourceTypeSchema,
      {
        propsSchema: AWSBrowserSettingsPropsSchema,
        requestSchema: AWSBrowserSettingsRequestSchema,
        outputsSchema: AWSBrowserSettingsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBrowserSettingsResource =
      createAWSBrowserSettingsDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
