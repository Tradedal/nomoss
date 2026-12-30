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
  new globalThis.RegExp("^[_\\-\\d\\w]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\/((?:[^\\n])+)\\/([gimsuyvd]{0,8})$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[ _\\-\\d\\w]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[*_\\-\\d\\w]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^((([a-zA-Z][a-zA-Z0-9+.-]*):\\/\\/(\\*|[\\w%._\\-\\+~#=@]+)?(\\/[^@\\s]*)?(?:\\?([^*\\s]+(?:\\*?)))?)|(\\*|[\\w%._\\-\\+~#=@]+\\.[\\w%._\\-\\+~#=@]+)(?::(\\d{1,5}))?(\\/[^@\\s]*)?(?:\\?([^*\\s]+(?:\\*?)))?|(([a-zA-Z][a-zA-Z0-9+.-]*):(\\/\\/)?\\*))$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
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

const CustomPattern = Schema.Struct({
  PatternName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_2,
  ),
  PatternRegex: Schema.String.check(
    Schema.isMaxCodePoints(300),
    resourcePattern_3,
  ),
  PatternDescription: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
  ),
  KeywordRegex: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(300), resourcePattern_3),
  ),
}).annotate({ identifier: "CustomPattern" });

const RedactionPlaceHolderType = Schema.Literal("CustomText").annotate({
  identifier: "RedactionPlaceHolderType",
});

const RedactionPlaceHolder = Schema.Struct({
  RedactionPlaceHolderType: RedactionPlaceHolderType,
  RedactionPlaceHolderText: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(20),
      resourcePattern_5,
    ),
  ),
}).annotate({ identifier: "RedactionPlaceHolder" });

const InlineRedactionPattern = Schema.Struct({
  BuiltInPatternId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_2,
    ),
  ),
  CustomPattern: Schema.optionalKey(CustomPattern),
  RedactionPlaceHolder: RedactionPlaceHolder,
  EnforcedUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(20),
    ),
  ),
  ExemptUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(20),
    ),
  ),
  ConfidenceLevel: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3),
    ),
  ),
}).annotate({ identifier: "InlineRedactionPattern" });

const InlineRedactionConfiguration = Schema.Struct({
  InlineRedactionPatterns: Schema.Array(InlineRedactionPattern).check(
    Schema.isMinLength(0),
    Schema.isMaxLength(150),
  ),
  GlobalEnforcedUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
  GlobalExemptUrls: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_6)).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(100),
    ),
  ),
  GlobalConfidenceLevel: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3),
    ),
  ),
}).annotate({ identifier: "InlineRedactionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_7,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const EncryptionContextMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "EncryptionContextMap_1" });

export type AWSDataProtectionSettingsProps =
  typeof AWSDataProtectionSettingsPropsSchema.Type;

export const AWSDataProtectionSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "dataprotectionsettings",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AdditionalEncryptionContext"], ["CustomerManagedKey"]],
    },
    primaryIdentifier: ["/properties/DataProtectionSettingsArn"],
  });

export const AWSDataProtectionSettingsPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap),
    CustomerManagedKey: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_8,
      ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_4,
      ),
    ),
    DisplayName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_4,
      ),
    ),
    InlineRedactionConfiguration: Schema.optionalKey(
      InlineRedactionConfiguration,
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDataProtectionSettingsResourceSchema,
);

export type AWSDataProtectionSettingsOutputs =
  typeof AWSDataProtectionSettingsOutputsSchema.Type;

export const AWSDataProtectionSettingsOutputsSchema = Schema.Struct({
  AssociatedPortalArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_9,
      ),
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DataProtectionSettingsArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
});

export type AWSDataProtectionSettingsRequest =
  typeof AWSDataProtectionSettingsRequestSchema.Type;

export const AWSDataProtectionSettingsRequestSchema = Schema.Struct({
  AdditionalEncryptionContext: Schema.optionalKey(EncryptionContextMap_1),
  CustomerManagedKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_4,
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  InlineRedactionConfiguration: Schema.optionalKey(
    InlineRedactionConfiguration,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDataProtectionSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataProtectionSettingsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("dataprotectionsettings"),
});

/**
 * The AWSDataProtectionSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataProtectionSettingsResource<
  Props = AWSDataProtectionSettingsProps,
> extends ResourceDeclaration<
  typeof AWSDataProtectionSettingsResourceTypeSchema.Type,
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
        AWSDataProtectionSettingsOutputsSchema.fields.AssociatedPortalArns,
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
      Schema.requiredKey(
        AWSDataProtectionSettingsOutputsSchema.fields.CreationDate,
      ),
    );
  }
  /**
   * The DataProtectionSettingsArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataProtectionSettingsArn() {
    return this.readOutput(
      "DataProtectionSettingsArn",
      Schema.requiredKey(
        AWSDataProtectionSettingsOutputsSchema.fields.DataProtectionSettingsArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDataProtectionSettingsOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataProtectionSettingsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataProtectionSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataProtectionSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataProtectionSettingsResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataProtectionSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataProtectionSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataProtectionSettingsResource(fields);
}

/**
 * The AWSDataProtectionSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataProtectionSettings = Effect.fn("AWSDataProtectionSettings")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataProtectionSettingsProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDataProtectionSettingsPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataProtectionSettingsResourceTypeSchema,
      {
        propsSchema: AWSDataProtectionSettingsPropsSchema,
        requestSchema: AWSDataProtectionSettingsRequestSchema,
        outputsSchema: AWSDataProtectionSettingsOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataProtectionSettingsResource =
      createAWSDataProtectionSettingsDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
