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

const EventType = Schema.Literals(["NEW", "CHANGED", "DELETED"]).annotate({
  identifier: "EventType",
});

const EventTypes = Schema.Array(EventType).check(
  Schema.isMaxLength(3),
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "EventTypes",
  }),
);

const AutoImportPolicy = Schema.Struct({ Events: EventTypes }).annotate({
  description:
    "Specifies the type of updated objects (new, changed, deleted) that will be automatically imported from the linked S3 bucket to your file system.",
  identifier: "AutoImportPolicy",
});

const AutoExportPolicy = Schema.Struct({ Events: EventTypes }).annotate({
  description:
    "Specifies the type of updated objects (new, changed, deleted) that will be automatically exported from your file system to the linked S3 bucket.",
  identifier: "AutoExportPolicy",
});

const S3 = Schema.Struct({
  AutoImportPolicy: Schema.optionalKey(AutoImportPolicy),
  AutoExportPolicy: Schema.optionalKey(AutoExportPolicy),
}).annotate({
  description:
    "The configuration for an Amazon S3 data repository linked to an Amazon FSx Lustre file system with a data repository association. The configuration defines which file events (new, changed, or deleted files or directories) are automatically imported from the linked data repository to the file system or automatically exported from the file system to the data repository.",
  identifier: "S3",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  FileSystemId: Schema.String.annotate({
    description:
      "The globally unique ID of the file system, assigned by Amazon FSx.",
  }),
  FileSystemPath: Schema.String.annotate({
    description:
      "This path specifies where in your file system files will be exported from or imported to. This file system directory can be linked to only one Amazon S3 bucket, and no other S3 bucket can be linked to the directory.",
  }),
  DataRepositoryPath: Schema.String.annotate({
    description:
      "The path to the Amazon S3 data repository that will be linked to the file system. The path can be an S3 bucket or prefix in the format s3://myBucket/myPrefix/ . This path specifies where in the S3 data repository files will be imported from or exported to.",
  }),
  BatchImportMetaDataOnCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean flag indicating whether an import data repository task to import metadata should run after the data repository association is created. The task runs if this flag is set to true.",
    }),
  ),
  ImportedFileChunkSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For files imported from a data repository, this value determines the stripe count and maximum amount of data per file (in MiB) stored on a single physical disk. The maximum number of disks that a single file can be striped across is limited by the total number of disks that make up the file system.",
    }).check(Schema.isInt()),
  ),
  S3: Schema.optionalKey(S3),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A list of Tag values, with a maximum of 50 elements.",
    }),
  ),
});

export type AWSDataRepositoryAssociationProps =
  typeof AWSDataRepositoryAssociationPropsSchema.Type;

export const AWSDataRepositoryAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "fsx",
    resource: "datarepositoryassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["FileSystemId"],
        ["FileSystemPath"],
        ["DataRepositoryPath"],
        ["BatchImportMetaDataOnCreate"],
      ],
    },
    primaryIdentifier: ["/properties/AssociationId"],
  });

export const AWSDataRepositoryAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDataRepositoryAssociationResourceSchema,
);

export type AWSDataRepositoryAssociationOutputs =
  typeof AWSDataRepositoryAssociationOutputsSchema.Type;

export const AWSDataRepositoryAssociationOutputsSchema = Schema.Struct({
  AssociationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The system-generated, unique ID of the data repository association.",
    }),
  ),
  ResourceARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for a given resource. ARNs uniquely identify Amazon Web Services resources. We require an ARN when you need to specify a resource unambiguously across all of Amazon Web Services. For more information, see Amazon Resource Names (ARNs) in the Amazon Web Services General Reference.",
    }),
  ),
});

export type AWSDataRepositoryAssociationRequest =
  typeof AWSDataRepositoryAssociationRequestSchema.Type;

export const AWSDataRepositoryAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSDataRepositoryAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataRepositoryAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fsx"),
  resource: Schema.tag("datarepositoryassociation"),
});

/**
 * The AWSDataRepositoryAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataRepositoryAssociationResource<
  Props = AWSDataRepositoryAssociationProps,
> extends ResourceDeclaration<
  typeof AWSDataRepositoryAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociationId() {
    return this.readOutput(
      "AssociationId",
      Schema.requiredKey(
        AWSDataRepositoryAssociationOutputsSchema.fields.AssociationId,
      ),
    );
  }
  /**
   * The ResourceARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceARN() {
    return this.readOutput(
      "ResourceARN",
      Schema.requiredKey(
        AWSDataRepositoryAssociationOutputsSchema.fields.ResourceARN,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDataRepositoryAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDataRepositoryAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDataRepositoryAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataRepositoryAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSDataRepositoryAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataRepositoryAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataRepositoryAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataRepositoryAssociationResource(fields);
}

/**
 * The AWSDataRepositoryAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataRepositoryAssociation = Effect.fn(
  "AWSDataRepositoryAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataRepositoryAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDataRepositoryAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataRepositoryAssociationResourceTypeSchema,
    {
      propsSchema: AWSDataRepositoryAssociationPropsSchema,
      requestSchema: AWSDataRepositoryAssociationRequestSchema,
      outputsSchema: AWSDataRepositoryAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataRepositoryAssociationResource =
    createAWSDataRepositoryAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
