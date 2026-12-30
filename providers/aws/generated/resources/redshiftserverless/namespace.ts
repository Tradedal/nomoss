// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z][a-zA-Z_0-9+.@-]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[^\\x00-\\x20\\x22\\x27\\x2f\\x40\\x5c\\x7f-\\uffff]+",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-z][a-z0-9]*(-[a-z0-9]+)*", "u"),
);

const LogExport = Schema.Literals([
  "useractivitylog",
  "userlog",
  "connectionlog",
]).annotate({ identifier: "LogExport" });

const ResourceInputItems = Schema.Array(LogExport)
  .annotate({
    description:
      "The collection of log types to be exported provided by the customer. Should only be one of the three supported log types: userlog, useractivitylog and connectionlog",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(16));

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "The list of tags for the namespace." })
  .check(Schema.isMinLength(0), Schema.isMaxLength(200));

const SnapshotCopyConfiguration = Schema.Struct({
  DestinationRegion: Schema.String,
  DestinationKmsKeyId: Schema.optionalKey(Schema.String),
  SnapshotRetentionPeriod: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "SnapshotCopyConfiguration" });

const ResourceInputItems_2 = Schema.Array(SnapshotCopyConfiguration)
  .annotate({
    description: "The snapshot copy configurations for the namespace.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(1));

const NamespaceStatus = Schema.Literals([
  "AVAILABLE",
  "MODIFYING",
  "DELETING",
]).annotate({ identifier: "NamespaceStatus" });

const Namespace = Schema.Struct({
  NamespaceArn: Schema.optionalKey(Schema.String),
  NamespaceId: Schema.optionalKey(Schema.String),
  NamespaceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  AdminUsername: Schema.optionalKey(Schema.String),
  DbName: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  KmsKeyId: Schema.optionalKey(Schema.String),
  DefaultIamRoleArn: Schema.optionalKey(Schema.String),
  IamRoles: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(512))),
  ),
  LogExports: Schema.optionalKey(
    Schema.Array(LogExport).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(16),
    ),
  ),
  Status: Schema.optionalKey(NamespaceStatus),
  CreationDate: Schema.optionalKey(Schema.String),
  AdminPasswordSecretArn: Schema.optionalKey(Schema.String),
  AdminPasswordSecretKmsKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Namespace" });

export type AWSNamespaceProps = typeof AWSNamespacePropsSchema.Type;

export const AWSNamespaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "redshiftserverless",
  resource: "namespace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["NamespaceName"]],
  },
  primaryIdentifier: ["/properties/NamespaceName"],
});

export const AWSNamespacePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AdminPasswordSecretKmsKeyId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of the AWS Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret. You can only use this parameter if manageAdminPassword is true.",
      }),
    ),
    AdminUserPassword: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The password associated with the admin user for the namespace that is being created. Password must be at least 8 characters in length, should be any printable ASCII character. Must contain at least one lowercase letter, one uppercase letter and one decimal digit. You can't use adminUserPassword if manageAdminPassword is true.",
      }).check(
        Schema.isMinCodePoints(8),
        Schema.isMaxCodePoints(64),
        resourcePattern_3,
      ),
    ),
    AdminUsername: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The user name associated with the admin user for the namespace that is being created. Only alphanumeric characters and underscores are allowed. It should start with an alphabet.",
      }).check(resourcePattern_2),
    ),
    DbName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The database name associated for the namespace that is being created. Only alphanumeric characters and underscores are allowed. It should start with an alphabet.",
      }).check(Schema.isMaxCodePoints(127), resourcePattern_2),
    ),
    DefaultIamRoleArn: Schema.optionalKey(
      Schema.Union([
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
        Schema.String.annotate({
          description:
            "The default IAM role ARN for the namespace that is being created.",
        }),
      ]),
    ),
    IamRoles: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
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
          Schema.String.check(Schema.isMaxCodePoints(512)),
        ]),
      ).annotate({
        description:
          "A list of AWS Identity and Access Management (IAM) roles that can be used by the namespace to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. The Default role limit for each request is 10.",
      }),
    ),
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
        Schema.String.annotate({
          description:
            "The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the namespace.",
        }),
      ]),
    ),
    LogExports: Schema.optionalKey(ResourceInputItems),
    ManageAdminPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If true, Amazon Redshift uses AWS Secrets Manager to manage the namespace's admin credentials. You can't use adminUserPassword if manageAdminPassword is true. If manageAdminPassword is false or not set, Amazon Redshift uses adminUserPassword for the admin user account's password.",
      }),
    ),
    NamespaceName: Schema.String.annotate({
      description:
        "A unique identifier for the namespace. You use this identifier to refer to the namespace for any subsequent namespace operations such as deleting or modifying. All alphabetical characters must be lower case. Namespace name should be unique for all namespaces within an AWS account.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    FinalSnapshotName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the namespace the source snapshot was created from. Please specify the name if needed before deleting namespace",
      }).check(Schema.isMaxCodePoints(255), resourcePattern_4),
    ),
    FinalSnapshotRetentionPeriod: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of days to retain automated snapshot in the destination region after they are copied from the source region. If the value is -1, the manual snapshot is retained indefinitely. The value must be either -1 or an integer between 1 and 3,653.",
      }).check(Schema.isInt()),
    ),
    NamespaceResourcePolicy: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description:
          "The resource policy document that will be attached to the namespace.",
      }),
    ),
    RedshiftIdcApplicationArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ARN for the Redshift application that integrates with IAM Identity Center.",
      }),
    ),
    SnapshotCopyConfigurations: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSNamespaceResourceSchema,
);

export type AWSNamespaceOutputs = typeof AWSNamespaceOutputsSchema.Type;

export const AWSNamespaceOutputsSchema = Schema.Struct({
  Namespace: Schema.optionalKey(Namespace),
  NamespaceName: Schema.String.annotate({
    description:
      "A unique identifier for the namespace. You use this identifier to refer to the namespace for any subsequent namespace operations such as deleting or modifying. All alphabetical characters must be lower case. Namespace name should be unique for all namespaces within an AWS account.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSNamespaceRequest = typeof AWSNamespaceRequestSchema.Type;

export const AWSNamespaceRequestSchema = Schema.Struct({
  AdminPasswordSecretKmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the AWS Key Management Service (KMS) key used to encrypt and store the namespace's admin credentials secret. You can only use this parameter if manageAdminPassword is true.",
    }),
  ),
  AdminUserPassword: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The password associated with the admin user for the namespace that is being created. Password must be at least 8 characters in length, should be any printable ASCII character. Must contain at least one lowercase letter, one uppercase letter and one decimal digit. You can't use adminUserPassword if manageAdminPassword is true.",
    }).check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
  AdminUsername: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The user name associated with the admin user for the namespace that is being created. Only alphanumeric characters and underscores are allowed. It should start with an alphabet.",
    }).check(resourcePattern_2),
  ),
  DbName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The database name associated for the namespace that is being created. Only alphanumeric characters and underscores are allowed. It should start with an alphabet.",
    }).check(Schema.isMaxCodePoints(127), resourcePattern_2),
  ),
  DefaultIamRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The default IAM role ARN for the namespace that is being created.",
    }),
  ),
  IamRoles: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(512))).annotate({
      description:
        "A list of AWS Identity and Access Management (IAM) roles that can be used by the namespace to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. The Default role limit for each request is 10.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the namespace.",
    }),
  ),
  LogExports: Schema.optionalKey(ResourceInputItems),
  ManageAdminPassword: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, Amazon Redshift uses AWS Secrets Manager to manage the namespace's admin credentials. You can't use adminUserPassword if manageAdminPassword is true. If manageAdminPassword is false or not set, Amazon Redshift uses adminUserPassword for the admin user account's password.",
    }),
  ),
  NamespaceName: Schema.String.annotate({
    description:
      "A unique identifier for the namespace. You use this identifier to refer to the namespace for any subsequent namespace operations such as deleting or modifying. All alphabetical characters must be lower case. Namespace name should be unique for all namespaces within an AWS account.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  FinalSnapshotName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the namespace the source snapshot was created from. Please specify the name if needed before deleting namespace",
    }).check(Schema.isMaxCodePoints(255), resourcePattern_4),
  ),
  FinalSnapshotRetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of days to retain automated snapshot in the destination region after they are copied from the source region. If the value is -1, the manual snapshot is retained indefinitely. The value must be either -1 or an integer between 1 and 3,653.",
    }).check(Schema.isInt()),
  ),
  NamespaceResourcePolicy: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The resource policy document that will be attached to the namespace.",
    }),
  ),
  RedshiftIdcApplicationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN for the Redshift application that integrates with IAM Identity Center.",
    }),
  ),
  SnapshotCopyConfigurations: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSNamespaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("redshiftserverless"),
  resource: Schema.tag("namespace"),
});

/**
 * The AWSNamespaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNamespaceResource<
  Props = AWSNamespaceProps,
> extends ResourceDeclaration<
  typeof AWSNamespaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Namespace getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Namespace() {
    return this.readOutput(
      "Namespace",
      Schema.requiredKey(AWSNamespaceOutputsSchema.fields.Namespace),
    );
  }
  /**
   * The NamespaceName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NamespaceName() {
    return this.readOutput(
      "NamespaceName",
      AWSNamespaceOutputsSchema.fields.NamespaceName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNamespaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNamespaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNamespaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNamespaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNamespaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNamespaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNamespaceResource(fields);
}

/**
 * The AWSNamespace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNamespace = Effect.fn("AWSNamespace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNamespaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNamespacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNamespaceResourceTypeSchema,
    {
      propsSchema: AWSNamespacePropsSchema,
      requestSchema: AWSNamespaceRequestSchema,
      outputsSchema: AWSNamespaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNamespaceResource = createAWSNamespaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
