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
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-]*$", "u"),
);

const ObjectTypeField = Schema.Struct({
  Source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A field of a ProfileObject. For example: _source.FirstName, where "_source" is a ProfileObjectType of a Zendesk user and "FirstName" is a field in that ObjectType.',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  Target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location of the data in the standard ProfileObject model. For example: _profile.Address.PostalCode.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  ContentType: Schema.optionalKey(
    Schema.Literals([
      "STRING",
      "NUMBER",
      "PHONE_NUMBER",
      "EMAIL_ADDRESS",
      "NAME",
    ]).annotate({
      description:
        "The content type of the field. Used for determining equality when searching.",
    }),
  ),
}).annotate({
  description: "Represents a field in a ProfileObjectType.",
  identifier: "ObjectTypeField",
});

const FieldMap = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  ObjectTypeField: Schema.optionalKey(ObjectTypeField),
}).annotate({ identifier: "FieldMap" });

const ObjectTypeKey = Schema.Struct({
  FieldNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_1,
      ),
    ).annotate({
      description: "The reference for the key name of the fields map. ",
    }),
  ),
  StandardIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "PROFILE",
        "UNIQUE",
        "SECONDARY",
        "LOOKUP_ONLY",
        "NEW_ONLY",
        "ASSET",
        "CASE",
        "ORDER",
        "AIR_PREFERENCE",
        "AIR_BOOKING",
        "AIR_SEGMENT",
        "HOTEL_PREFERENCE",
        "HOTEL_STAY_REVENUE",
        "HOTEL_RESERVATION",
        "LOYALTY",
        "LOYALTY_TRANSACTION",
        "LOYALTY_PROMOTION",
        "WEB_ANALYTICS",
        "DEVICE",
      ]),
    ).annotate({
      description:
        "The types of keys that a ProfileObject can have. Each ProfileObject can have only 1 UNIQUE key but multiple PROFILE keys. PROFILE means that this key can be used to tie an object to a PROFILE. UNIQUE means that it can be used to uniquely identify an object. If a key a is marked as SECONDARY, it will be used to search for profiles after all other PROFILE keys have been searched. A LOOKUP_ONLY key is only used to match a profile but is not persisted to be used for searching of the profile. A NEW_ONLY key is only used if the profile does not already exist before the object is ingested, otherwise it is only used for matching objects to profiles.",
    }),
  ),
}).annotate({
  description:
    "An object that defines the Key element of a ProfileObject. A Key is a special element that can be used to search for a customer profile.",
  identifier: "ObjectTypeKey",
});

const KeyMap = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  ObjectTypeKeyList: Schema.optionalKey(Schema.Array(ObjectTypeKey)),
}).annotate({ identifier: "KeyMap" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  ObjectTypeName: Schema.String.annotate({
    description: "The name of the profile object type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
  AllowProfileCreation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether a profile should be created when data is received.",
    }),
  ),
  Description: Schema.String.annotate({
    description: "Description of the profile object type.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(10000)),
  EncryptionKey: Schema.optionalKey(
    Schema.String.annotate({ description: "The default encryption key" }).check(
      Schema.isMaxCodePoints(255),
    ),
  ),
  ExpirationDays: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The default number of days until the data within the domain expires.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1098),
    ),
  ),
  Fields: Schema.optionalKey(
    Schema.Array(FieldMap).annotate({
      description: "A list of the name and ObjectType field.",
    }),
  ),
  Keys: Schema.optionalKey(
    Schema.Array(KeyMap).annotate({
      description:
        "A list of unique keys that can be used to map data to the profile.",
    }),
  ),
  SourceLastUpdatedTimestampFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The format of your sourceLastUpdatedTimestamp that was previously set up.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the integration.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  TemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the object template.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  MaxProfileObjectCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum number of profile objects for this object type",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  SourcePriority: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Defines the priority order of object types. Lower value indicates higher priority.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
});

export type AWSObjectTypeProps = typeof AWSObjectTypePropsSchema.Type;

export const AWSObjectTypeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "customerprofiles",
  resource: "objecttype",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"], ["ObjectTypeName"]],
  },
  primaryIdentifier: ["/properties/DomainName", "/properties/ObjectTypeName"],
});

export const AWSObjectTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSObjectTypeResourceSchema,
);

export type AWSObjectTypeOutputs = typeof AWSObjectTypeOutputsSchema.Type;

export const AWSObjectTypeOutputsSchema = Schema.Struct({
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time of this integration got last updated at.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time of this integration got created.",
    }),
  ),
  MaxAvailableProfileObjectCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The maximum available number of profile objects",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  ObjectTypeName: Schema.String.annotate({
    description: "The name of the profile object type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
  ),
});

export type AWSObjectTypeRequest = typeof AWSObjectTypeRequestSchema.Type;

export const AWSObjectTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSObjectTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSObjectTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("objecttype"),
});

/**
 * The AWSObjectTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSObjectTypeResource<
  Props = AWSObjectTypeProps,
> extends ResourceDeclaration<
  typeof AWSObjectTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSObjectTypeOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSObjectTypeOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The MaxAvailableProfileObjectCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MaxAvailableProfileObjectCount() {
    return this.readOutput(
      "MaxAvailableProfileObjectCount",
      Schema.requiredKey(
        AWSObjectTypeOutputsSchema.fields.MaxAvailableProfileObjectCount,
      ),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSObjectTypeOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The ObjectTypeName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ObjectTypeName() {
    return this.readOutput(
      "ObjectTypeName",
      AWSObjectTypeOutputsSchema.fields.ObjectTypeName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSObjectTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSObjectTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSObjectTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSObjectTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSObjectTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSObjectTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSObjectTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSObjectTypeResource(fields);
}

/**
 * The AWSObjectType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSObjectType = Effect.fn("AWSObjectType")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSObjectTypeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSObjectTypePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSObjectTypeResourceTypeSchema,
    {
      propsSchema: AWSObjectTypePropsSchema,
      requestSchema: AWSObjectTypeRequestSchema,
      outputsSchema: AWSObjectTypeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSObjectTypeResource = createAWSObjectTypeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
