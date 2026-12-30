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
  new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^\\$\\{(\\w+.)+\\w+\\}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\\/fsap|file-system\\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[^\\x00]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("arn:[a-z-]+:lambda:.*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\- ]*$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^w-([a-z0-9]{17})$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const S3InputFileLocation = Schema.Struct({
  Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the S3 bucket that contains the file.",
    }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_1,
    ),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name assigned to the file when it was created in S3. You use the object key to retrieve the object.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  ),
}).annotate({
  description: "Specifies the details for a S3 file.",
  identifier: "S3InputFileLocation",
});

const S3FileLocation = Schema.Struct({
  S3FileLocation: Schema.optionalKey(S3InputFileLocation),
}).annotate({
  description:
    "Specifies the location for the file being copied. Only applicable for the Copy type of workflow steps.",
  identifier: "S3FileLocation",
});

const ResourceInputProperties = Schema.Struct({
  DestinationFileLocation: Schema.optionalKey(S3FileLocation),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the step, used as an identifier.",
    }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
  ),
  OverwriteExisting: Schema.optionalKey(
    Schema.Literals(["TRUE", "FALSE"]).annotate({
      description:
        "A flag that indicates whether or not to overwrite an existing file of the same name. The default is FALSE.",
    }),
  ),
  SourceFileLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies which file to use as input to the workflow step.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
}).annotate({ description: "Details for a step that performs a file copy." });

const EfsInputFileLocation = Schema.Struct({
  FileSystemId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies the EFS filesystem that contains the file.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name assigned to the file when it was created in EFS. You use the object path to retrieve the object.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(65536),
      resourcePattern_6,
    ),
  ),
}).annotate({
  description: "Specifies the details for an EFS file.",
  identifier: "EfsInputFileLocation",
});

const InputFileLocation = Schema.Struct({
  S3FileLocation: Schema.optionalKey(S3InputFileLocation),
  EfsFileLocation: Schema.optionalKey(EfsInputFileLocation),
}).annotate({
  description:
    "Specifies the location for the file being decrypted. Only applicable for the Decrypt type of workflow steps.",
  identifier: "InputFileLocation",
});

const ResourceInputProperties_1 = Schema.Struct({
  DestinationFileLocation: InputFileLocation,
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the step, used as an identifier.",
    }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
  ),
  Type: Schema.Literal("PGP").annotate({
    description: "Specifies which encryption method to use.",
  }),
  OverwriteExisting: Schema.optionalKey(
    Schema.Literals(["TRUE", "FALSE"]).annotate({
      description:
        "A flag that indicates whether or not to overwrite an existing file of the same name. The default is FALSE.",
    }),
  ),
  SourceFileLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies which file to use as input to the workflow step.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
}).annotate({
  description: "Details for a step that performs a file decryption.",
});

const ResourceInputProperties_2 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the step, used as an identifier.",
    }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
  ),
  SourceFileLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies which file to use as input to the workflow step.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
}).annotate({ description: "Details for a step that deletes the file." });

const S3Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The name assigned to the tag that you create.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value that corresponds to the key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Specifies the key-value pair that are assigned to a file during the execution of a Tagging step.",
  identifier: "S3Tag",
});

const ResourceInputProperties_3 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the step, used as an identifier.",
    }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(S3Tag)
      .annotate({
        description: "Array that contains from 1 to 10 key/value pairs.",
      })
      .check(Schema.isMaxLength(10), Schema.isUnique()),
  ),
  SourceFileLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies which file to use as input to the workflow step.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
}).annotate({
  description: "Details for a step that creates one or more tags.",
});

const ResourceInputAlternatives = Schema.Literals([
  "COPY",
  "CUSTOM",
  "DECRYPT",
  "DELETE",
  "TAG",
]);

const WorkflowStep = Schema.Struct({
  CopyStepDetails: Schema.optionalKey(ResourceInputProperties),
  CustomStepDetails: Schema.optionalKey(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The name of the step, used as an identifier.",
        }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
      ),
      Target: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("lambda"),
                resource: Schema.Literal("function"),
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
              "The ARN for the lambda function that is being called.",
          }).check(Schema.isMaxCodePoints(170), resourcePattern_7),
        ]),
      ),
      TimeoutSeconds: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Timeout, in seconds, for the step.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1800),
        ),
      ),
      SourceFileLocation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Specifies which file to use as input to the workflow step.",
        }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
      ),
    }).annotate({
      description: "Details for a step that invokes a lambda function.",
    }),
  ),
  DecryptStepDetails: Schema.optionalKey(ResourceInputProperties_1),
  DeleteStepDetails: Schema.optionalKey(ResourceInputProperties_2),
  TagStepDetails: Schema.optionalKey(ResourceInputProperties_3),
  Type: Schema.optionalKey(ResourceInputAlternatives),
}).annotate({
  description: "The basic building block of a workflow.",
  identifier: "WorkflowStep",
});

const WorkflowStep_1 = Schema.Struct({
  CopyStepDetails: Schema.optionalKey(ResourceInputProperties),
  CustomStepDetails: Schema.optionalKey(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The name of the step, used as an identifier.",
        }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
      ),
      Target: Schema.optionalKey(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("lambda"),
                resource: Schema.Literal("function"),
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
              "The ARN for the lambda function that is being called.",
          }).check(Schema.isMaxCodePoints(170), resourcePattern_7),
        ]),
      ),
      TimeoutSeconds: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Timeout, in seconds, for the step.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1800),
        ),
      ),
      SourceFileLocation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Specifies which file to use as input to the workflow step.",
        }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
      ),
    }).annotate({
      description: "Details for a step that invokes a lambda function.",
    }),
  ),
  DecryptStepDetails: Schema.optionalKey(ResourceInputProperties_1),
  DeleteStepDetails: Schema.optionalKey(ResourceInputProperties_2),
  TagStepDetails: Schema.optionalKey(ResourceInputProperties_3),
  Type: Schema.optionalKey(ResourceInputAlternatives),
}).annotate({
  description: "The basic building block of a workflow.",
  identifier: "WorkflowStep_1",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The name assigned to the tag that you create.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "Contains one or more values that you assigned to the key name you create.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "Creates a key-value pair for a specific resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const WorkflowStep_2 = Schema.Struct({
  CopyStepDetails: Schema.optionalKey(ResourceInputProperties),
  CustomStepDetails: Schema.optionalKey(
    Schema.Struct({
      Name: Schema.optionalKey(
        Schema.String.annotate({
          description: "The name of the step, used as an identifier.",
        }).check(Schema.isMaxCodePoints(30), resourcePattern_3),
      ),
      Target: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ARN for the lambda function that is being called.",
        }).check(Schema.isMaxCodePoints(170), resourcePattern_7),
      ),
      TimeoutSeconds: Schema.optionalKey(
        Schema.Number.annotate({
          description: "Timeout, in seconds, for the step.",
        }).check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(1800),
        ),
      ),
      SourceFileLocation: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Specifies which file to use as input to the workflow step.",
        }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
      ),
    }).annotate({
      description: "Details for a step that invokes a lambda function.",
    }),
  ),
  DecryptStepDetails: Schema.optionalKey(ResourceInputProperties_1),
  DeleteStepDetails: Schema.optionalKey(ResourceInputProperties_2),
  TagStepDetails: Schema.optionalKey(ResourceInputProperties_3),
  Type: Schema.optionalKey(ResourceInputAlternatives),
}).annotate({
  description: "The basic building block of a workflow.",
  identifier: "WorkflowStep_2",
});

export type AWSWorkflowProps = typeof AWSWorkflowPropsSchema.Type;

export const AWSWorkflowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "transfer",
  resource: "workflow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Steps"], ["OnExceptionSteps"], ["Description"]],
  },
  primaryIdentifier: ["/properties/WorkflowId"],
});

export const AWSWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    OnExceptionSteps: Schema.optionalKey(
      Schema.Array(WorkflowStep)
        .annotate({
          description:
            "Specifies the steps (actions) to take if any errors are encountered during execution of the workflow.",
        })
        .check(Schema.isMaxLength(8), Schema.isUnique()),
    ),
    Steps: Schema.Array(WorkflowStep_1)
      .annotate({
        description:
          "Specifies the details for the steps that are in the specified workflow.",
      })
      .check(Schema.isMaxLength(8), Schema.isUnique()),
    Tags: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A textual description for the workflow.",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_8),
    ),
  }),
  AWSWorkflowResourceSchema,
);

export type AWSWorkflowOutputs = typeof AWSWorkflowOutputsSchema.Type;

export const AWSWorkflowOutputsSchema = Schema.Struct({
  WorkflowId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the workflow.",
    }).check(
      Schema.isMinCodePoints(19),
      Schema.isMaxCodePoints(19),
      resourcePattern_9,
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the unique Amazon Resource Name (ARN) for the workflow.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_10,
    ),
  ),
});

export type AWSWorkflowRequest = typeof AWSWorkflowRequestSchema.Type;

export const AWSWorkflowRequestSchema = Schema.Struct({
  OnExceptionSteps: Schema.optionalKey(
    Schema.Array(WorkflowStep_2)
      .annotate({
        description:
          "Specifies the steps (actions) to take if any errors are encountered during execution of the workflow.",
      })
      .check(Schema.isMaxLength(8), Schema.isUnique()),
  ),
  Steps: Schema.Array(WorkflowStep_2)
    .annotate({
      description:
        "Specifies the details for the steps that are in the specified workflow.",
    })
    .check(Schema.isMaxLength(8), Schema.isUnique()),
  Tags: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A textual description for the workflow.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_8),
  ),
});

/**
 * The AWSWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("workflow"),
});

/**
 * The AWSWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowResource<
  Props = AWSWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkflowId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowId() {
    return this.readOutput(
      "WorkflowId",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.WorkflowId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowResource(fields);
}

/**
 * The AWSWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflow = Effect.fn("AWSWorkflow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkflowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkflowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkflowResourceTypeSchema,
    {
      propsSchema: AWSWorkflowPropsSchema,
      requestSchema: AWSWorkflowRequestSchema,
      outputsSchema: AWSWorkflowOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkflowResource = createAWSWorkflowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
