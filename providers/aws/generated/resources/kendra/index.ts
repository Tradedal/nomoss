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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9]+[s]", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(https?|ftp|file):\\/\\/([^\\s]*)", "u"),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const KmsKeyId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "KmsKeyId",
  }),
);

const ServerSideEncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kms"),
            resource: Schema.Literal("key"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["KeyId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      KmsKeyId,
    ]),
  ),
}).annotate({ identifier: "ServerSideEncryptionConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A string used to identify this tag",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "A string containing the value for the tag",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A label for tagging Kendra resources",
  identifier: "Tag",
});

const TagList = Schema.Array(Tag)
  .annotate({ description: "List of tags" })
  .check(
    Schema.isMaxLength(200).annotate({
      expected: "a value with a length of at most 200",
      identifier: "TagList",
    }),
  );

const Name = Schema.String.annotate({ description: "Name of index" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Name",
  }),
);

const RoleArn = Schema.String.annotate({ description: "Role Arn" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1284),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}",
    identifier: "RoleArn",
  }),
);

const Edition = Schema.Literals([
  "DEVELOPER_EDITION",
  "ENTERPRISE_EDITION",
  "GEN_AI_ENTERPRISE_EDITION",
]).annotate({ description: "Edition of index", identifier: "Edition" });

const DocumentMetadataConfigurationName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(30).annotate({
    expected: "a string with at most 30 code points",
    identifier: "DocumentMetadataConfigurationName",
  }),
);

const DocumentAttributeValueType = Schema.Literals([
  "STRING_VALUE",
  "STRING_LIST_VALUE",
  "LONG_VALUE",
  "DATE_VALUE",
]).annotate({ identifier: "DocumentAttributeValueType" });

const Freshness = Schema.Boolean.annotate({ identifier: "Freshness" });

const Importance = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10).annotate({
    expected: "a value less than or equal to 10",
    identifier: "Importance",
  }),
);

const Duration = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(10),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp [0-9]+[s]",
    identifier: "Duration",
  }),
);

const Order = Schema.Literals(["ASCENDING", "DESCENDING"]).annotate({
  identifier: "Order",
});

const ValueImportanceItemKey = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50).annotate({
    expected: "a string with at most 50 code points",
    identifier: "ValueImportanceItemKey",
  }),
);

const ValueImportanceItem = Schema.Struct({
  Key: Schema.optionalKey(ValueImportanceItemKey),
  Value: Schema.optionalKey(Importance),
}).annotate({ identifier: "ValueImportanceItem" });

const ValueImportanceItems = Schema.Array(ValueImportanceItem).annotate({
  identifier: "ValueImportanceItems",
});

const Relevance = Schema.Struct({
  Freshness: Schema.optionalKey(Freshness),
  Importance: Schema.optionalKey(Importance),
  Duration: Schema.optionalKey(Duration),
  RankOrder: Schema.optionalKey(Order),
  ValueImportanceItems: Schema.optionalKey(ValueImportanceItems),
}).annotate({ identifier: "Relevance" });

const Search = Schema.Struct({
  Facetable: Schema.optionalKey(Schema.Boolean),
  Searchable: Schema.optionalKey(Schema.Boolean),
  Displayable: Schema.optionalKey(Schema.Boolean),
  Sortable: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Search" });

const DocumentMetadataConfiguration = Schema.Struct({
  Name: DocumentMetadataConfigurationName,
  Type: DocumentAttributeValueType,
  Relevance: Schema.optionalKey(Relevance),
  Search: Schema.optionalKey(Search),
}).annotate({ identifier: "DocumentMetadataConfiguration" });

const DocumentMetadataConfigurationList = Schema.Array(
  DocumentMetadataConfiguration,
).check(
  Schema.isMaxLength(500).annotate({
    expected: "a value with a length of at most 500",
    identifier: "DocumentMetadataConfigurationList",
  }),
);

const StorageCapacityUnits = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "StorageCapacityUnits",
  }),
);

const QueryCapacityUnits = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(0).annotate({
    expected: "a value greater than or equal to 0",
    identifier: "QueryCapacityUnits",
  }),
);

const CapacityUnitsConfiguration = Schema.Struct({
  StorageCapacityUnits: StorageCapacityUnits,
  QueryCapacityUnits: QueryCapacityUnits,
}).annotate({ identifier: "CapacityUnitsConfiguration" });

const UserContextPolicy = Schema.Literals([
  "ATTRIBUTE_FILTER",
  "USER_TOKEN",
]).annotate({ identifier: "UserContextPolicy" });

const KeyLocation = Schema.Literals(["URL", "SECRET_MANAGER"]).annotate({
  identifier: "KeyLocation",
});

const Url = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^(https?|ftp|file):\\/\\/([^\\s]*)",
    identifier: "Url",
  }),
);

const UserNameAttributeField = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "UserNameAttributeField",
  }),
);

const GroupAttributeField = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "GroupAttributeField",
  }),
);

const Issuer = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(65).annotate({
    expected: "a string with at most 65 code points",
    identifier: "Issuer",
  }),
);

const ClaimRegex = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "ClaimRegex",
  }),
);

const JwtTokenTypeConfiguration = Schema.Struct({
  KeyLocation: KeyLocation,
  URL: Schema.optionalKey(Url),
  SecretManagerArn: Schema.optionalKey(RoleArn),
  UserNameAttributeField: Schema.optionalKey(UserNameAttributeField),
  GroupAttributeField: Schema.optionalKey(GroupAttributeField),
  Issuer: Schema.optionalKey(Issuer),
  ClaimRegex: Schema.optionalKey(ClaimRegex),
}).annotate({ identifier: "JwtTokenTypeConfiguration" });

const JsonTokenTypeConfiguration = Schema.Struct({
  UserNameAttributeField: UserNameAttributeField,
  GroupAttributeField: GroupAttributeField,
}).annotate({ identifier: "JsonTokenTypeConfiguration" });

const UserTokenConfiguration = Schema.Struct({
  JwtTokenTypeConfiguration: Schema.optionalKey(JwtTokenTypeConfiguration),
  JsonTokenTypeConfiguration: Schema.optionalKey(JsonTokenTypeConfiguration),
}).annotate({ identifier: "UserTokenConfiguration" });

const UserTokenConfigurationList = Schema.Array(UserTokenConfiguration).check(
  Schema.isMaxLength(1).annotate({
    expected: "a value with a length of at most 1",
    identifier: "UserTokenConfigurationList",
  }),
);

const Id = Schema.String.annotate({ description: "Unique ID of index" }).check(
  Schema.isMinCodePoints(36),
  Schema.isMaxCodePoints(36).annotate({
    expected: "a string with at most 36 code points",
    identifier: "Id",
  }),
);

const Arn = Schema.String.check(
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Arn",
  }),
);

const ServerSideEncryptionConfiguration_1 = Schema.Struct({
  KmsKeyId: Schema.optionalKey(KmsKeyId),
}).annotate({ identifier: "ServerSideEncryptionConfiguration_1" });

export type AWSIndexProps = typeof AWSIndexPropsSchema.Type;

export const AWSIndexResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "kendra",
  resource: "index",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Edition"], ["ServerSideEncryptionConfiguration"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSIndexPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Description),
    ServerSideEncryptionConfiguration: Schema.optionalKey(
      ServerSideEncryptionConfiguration,
    ),
    Tags: Schema.optionalKey(TagList),
    Name: Name,
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      RoleArn,
    ]),
    Edition: Edition,
    DocumentMetadataConfigurations: Schema.optionalKey(
      DocumentMetadataConfigurationList,
    ),
    CapacityUnits: Schema.optionalKey(CapacityUnitsConfiguration),
    UserContextPolicy: Schema.optionalKey(UserContextPolicy),
    UserTokenConfigurations: Schema.optionalKey(UserTokenConfigurationList),
  }),
  AWSIndexResourceSchema,
);

export type AWSIndexOutputs = typeof AWSIndexOutputsSchema.Type;

export const AWSIndexOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Id),
  Arn: Schema.optionalKey(Arn),
});

export type AWSIndexRequest = typeof AWSIndexRequestSchema.Type;

export const AWSIndexRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Description),
  ServerSideEncryptionConfiguration: Schema.optionalKey(
    ServerSideEncryptionConfiguration_1,
  ),
  Tags: Schema.optionalKey(TagList),
  Name: Name,
  RoleArn: RoleArn,
  Edition: Edition,
  DocumentMetadataConfigurations: Schema.optionalKey(
    DocumentMetadataConfigurationList,
  ),
  CapacityUnits: Schema.optionalKey(CapacityUnitsConfiguration),
  UserContextPolicy: Schema.optionalKey(UserContextPolicy),
  UserTokenConfigurations: Schema.optionalKey(UserTokenConfigurationList),
});

/**
 * The AWSIndexResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIndexResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("kendra"),
  resource: Schema.tag("index"),
});

/**
 * The AWSIndexResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIndexResource<
  Props = AWSIndexProps,
> extends ResourceDeclaration<typeof AWSIndexResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSIndexOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIndexOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSIndexOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIndexDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIndexDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSIndexResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIndexResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIndexResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIndexResource(fields);
}

/**
 * The AWSIndex function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIndex = Effect.fn("AWSIndex")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIndexProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIndexPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSIndexResourceTypeSchema, {
    propsSchema: AWSIndexPropsSchema,
    requestSchema: AWSIndexRequestSchema,
    outputsSchema: AWSIndexOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSIndexResource = createAWSIndexDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
