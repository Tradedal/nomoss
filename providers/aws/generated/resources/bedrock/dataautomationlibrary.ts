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
  new globalThis.RegExp("^.*\\S.*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:data-automation-library\\/[a-zA-Z0-9-]{12,36}$",
    "u",
  ),
);

const KmsEncryptionContext = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.annotate({ description: "Encryption context value." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2000),
      resourcePattern_1,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "Encryption context value.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2000),
        resourcePattern_1,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({ description: "KMS Encryption Context" })
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
      identifier: "KmsEncryptionContext",
    }),
  );

const EncryptionConfiguration = Schema.Struct({
  KmsKeyId: Schema.String.annotate({ description: "KMS Key Identifier" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  KmsEncryptionContext: Schema.optionalKey(KmsEncryptionContext),
}).annotate({
  description: "KMS Encryption Configuration",
  identifier: "EncryptionConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Tag key" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({ description: "Tag value" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
}).annotate({ description: "Key value pair of a tag", identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "List of tags" })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

const EntityType = Schema.Literal("VOCABULARY").annotate({
  description: "Entity types supported in DataAutomationLibraries",
  identifier: "EntityType",
});

const EntityTypeInfo = Schema.Struct({
  EntityType: EntityType,
  EntityMetadata: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "JSON string representing relevant metadata for the entity type",
    }),
  ),
}).annotate({
  description: "Information about an entity type in the DataAutomationLibrary",
  identifier: "EntityTypeInfo",
});

const DataAutomationLibraryStatus = Schema.Literals([
  "ACTIVE",
  "DELETING",
]).annotate({
  description: "Status of DataAutomationLibrary",
  identifier: "DataAutomationLibraryStatus",
});

const KmsEncryptionContext_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({ description: "Encryption context value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2000),
    resourcePattern_1,
  ),
)
  .annotate({ description: "KMS Encryption Context" })
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
      identifier: "KmsEncryptionContext_1",
    }),
  );

const EncryptionConfiguration_1 = Schema.Struct({
  KmsKeyId: Schema.String.annotate({ description: "KMS Key Identifier" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  KmsEncryptionContext: Schema.optionalKey(KmsEncryptionContext_1),
}).annotate({
  description: "KMS Encryption Configuration",
  identifier: "EncryptionConfiguration_1",
});

export type AWSDataAutomationLibraryProps =
  typeof AWSDataAutomationLibraryPropsSchema.Type;

export const AWSDataAutomationLibraryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrock",
    resource: "dataautomationlibrary",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["EncryptionConfiguration"], ["LibraryName"]],
    },
    primaryIdentifier: ["/properties/LibraryArn"],
  });

export const AWSDataAutomationLibraryPropsSchema = annotateResourceSchema(
  Schema.Struct({
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    LibraryDescription: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the DataAutomationLibrary",
      }).check(Schema.isMaxCodePoints(300)),
    ),
    LibraryName: Schema.String.annotate({
      description: "Name of the DataAutomationLibrary",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_4,
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDataAutomationLibraryResourceSchema,
);

export type AWSDataAutomationLibraryOutputs =
  typeof AWSDataAutomationLibraryOutputsSchema.Type;

export const AWSDataAutomationLibraryOutputsSchema = Schema.Struct({
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ description: "Time Stamp", format: "date-time" }),
  ),
  EntityTypes: Schema.optionalKey(
    Schema.Array(EntityTypeInfo).annotate({
      description:
        "List of info for each entity type in the DataAutomationLibrary",
    }),
  ),
  LibraryArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "ARN generated at the server side when a DataAutomationLibrary is created",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
  ),
  Status: Schema.optionalKey(DataAutomationLibraryStatus),
});

export type AWSDataAutomationLibraryRequest =
  typeof AWSDataAutomationLibraryRequestSchema.Type;

export const AWSDataAutomationLibraryRequestSchema = Schema.Struct({
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration_1),
  LibraryDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description of the DataAutomationLibrary",
    }).check(Schema.isMaxCodePoints(300)),
  ),
  LibraryName: Schema.String.annotate({
    description: "Name of the DataAutomationLibrary",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDataAutomationLibraryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataAutomationLibraryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrock"),
  resource: Schema.tag("dataautomationlibrary"),
});

/**
 * The AWSDataAutomationLibraryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataAutomationLibraryResource<
  Props = AWSDataAutomationLibraryProps,
> extends ResourceDeclaration<
  typeof AWSDataAutomationLibraryResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSDataAutomationLibraryOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The EntityTypes getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntityTypes() {
    return this.readOutput(
      "EntityTypes",
      Schema.requiredKey(
        AWSDataAutomationLibraryOutputsSchema.fields.EntityTypes,
      ),
    );
  }
  /**
   * The LibraryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LibraryArn() {
    return this.readOutput(
      "LibraryArn",
      Schema.requiredKey(
        AWSDataAutomationLibraryOutputsSchema.fields.LibraryArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDataAutomationLibraryOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDataAutomationLibraryOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataAutomationLibraryOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataAutomationLibraryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataAutomationLibraryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataAutomationLibraryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataAutomationLibraryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataAutomationLibraryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataAutomationLibraryResource(fields);
}

/**
 * The AWSDataAutomationLibrary function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataAutomationLibrary = Effect.fn("AWSDataAutomationLibrary")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSDataAutomationLibraryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSDataAutomationLibraryPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSDataAutomationLibraryResourceTypeSchema,
      {
        propsSchema: AWSDataAutomationLibraryPropsSchema,
        requestSchema: AWSDataAutomationLibraryRequestSchema,
        outputsSchema: AWSDataAutomationLibraryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSDataAutomationLibraryResource =
      createAWSDataAutomationLibraryDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
