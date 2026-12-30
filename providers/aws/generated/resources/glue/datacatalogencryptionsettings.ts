// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ConnectionPasswordEncryption = Schema.Struct({
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An AWS KMS key that is used to encrypt the connection password.",
    }),
  ),
  ReturnConnectionPasswordEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When the ReturnConnectionPasswordEncrypted flag is set to 'true', passwords remain encrypted in the responses of GetConnection and GetConnections. This encryption takes effect independently from catalog encryption.",
    }),
  ),
}).annotate({
  description:
    "When connection password protection is enabled, the Data Catalog uses a customer-provided key to encrypt the password as part of CreateConnection or UpdateConnection and store it in the ENCRYPTED_PASSWORD field in the connection properties. You can enable catalog encryption or only password encryption.",
  identifier: "ConnectionPasswordEncryption",
});

const EncryptionAtRest = Schema.Struct({
  CatalogEncryptionMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The encryption-at-rest mode for encrypting Data Catalog data.",
    }),
  ),
  CatalogEncryptionServiceRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The role that AWS Glue assumes to encrypt and decrypt the Data Catalog objects on the caller's behalf.",
    }),
  ),
  SseAwsKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the AWS KMS key to use for encryption at rest.",
    }),
  ),
}).annotate({
  description:
    "Specifies the encryption-at-rest configuration for the Data Catalog.",
  identifier: "EncryptionAtRest",
});

const DataCatalogEncryptionSettings = Schema.Struct({
  ConnectionPasswordEncryption: Schema.optionalKey(
    ConnectionPasswordEncryption,
  ),
  EncryptionAtRest: Schema.optionalKey(EncryptionAtRest),
}).annotate({
  description:
    "Contains configuration information for maintaining Data Catalog security.",
  identifier: "DataCatalogEncryptionSettings",
});

const ResourceInputProperties = Schema.Struct({
  CatalogId: Schema.String.annotate({
    description:
      "The ID of the Data Catalog in which the settings are created.",
  }),
  DataCatalogEncryptionSettings: DataCatalogEncryptionSettings,
});

export type AWSDataCatalogEncryptionSettingsProps =
  typeof AWSDataCatalogEncryptionSettingsPropsSchema.Type;

export const AWSDataCatalogEncryptionSettingsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "datacatalogencryptionsettings",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CatalogId"]],
    },
    primaryIdentifier: ["/properties/CatalogId"],
  });

export const AWSDataCatalogEncryptionSettingsPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSDataCatalogEncryptionSettingsResourceSchema,
  );

export type AWSDataCatalogEncryptionSettingsOutputs =
  typeof AWSDataCatalogEncryptionSettingsOutputsSchema.Type;

export const AWSDataCatalogEncryptionSettingsOutputsSchema = Schema.Struct({
  CatalogId: Schema.String.annotate({
    description:
      "The ID of the Data Catalog in which the settings are created.",
  }),
});

export type AWSDataCatalogEncryptionSettingsRequest =
  typeof AWSDataCatalogEncryptionSettingsRequestSchema.Type;

export const AWSDataCatalogEncryptionSettingsRequestSchema =
  ResourceInputProperties;

/**
 * The AWSDataCatalogEncryptionSettingsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataCatalogEncryptionSettingsResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("glue"),
    resource: Schema.tag("datacatalogencryptionsettings"),
  },
);

/**
 * The AWSDataCatalogEncryptionSettingsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataCatalogEncryptionSettingsResource<
  Props = AWSDataCatalogEncryptionSettingsProps,
> extends ResourceDeclaration<
  typeof AWSDataCatalogEncryptionSettingsResourceTypeSchema.Type,
  Props
> {
  /**
   * The CatalogId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CatalogId() {
    return this.readOutput(
      "CatalogId",
      AWSDataCatalogEncryptionSettingsOutputsSchema.fields.CatalogId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSDataCatalogEncryptionSettingsOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataCatalogEncryptionSettingsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataCatalogEncryptionSettingsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataCatalogEncryptionSettingsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSDataCatalogEncryptionSettingsResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataCatalogEncryptionSettingsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataCatalogEncryptionSettingsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataCatalogEncryptionSettingsResource(fields);
}

/**
 * The AWSDataCatalogEncryptionSettings function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataCatalogEncryptionSettings = Effect.fn(
  "AWSDataCatalogEncryptionSettings",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataCatalogEncryptionSettingsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDataCatalogEncryptionSettingsPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataCatalogEncryptionSettingsResourceTypeSchema,
    {
      propsSchema: AWSDataCatalogEncryptionSettingsPropsSchema,
      requestSchema: AWSDataCatalogEncryptionSettingsRequestSchema,
      outputsSchema: AWSDataCatalogEncryptionSettingsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataCatalogEncryptionSettingsResource =
    createAWSDataCatalogEncryptionSettingsDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
