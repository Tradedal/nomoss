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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with ``aws:`` or ``rds:``. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-@]*)$\").",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "Metadata assigned to an Amazon RDS resource consisting of a key-value pair.\n For more information, see [Tagging Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide* or [Tagging Amazon Aurora and Amazon RDS resources](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Tagging.html) in the *Amazon Aurora User Guide*.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  DatabaseInstallationFilesS3BucketName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an Amazon S3 bucket that contains database installation files for your CEV. For example, a valid bucket name is ``my-custom-installation-files``.",
    }).check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(63)),
  ),
  DatabaseInstallationFilesS3Prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon S3 directory that contains the database installation files for your CEV. For example, a valid bucket name is ``123456789012/cev1``. If this setting isn't specified, no prefix is assumed.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional description of your CEV.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  Engine: Schema.String.annotate({
    description:
      "The database engine to use for your custom engine version (CEV).\n Valid values:\n  +   ``custom-oracle-ee``\n  +   ``custom-oracle-ee-cdb``",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(35)),
  EngineVersion: Schema.String.annotate({
    description:
      "The name of your CEV. The name format is ``major version.customized_string``. For example, a valid CEV name is ``19.my_cev1``. This setting is required for RDS Custom for Oracle, but optional for Amazon RDS. The combination of ``Engine`` and ``EngineVersion`` is unique per customer per Region.\n *Constraints:* Minimum length is 1. Maximum length is 60.\n *Pattern:*``^[a-z0-9_.-]{1,60$``}",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(60)),
  KMSKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS KMS key identifier for an encrypted CEV. A symmetric encryption KMS key is required for RDS Custom, but optional for Amazon RDS.\n If you have an existing symmetric encryption KMS key in your account, you can use it with RDS Custom. No further action is necessary. If you don't already have a symmetric encryption KMS key in your account, follow the instructions in [Creating a symmetric encryption KMS key](https://docs.aws.amazon.com/kms/latest/developerguide/create-keys.html#create-symmetric-cmk) in the *Key Management Service Developer Guide*.\n You can choose the same symmetric encryption key when you create a CEV and a DB instance, or choose different keys.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Manifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CEV manifest, which is a JSON document that describes the installation .zip files stored in Amazon S3. Specify the name/value pairs in a file or a quoted string. RDS Custom applies the patches in the order in which they are listed.\n The following JSON fields are valid:\n  + MediaImportTemplateVersion Version of the CEV manifest. The date is in the format YYYY-MM-DD. + databaseInstallationFileNames Ordered list of installation files for the CEV. + opatchFileNames Ordered list of OPatch installers used for the Oracle DB engine. + psuRuPatchFileNames The PSU and RU patches for this CEV. + OtherPatchFileNames The patches that are not in the list of PSU and RU patches. Amazon RDS applies these patches after applying the PSU and RU patches.\n For more information, see [Creating the CEV manifest](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.preparing.manifest) in the *Amazon RDS User Guide*.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51000)),
  ),
  SourceCustomDbEngineVersionIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of a CEV to use as a source for creating a new CEV. You can specify a different Amazon Machine Imagine (AMI) by using either ``Source`` or ``UseAwsProvidedLatestImage``. You can't specify a different JSON manifest when you specify ``SourceCustomDbEngineVersionIdentifier``.",
    }),
  ),
  UseAwsProvidedLatestImage: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to use the latest service-provided Amazon Machine Image (AMI) for the CEV. If you specify ``UseAwsProvidedLatestImage``, you can't also specify ``ImageId``.",
    }),
  ),
  ImageId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A value that indicates the ID of the AMI.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "available",
      "inactive",
      "inactive-except-restore",
      "pending-validation",
    ]).annotate({
      description:
        "A value that indicates the status of a custom engine version (CEV).",
    }),
  ),
  DatabaseInstallationFiles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "" }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of tags. For more information, see [Tagging Amazon RDS Resources](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html) in the *Amazon RDS User Guide.*",
    }),
  ),
});

export type AWSCustomDBEngineVersionProps =
  typeof AWSCustomDBEngineVersionPropsSchema.Type;

export const AWSCustomDBEngineVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "rds",
    resource: "customdbengineversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Engine"],
        ["EngineVersion"],
        ["DatabaseInstallationFilesS3BucketName"],
        ["DatabaseInstallationFilesS3Prefix"],
        ["DatabaseInstallationFiles"],
        ["ImageId"],
        ["KMSKeyId"],
        ["Manifest"],
        ["SourceCustomDbEngineVersionIdentifier"],
        ["UseAwsProvidedLatestImage"],
      ],
    },
    primaryIdentifier: ["/properties/Engine", "/properties/EngineVersion"],
  });

export const AWSCustomDBEngineVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomDBEngineVersionResourceSchema,
);

export type AWSCustomDBEngineVersionOutputs =
  typeof AWSCustomDBEngineVersionOutputsSchema.Type;

export const AWSCustomDBEngineVersionOutputsSchema = Schema.Struct({
  DBEngineVersionArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  Engine: Schema.String.annotate({
    description:
      "The database engine to use for your custom engine version (CEV).\n Valid values:\n  +   ``custom-oracle-ee``\n  +   ``custom-oracle-ee-cdb``",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(35)),
  EngineVersion: Schema.String.annotate({
    description:
      "The name of your CEV. The name format is ``major version.customized_string``. For example, a valid CEV name is ``19.my_cev1``. This setting is required for RDS Custom for Oracle, but optional for Amazon RDS. The combination of ``Engine`` and ``EngineVersion`` is unique per customer per Region.\n *Constraints:* Minimum length is 1. Maximum length is 60.\n *Pattern:*``^[a-z0-9_.-]{1,60$``}",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(60)),
});

export type AWSCustomDBEngineVersionRequest =
  typeof AWSCustomDBEngineVersionRequestSchema.Type;

export const AWSCustomDBEngineVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomDBEngineVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomDBEngineVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rds"),
  resource: Schema.tag("customdbengineversion"),
});

/**
 * The AWSCustomDBEngineVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomDBEngineVersionResource<
  Props = AWSCustomDBEngineVersionProps,
> extends ResourceDeclaration<
  typeof AWSCustomDBEngineVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The DBEngineVersionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DBEngineVersionArn() {
    return this.readOutput(
      "DBEngineVersionArn",
      Schema.requiredKey(
        AWSCustomDBEngineVersionOutputsSchema.fields.DBEngineVersionArn,
      ),
    );
  }
  /**
   * The Engine getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Engine() {
    return this.readOutput(
      "Engine",
      AWSCustomDBEngineVersionOutputsSchema.fields.Engine,
    );
  }
  /**
   * The EngineVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EngineVersion() {
    return this.readOutput(
      "EngineVersion",
      AWSCustomDBEngineVersionOutputsSchema.fields.EngineVersion,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCustomDBEngineVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCustomDBEngineVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCustomDBEngineVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomDBEngineVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomDBEngineVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomDBEngineVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomDBEngineVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomDBEngineVersionResource(fields);
}

/**
 * The AWSCustomDBEngineVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomDBEngineVersion = Effect.fn("AWSCustomDBEngineVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomDBEngineVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCustomDBEngineVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomDBEngineVersionResourceTypeSchema,
      {
        propsSchema: AWSCustomDBEngineVersionPropsSchema,
        requestSchema: AWSCustomDBEngineVersionRequestSchema,
        outputsSchema: AWSCustomDBEngineVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomDBEngineVersionResource =
      createAWSCustomDBEngineVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
