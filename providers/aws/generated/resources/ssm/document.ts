// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface DocumentRequires {
  readonly Version?: string;
  readonly Name?: string;
}

const DocumentRequires = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description: "The document version required by the current document.",
    })
      .check(
        Schema.isMaxCodePoints(8).annotate({
          expected: "a string with at most 8 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ([$]LATEST|[$]DEFAULT|^[1-9][0-9]*$)",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the required SSM document. The name can be an Amazon Resource Name (ARN).",
    })
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.:/]{3,200}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.:/]{3,200}$",
        }),
      ),
  ),
}).annotate({ identifier: "DocumentRequires" });

interface AttachmentsSource {
  readonly Values?: ReadonlyArray<string>;
  readonly Key?: "SourceUrl" | "S3FileUrl" | "AttachmentReference";
  readonly Name?: string;
}

const AttachmentsSource = Schema.Struct({
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      ),
    )
      .annotate({
        description:
          "The value of a key-value pair that identifies the location of an attachment to a document. The format for Value depends on the type of key you specify.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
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
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
}).annotate({ identifier: "AttachmentsSource" });

interface Tag {
  readonly Value?: string;
  readonly Key?: string;
}

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value of the tag." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the tag." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
}).annotate({ identifier: "Tag" });

export interface AWSDocumentProps {
  readonly DocumentFormat?: "YAML" | "JSON" | "TEXT";
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly Content:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly TargetType?: string;
  readonly DocumentType?:
    | "ApplicationConfiguration"
    | "ApplicationConfigurationSchema"
    | "Automation"
    | "Automation.ChangeTemplate"
    | "AutoApprovalPolicy"
    | "ChangeCalendar"
    | "CloudFormation"
    | "Command"
    | "DeploymentStrategy"
    | "ManualApprovalPolicy"
    | "Package"
    | "Policy"
    | "ProblemAnalysis"
    | "ProblemAnalysisTemplate"
    | "Session";
  readonly VersionName?: string;
  readonly UpdateMethod?: "Replace" | "NewVersion";
  readonly Attachments?: ReadonlyArray<AttachmentsSource>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Name?: string;
}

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
    DocumentFormat: Schema.optionalKey(
      Schema.Literals(["YAML", "JSON", "TEXT"]).annotate({
        description:
          "Specify the document format for the request. The document format can be either JSON or YAML. JSON is the default format.",
      }),
    ),
    Requires: Schema.optionalKey(
      Schema.Array(DocumentRequires)
        .annotate({
          description:
            "A list of SSM documents required by a document. For example, an ApplicationConfiguration document requires an ApplicationConfigurationSchema document.",
        })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
    ),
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
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\/[\\w\\.\\-:\\/]*$",
        }),
      ),
    ),
    DocumentType: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: "The type of document to create." }),
    ),
    VersionName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An optional field specifying the version of the artifact you are creating with the document. This value is unique across all versions of a document, and cannot be changed.",
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
        }),
      ),
    ),
    UpdateMethod: Schema.optionalKey(
      Schema.Literals(["Replace", "NewVersion"]).annotate({
        description:
          "Update method - when set to 'Replace', the update will replace the existing document; when set to 'NewVersion', the update will create a new version.",
      }),
    ),
    Attachments: Schema.optionalKey(
      Schema.Array(AttachmentsSource)
        .annotate({
          description:
            "A list of key and value pairs that describe attachments to a version of a document.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description:
            "Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment.",
        })
        .check(
          Schema.isMaxLength(1000).annotate({
            expected: "a value with a length of at most 1000",
          }),
        ),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "A name for the Systems Manager document.",
      }).check(
        Schema.isPattern(
          new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
        }),
      ),
    ),
  }),
  AWSDocumentResourceSchema,
);

export interface AWSDocumentOutputs {
  readonly Name?: string;
}

export const AWSDocumentOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "A name for the Systems Manager document.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
});

export interface AWSDocumentRequest {
  readonly DocumentFormat?: "YAML" | "JSON" | "TEXT";
  readonly Requires?: ReadonlyArray<DocumentRequires>;
  readonly Content:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly TargetType?: string;
  readonly DocumentType?:
    | "ApplicationConfiguration"
    | "ApplicationConfigurationSchema"
    | "Automation"
    | "Automation.ChangeTemplate"
    | "AutoApprovalPolicy"
    | "ChangeCalendar"
    | "CloudFormation"
    | "Command"
    | "DeploymentStrategy"
    | "ManualApprovalPolicy"
    | "Package"
    | "Policy"
    | "ProblemAnalysis"
    | "ProblemAnalysisTemplate"
    | "Session";
  readonly VersionName?: string;
  readonly UpdateMethod?: "Replace" | "NewVersion";
  readonly Attachments?: ReadonlyArray<AttachmentsSource>;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly Name?: string;
}

export const AWSDocumentRequestSchema = Schema.Struct({
  DocumentFormat: Schema.optionalKey(
    Schema.Literals(["YAML", "JSON", "TEXT"]).annotate({
      description:
        "Specify the document format for the request. The document format can be either JSON or YAML. JSON is the default format.",
    }),
  ),
  Requires: Schema.optionalKey(
    Schema.Array(DocumentRequires)
      .annotate({
        description:
          "A list of SSM documents required by a document. For example, an ApplicationConfiguration document requires an ApplicationConfigurationSchema document.",
      })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
  ),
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
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("^\\/[\\w\\.\\-:\\/]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^\\/[\\w\\.\\-:\\/]*$",
      }),
    ),
  ),
  DocumentType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "The type of document to create." }),
  ),
  VersionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional field specifying the version of the artifact you are creating with the document. This value is unique across all versions of a document, and cannot be changed.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{1,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{1,128}$",
      }),
    ),
  ),
  UpdateMethod: Schema.optionalKey(
    Schema.Literals(["Replace", "NewVersion"]).annotate({
      description:
        "Update method - when set to 'Replace', the update will replace the existing document; when set to 'NewVersion', the update will create a new version.",
    }),
  ),
  Attachments: Schema.optionalKey(
    Schema.Array(AttachmentsSource)
      .annotate({
        description:
          "A list of key and value pairs that describe attachments to a version of a document.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Optional metadata that you assign to a resource. Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment.",
      })
      .check(
        Schema.isMaxLength(1000).annotate({
          expected: "a value with a length of at most 1000",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "A name for the Systems Manager document.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z0-9_\\-.]{3,128}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-.]{3,128}$",
      }),
    ),
  ),
});

/**
 * The AWSDocumentRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDocumentRelationshipIssues = [];

export const AWSDocumentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ssm"),
  resource: Schema.Literal("document"),
});

/**
 * The AWSDocumentResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSDocument resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDocument = Effect.fn("AWSDocument")(function* (input: {
  logicalId: string;
  props: AWSDocumentProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSDocumentPropsSchema)(input.props);

  yield* declaration.registerEntity(AWSDocumentResourceTypeSchema, {
    propsSchema: AWSDocumentPropsSchema,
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
