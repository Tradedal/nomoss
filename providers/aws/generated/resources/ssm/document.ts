// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "YAML",
  "JSON",
  "TEXT",
]).annotate({
  description:
    "Specify the document format for the request. The document format can be either JSON or YAML. JSON is the default format.",
});

const DocumentRequires = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description: "The document version required by the current document.",
    }).check(Schema.isMaxCodePoints(8), resourcePattern_1),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the required SSM document. The name can be an Amazon Resource Name (ARN).",
    }).check(Schema.isMaxCodePoints(200), resourcePattern_2),
  ),
}).annotate({ identifier: "DocumentRequires" });

const ResourceInputItems = Schema.Array(DocumentRequires)
  .annotate({
    description:
      "A list of SSM documents required by a document. For example, an ApplicationConfiguration document requires an ApplicationConfigurationSchema document.",
  })
  .check(Schema.isMinLength(1));

const ResourceInputAlternatives_1 = Schema.Literals([
  "ApplicationConfiguration",
  "ApplicationConfigurationSchema",
  "Automation",
  "Automation.ChangeTemplate",
  "AutoApprovalPolicy",
  "ChangeCalendar",
  "CloudFormation",
  "Command",
  "DeploymentStrategy",
  "ManualApprovalPolicy",
  "Package",
  "Policy",
  "ProblemAnalysis",
  "ProblemAnalysisTemplate",
  "Session",
]).annotate({ description: "The type of document to create." });

const ResourceInputAlternatives_2 = Schema.Literals([
  "Replace",
  "NewVersion",
]).annotate({
  description:
    "Update method - when set to 'Replace', the update will replace the existing document; when set to 'NewVersion', the update will create a new version.",
});

const AttachmentsSource = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100000),
      ),
    )
      .annotate({
        description:
          "The value of a key-value pair that identifies the location of an attachment to a document. The format for Value depends on the type of key you specify.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
  Key: Schema.optionalKey(
    Schema.Literals(["SourceUrl", "S3FileUrl", "AttachmentReference"]).annotate(
      {
        description:
          "The key of a key-value pair that identifies the location of an attachment to a document.",
      },
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the document attachment file.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "AttachmentsSource" });

const ResourceInputItems_1 = Schema.Array(AttachmentsSource)
  .annotate({
    description:
      "A list of key and value pairs that describe attachments to a version of a document.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(20));

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the tag." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the tag." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description:
      "Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment.",
  })
  .check(Schema.isMaxLength(1000));

export type AWSDocumentProps = typeof AWSDocumentPropsSchema.Type;

export const AWSDocumentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ssm",
  resource: "document",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["DocumentType"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSDocumentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DocumentFormat: Schema.optionalKey(ResourceInputAlternatives),
    Requires: Schema.optionalKey(ResourceInputItems),
    Content: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description:
        "The content for the Systems Manager document in JSON, YAML or String format.",
    }),
    TargetType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specify a target type to define the kinds of resources the document can run on.",
      }).check(resourcePattern_4),
    ),
    DocumentType: Schema.optionalKey(ResourceInputAlternatives_1),
    VersionName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An optional field specifying the version of the artifact you are creating with the document. This value is unique across all versions of a document, and cannot be changed.",
      }).check(resourcePattern_5),
    ),
    UpdateMethod: Schema.optionalKey(ResourceInputAlternatives_2),
    Attachments: Schema.optionalKey(ResourceInputItems_1),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "A name for the Systems Manager document.",
      }).check(resourcePattern_6),
    ),
  }),
  AWSDocumentResourceSchema,
);

export type AWSDocumentOutputs = typeof AWSDocumentOutputsSchema.Type;

export const AWSDocumentOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "A name for the Systems Manager document.",
    }).check(resourcePattern_6),
  ),
});

export type AWSDocumentRequest = typeof AWSDocumentRequestSchema.Type;

export const AWSDocumentRequestSchema = Schema.Struct({
  DocumentFormat: Schema.optionalKey(ResourceInputAlternatives),
  Requires: Schema.optionalKey(ResourceInputItems),
  Content: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description:
      "The content for the Systems Manager document in JSON, YAML or String format.",
  }),
  TargetType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify a target type to define the kinds of resources the document can run on.",
    }).check(resourcePattern_4),
  ),
  DocumentType: Schema.optionalKey(ResourceInputAlternatives_1),
  VersionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional field specifying the version of the artifact you are creating with the document. This value is unique across all versions of a document, and cannot be changed.",
    }).check(resourcePattern_5),
  ),
  UpdateMethod: Schema.optionalKey(ResourceInputAlternatives_2),
  Attachments: Schema.optionalKey(ResourceInputItems_1),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "A name for the Systems Manager document.",
    }).check(resourcePattern_6),
  ),
});

export const AWSDocumentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("document"),
});

/**
 * The AWSDocumentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDocumentResource<
  Props = AWSDocumentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ssm";
  readonly resource: "document";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ssm",
        resource: "document",
      },
    });
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSDocumentOutputs>["Name"] {
    const value: Required<AWSDocumentOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSDocumentOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSDocumentOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDocumentOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDocumentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDocumentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDocumentResource<Props> {
  const resource: AWSDocumentResource<Props> = new AWSDocumentResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSDocument = Effect.fn("AWSDocument")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDocumentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDocumentPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSDocumentResourceTypeSchema, {
    propsSchema: AWSDocumentPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDocumentRequestSchema,
    outputsSchema: AWSDocumentOutputsSchema,
    props,
  });
  const resource: AWSDocumentResource = createAWSDocumentDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
