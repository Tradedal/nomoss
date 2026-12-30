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
  new globalThis.RegExp("arn:aws(-[\\w]+)*:iam::[0-9]{12}:role\\/.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:codepipeline:[a-z0-9-]+:[0-9]{12}:.+",
    "u",
  ),
);

const EncryptionKey = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of encryption key, such as an AWS KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
  }),
  Id: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ID used to identify the key. For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.",
    }),
  ]),
}).annotate({
  description:
    "Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key",
  identifier: "EncryptionKey",
});

const ArtifactStore = Schema.Struct({
  Type: Schema.Literal("S3").annotate({
    description: "The type of the artifact store, such as S3.",
  }),
  EncryptionKey: Schema.optionalKey(EncryptionKey),
  Location: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.",
    }),
  ]),
}).annotate({
  description: "The S3 bucket where artifacts for the pipeline are stored.",
  identifier: "ArtifactStore",
});

const ArtifactStoreMap = Schema.Struct({
  ArtifactStore: ArtifactStore,
  Region: Schema.String.annotate({
    description: "The action declaration's AWS Region, such as us-east-1.",
  }),
}).annotate({
  description:
    "A mapping of artifactStore objects and their corresponding AWS Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.",
  identifier: "ArtifactStoreMap",
});

const StageTransition = Schema.Struct({
  StageName: Schema.String.annotate({
    description:
      "The name of the stage where you want to disable the inbound or outbound transition of artifacts.",
  }),
  Reason: Schema.String.annotate({
    description:
      "The reason given to the user that a stage is disabled, such as waiting for manual approval or manual tests. This message is displayed in the pipeline console UI.",
  }),
}).annotate({
  description:
    "The name of the pipeline in which you want to disable the flow of artifacts from one stage to another.",
  identifier: "StageTransition",
});

const ResourceInputItems = Schema.Array(StageTransition)
  .annotate({
    description: "Represents the input of a DisableStageTransition action.",
  })
  .check(Schema.isUnique());

const BlockerDeclaration = Schema.Struct({
  Name: Schema.String.annotate({ description: "Reserved for future use." }),
  Type: Schema.Literal("Schedule").annotate({
    description: "Reserved for future use.",
  }),
}).annotate({
  description: "Reserved for future use.",
  identifier: "BlockerDeclaration",
});

const ResourceInputItems_1 = Schema.Array(BlockerDeclaration).check(
  Schema.isUnique(),
);

const ActionTypeId = Schema.Struct({
  Owner: Schema.String.annotate({
    description:
      "The creator of the action being called. There are three valid values for the Owner field in the action category section within your pipeline structure: AWS, ThirdParty, and Custom.",
  }),
  Category: Schema.Literals([
    "Source",
    "Build",
    "Test",
    "Deploy",
    "Invoke",
    "Approval",
    "Compute",
  ]).annotate({
    description:
      "A category defines what kind of action can be taken in the stage, and constrains the provider type for the action. Valid categories are limited to one of the values below.",
  }),
  Version: Schema.String.annotate({
    description: "A string that describes the action version.",
  }),
  Provider: Schema.String.annotate({
    description:
      "The provider of the service being called by the action. Valid providers are determined by the action category. For example, an action in the Deploy category type might have a provider of CodeDeploy, which would be specified as CodeDeploy.",
  }),
}).annotate({
  description: "Represents information about an action type.",
  identifier: "ActionTypeId",
});

const InputArtifact = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      'The name of the artifact to be worked on (for example, "My App").',
  }),
}).annotate({
  description:
    "Represents information about an artifact to be worked on, such as a test or build artifact.",
  identifier: "InputArtifact",
});

const ResourceInputItems_2 = Schema.Array(InputArtifact).check(
  Schema.isUnique(),
);

const OutputArtifact = Schema.Struct({
  Name: Schema.String.annotate({
    description: 'The name of the output of an artifact, such as "My App".',
  }),
  Files: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The files that you want to associate with the output artifact that will be exported from the compute action.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "Represents information about the output of an action.",
  identifier: "OutputArtifact",
});

const ResourceInputItems_3 = Schema.Array(OutputArtifact).check(
  Schema.isUnique(),
);

const ResourceInputItems_4 = Schema.Array(Schema.String).annotate({
  description:
    "The shell commands to run with your compute action in CodePipeline.",
});

const ResourceInputItems_5 = Schema.Array(Schema.String)
  .annotate({
    description:
      "The list of variables that are to be exported from the compute action.",
  })
  .check(Schema.isUnique());

const EnvironmentVariable = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the environment variable.",
  }),
  Value: Schema.String.annotate({
    description: "The value of the environment variable.",
  }),
  Type: Schema.optionalKey(
    Schema.Literals(["PLAINTEXT", "SECRETS_MANAGER"]).annotate({
      description: "The type of the environment variable.",
    }),
  ),
}).annotate({
  description:
    "Represents information about the environment variable of an action.",
  identifier: "EnvironmentVariable",
});

const ResourceInputItems_6 = Schema.Array(EnvironmentVariable)
  .annotate({
    description:
      "The list of environment variables that are input to a compute based action.",
  })
  .check(Schema.isUnique());

const ActionDeclaration = Schema.Struct({
  ActionTypeId: ActionTypeId,
  Configuration: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The action's configuration. These are key-value pairs that specify input values for an action.",
    }),
  ),
  InputArtifacts: Schema.optionalKey(ResourceInputItems_2),
  OutputArtifacts: Schema.optionalKey(ResourceInputItems_3),
  Commands: Schema.optionalKey(ResourceInputItems_4),
  OutputVariables: Schema.optionalKey(ResourceInputItems_5),
  EnvironmentVariables: Schema.optionalKey(ResourceInputItems_6),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description: "The action declaration's AWS Region, such as us-east-1.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.",
    }),
  ),
  RoleArn: Schema.optionalKey(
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
          "The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline.",
      }).check(resourcePattern_1),
    ]),
  ),
  RunOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The order in which actions are run.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.String.annotate({
    description: "The action declaration's name.",
  }),
  TimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A timeout duration in minutes that can be applied against the ActionType’s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Represents information about an action declaration.",
  identifier: "ActionDeclaration",
});

const ResourceInputAlternatives = Schema.Literals([
  "ROLLBACK",
  "RETRY",
]).annotate({
  description:
    "The specified result for when the failure conditions are met, such as rolling back the stage",
});

const ResourceInputProperties = Schema.Struct({
  RetryMode: Schema.optionalKey(
    Schema.Literals(["ALL_ACTIONS", "FAILED_ACTIONS"]).annotate({
      description:
        "The specified retry mode type for the given stage. FAILED_ACTIONS will retry only the failed actions. ALL_ACTIONS will retry both failed and successful",
    }),
  ),
}).annotate({
  description:
    "The configuration that specifies the retry configuration for a stage",
});

const RuleTypeId = Schema.Struct({
  Owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The creator of the rule being called. Only AWS is supported.",
    }),
  ),
  Category: Schema.optionalKey(
    Schema.String.annotate({
      description: "A category for the provider type for the rule.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description: "A string that describes the rule version.",
    }),
  ),
  Provider: Schema.optionalKey(
    Schema.String.annotate({
      description: "The provider of the service being called by the rule.",
    }),
  ),
}).annotate({
  description: "Represents information about a rule type.",
  identifier: "RuleTypeId",
});

const ResourceInputItems_7 = Schema.Array(Schema.String).annotate({
  description:
    "The shell commands to run with your compute action in CodePipeline.",
});

const ResourceInputItems_8 = Schema.Array(InputArtifact).check(
  Schema.isUnique(),
);

const RuleDeclaration = Schema.Struct({
  RuleTypeId: Schema.optionalKey(RuleTypeId),
  Configuration: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The rule's configuration. These are key-value pairs that specify input values for a rule.",
    }),
  ),
  Commands: Schema.optionalKey(ResourceInputItems_7),
  InputArtifacts: Schema.optionalKey(ResourceInputItems_8),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description: "The rule declaration's AWS Region, such as us-east-1.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM service role that performs the declared rule. This is assumed through the roleArn for the pipeline.",
    }).check(resourcePattern_1),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The rule declaration's name." }),
  ),
}).annotate({
  description: "Represents information about condition.",
  identifier: "RuleDeclaration",
});

const Condition = Schema.Struct({
  Result: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The specified result for when the failure conditions are met, such as rolling back the stage",
    }),
  ),
  Rules: Schema.optionalKey(
    Schema.Array(RuleDeclaration).check(Schema.isUnique()),
  ),
}).annotate({
  description: "Represents information about condition.",
  identifier: "Condition",
});

const FailureConditions = Schema.Struct({
  Result: Schema.optionalKey(ResourceInputAlternatives),
  RetryConfiguration: Schema.optionalKey(ResourceInputProperties),
  Conditions: Schema.optionalKey(
    Schema.Array(Condition).check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration that specifies the result, such as rollback, to occur upon stage failure",
  identifier: "FailureConditions",
});

const SuccessConditions = Schema.Struct({
  Conditions: Schema.optionalKey(
    Schema.Array(Condition).check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration that specifies the result, such as rollback, to occur upon stage failure",
  identifier: "SuccessConditions",
});

const BeforeEntryConditions = Schema.Struct({
  Conditions: Schema.optionalKey(
    Schema.Array(Condition).check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration that specifies the rules to run before stage starts.",
  identifier: "BeforeEntryConditions",
});

const StageDeclaration = Schema.Struct({
  Blockers: Schema.optionalKey(ResourceInputItems_1),
  Actions: Schema.Array(ActionDeclaration).check(Schema.isUnique()),
  Name: Schema.String.annotate({ description: "The name of the stage." }),
  OnFailure: Schema.optionalKey(FailureConditions),
  OnSuccess: Schema.optionalKey(SuccessConditions),
  BeforeEntry: Schema.optionalKey(BeforeEntryConditions),
}).annotate({
  description: "Represents information about a stage and its definition.",
  identifier: "StageDeclaration",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "QUEUED",
  "SUPERSEDED",
  "PARALLEL",
]).annotate({
  description:
    "The method that the pipeline will use to handle multiple executions. The default mode is SUPERSEDED.",
});

const GitFilePathFilterCriteria = Schema.Struct({
  Includes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of patterns of Git repository file paths that, when a commit is pushed, are to be included as criteria that starts the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
  Excludes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of patterns of Git repository file paths that, when a commit is pushed, are to be excluded from starting the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The Git repository file paths specified as filter criteria to start the pipeline.",
  identifier: "GitFilePathFilterCriteria",
});

const GitBranchFilterCriteria = Schema.Struct({
  Includes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of patterns of Git branches that, when a commit is pushed, are to be included as criteria that starts the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
  Excludes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of patterns of Git branches that, when a commit is pushed, are to be excluded from starting the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The Git repository branches specified as filter criteria to start the pipeline.",
  identifier: "GitBranchFilterCriteria",
});

const GitTagFilterCriteria = Schema.Struct({
  Includes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of patterns of Git tags that, when pushed, are to be included as criteria that starts the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
  Excludes: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The list of patterns of Git tags that, when pushed, are to be excluded from starting the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The Git tags specified as filter criteria for whether a Git tag repository event will start the pipeline.",
  identifier: "GitTagFilterCriteria",
});

const GitPushFilter = Schema.Struct({
  FilePaths: Schema.optionalKey(GitFilePathFilterCriteria),
  Branches: Schema.optionalKey(GitBranchFilterCriteria),
  Tags: Schema.optionalKey(GitTagFilterCriteria),
}).annotate({
  description:
    "The event criteria that specify when a specified repository event will start the pipeline for the specified trigger configuration, such as the lists of Git tags to include and exclude.",
  identifier: "GitPushFilter",
});

const GitPullRequestFilter = Schema.Struct({
  FilePaths: Schema.optionalKey(GitFilePathFilterCriteria),
  Events: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "The field that specifies which pull request events to filter on (opened, updated, closed) for the trigger configuration.",
      })
      .check(Schema.isUnique()),
  ),
  Branches: Schema.optionalKey(GitBranchFilterCriteria),
}).annotate({
  description:
    "The event criteria for the pull request trigger configuration, such as the lists of branches or file paths to include and exclude.",
  identifier: "GitPullRequestFilter",
});

const GitConfiguration = Schema.Struct({
  Push: Schema.optionalKey(
    Schema.Array(GitPushFilter)
      .annotate({
        description:
          "The field where the repository event that will start the pipeline, such as pushing Git tags, is specified with details.",
      })
      .check(Schema.isUnique()),
  ),
  SourceActionName: Schema.String.annotate({
    description:
      "The name of the pipeline source action where the trigger configuration, such as Git tags, is specified. The trigger configuration will start the pipeline upon the specified change only.",
  }),
  PullRequest: Schema.optionalKey(
    Schema.Array(GitPullRequestFilter)
      .annotate({
        description:
          "The field where the repository event that will start the pipeline is specified as pull requests.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description: "A type of trigger configuration for Git-based source actions.",
  identifier: "GitConfiguration",
});

const PipelineTriggerDeclaration = Schema.Struct({
  GitConfiguration: Schema.optionalKey(GitConfiguration),
  ProviderType: Schema.Literal("CodeStarSourceConnection").annotate({
    description:
      "The source provider for the event, such as connections configured for a repository with Git tags, for the specified trigger configuration.",
  }),
}).annotate({
  description:
    "Represents information about the specified trigger configuration, such as the filter criteria and the source stage for the action that contains the trigger.",
  identifier: "PipelineTriggerDeclaration",
});

const ResourceInputItems_9 = Schema.Array(PipelineTriggerDeclaration)
  .annotate({
    description:
      "The trigger configuration specifying a type of event, such as Git tags, that starts the pipeline.",
  })
  .check(Schema.isUnique());

const VariableDeclaration = Schema.Struct({
  DefaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: "The value of a pipeline-level variable.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of a pipeline-level variable. It's used to add additional context about the variable, and not being used at time when pipeline executes.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "The name of a pipeline-level variable.",
  }),
}).annotate({
  description: "A variable declared at the pipeline level.",
  identifier: "VariableDeclaration",
});

const ResourceInputItems_10 = Schema.Array(VariableDeclaration)
  .annotate({
    description:
      "A list that defines the pipeline variables for a pipeline resource. Variable names can have alphanumeric and underscore characters, and the values must match [A-Za-z0-9@\\-_]+.",
  })
  .check(Schema.isUnique());

const EncryptionKey_1 = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of encryption key, such as an AWS KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
  }),
  Id: Schema.Union([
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
              source: ["Arn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The ID used to identify the key. For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.",
    }),
  ]),
}).annotate({
  description:
    "Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key",
  identifier: "EncryptionKey_1",
});

const ArtifactStore_1 = Schema.Struct({
  Type: Schema.Literal("S3").annotate({
    description: "The type of the artifact store, such as S3.",
  }),
  EncryptionKey: Schema.optionalKey(EncryptionKey_1),
  Location: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("s3"),
          resource: Schema.Literal("bucket"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BucketName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description:
        "The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.",
    }),
  ]),
}).annotate({
  description: "The S3 bucket where artifacts for the pipeline are stored.",
  identifier: "ArtifactStore_1",
});

const ResourceInputAlternatives_2 = Schema.Literals(["V1", "V2"]).annotate({
  description:
    "CodePipeline provides the following pipeline types, which differ in characteristics and price, so that you can tailor your pipeline features and cost to the needs of your applications.",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag's value." }),
  Key: Schema.String.annotate({ description: "The tag's key." }),
}).annotate({
  description: "A tag is a key-value pair that is used to manage the resource.",
  identifier: "Tag",
});

const ResourceInputItems_11 = Schema.Array(Tag).annotate({
  description: "Specifies the tags applied to the pipeline.",
});

const EncryptionKey_2 = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of encryption key, such as an AWS KMS key. When creating or updating a pipeline, the value must be set to 'KMS'.",
  }),
  Id: Schema.String.annotate({
    description:
      "The ID used to identify the key. For an AWS KMS key, you can use the key ID, the key ARN, or the alias ARN.",
  }),
}).annotate({
  description:
    "Represents information about the key used to encrypt data in the artifact store, such as an AWS Key Management Service (AWS KMS) key",
  identifier: "EncryptionKey_2",
});

const ArtifactStore_2 = Schema.Struct({
  Type: Schema.Literal("S3").annotate({
    description: "The type of the artifact store, such as S3.",
  }),
  EncryptionKey: Schema.optionalKey(EncryptionKey_2),
  Location: Schema.String.annotate({
    description:
      "The S3 bucket used for storing the artifacts for a pipeline. You can specify the name of an S3 bucket but not a folder in the bucket. A folder to contain the pipeline artifacts is created for you based on the name of the pipeline. You can use any S3 bucket in the same AWS Region as the pipeline to store your pipeline artifacts.",
  }),
}).annotate({
  description: "The S3 bucket where artifacts for the pipeline are stored.",
  identifier: "ArtifactStore_2",
});

const ArtifactStoreMap_1 = Schema.Struct({
  ArtifactStore: ArtifactStore_2,
  Region: Schema.String.annotate({
    description: "The action declaration's AWS Region, such as us-east-1.",
  }),
}).annotate({
  description:
    "A mapping of artifactStore objects and their corresponding AWS Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.",
  identifier: "ArtifactStoreMap_1",
});

const ActionDeclaration_1 = Schema.Struct({
  ActionTypeId: ActionTypeId,
  Configuration: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The action's configuration. These are key-value pairs that specify input values for an action.",
    }),
  ),
  InputArtifacts: Schema.optionalKey(ResourceInputItems_2),
  OutputArtifacts: Schema.optionalKey(ResourceInputItems_3),
  Commands: Schema.optionalKey(ResourceInputItems_4),
  OutputVariables: Schema.optionalKey(ResourceInputItems_5),
  EnvironmentVariables: Schema.optionalKey(ResourceInputItems_6),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description: "The action declaration's AWS Region, such as us-east-1.",
    }),
  ),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The variable namespace associated with the action. All variables produced as output by this action fall under this namespace.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM service role that performs the declared action. This is assumed through the roleArn for the pipeline.",
    }).check(resourcePattern_1),
  ),
  RunOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The order in which actions are run.",
    }).check(Schema.isInt()),
  ),
  Name: Schema.String.annotate({
    description: "The action declaration's name.",
  }),
  TimeoutInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A timeout duration in minutes that can be applied against the ActionType’s default timeout value specified in Quotas for AWS CodePipeline. This attribute is available only to the manual approval ActionType.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Represents information about an action declaration.",
  identifier: "ActionDeclaration_1",
});

const RuleDeclaration_1 = Schema.Struct({
  RuleTypeId: Schema.optionalKey(RuleTypeId),
  Configuration: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "The rule's configuration. These are key-value pairs that specify input values for a rule.",
    }),
  ),
  Commands: Schema.optionalKey(ResourceInputItems_7),
  InputArtifacts: Schema.optionalKey(ResourceInputItems_8),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description: "The rule declaration's AWS Region, such as us-east-1.",
    }),
  ),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the IAM service role that performs the declared rule. This is assumed through the roleArn for the pipeline.",
    }).check(resourcePattern_1),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The rule declaration's name." }),
  ),
}).annotate({
  description: "Represents information about condition.",
  identifier: "RuleDeclaration_1",
});

const Condition_1 = Schema.Struct({
  Result: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The specified result for when the failure conditions are met, such as rolling back the stage",
    }),
  ),
  Rules: Schema.optionalKey(
    Schema.Array(RuleDeclaration_1).check(Schema.isUnique()),
  ),
}).annotate({
  description: "Represents information about condition.",
  identifier: "Condition_1",
});

const FailureConditions_1 = Schema.Struct({
  Result: Schema.optionalKey(ResourceInputAlternatives),
  RetryConfiguration: Schema.optionalKey(ResourceInputProperties),
  Conditions: Schema.optionalKey(
    Schema.Array(Condition_1).check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration that specifies the result, such as rollback, to occur upon stage failure",
  identifier: "FailureConditions_1",
});

const SuccessConditions_1 = Schema.Struct({
  Conditions: Schema.optionalKey(
    Schema.Array(Condition_1).check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration that specifies the result, such as rollback, to occur upon stage failure",
  identifier: "SuccessConditions_1",
});

const BeforeEntryConditions_1 = Schema.Struct({
  Conditions: Schema.optionalKey(
    Schema.Array(Condition_1).check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration that specifies the rules to run before stage starts.",
  identifier: "BeforeEntryConditions_1",
});

const StageDeclaration_1 = Schema.Struct({
  Blockers: Schema.optionalKey(ResourceInputItems_1),
  Actions: Schema.Array(ActionDeclaration_1).check(Schema.isUnique()),
  Name: Schema.String.annotate({ description: "The name of the stage." }),
  OnFailure: Schema.optionalKey(FailureConditions_1),
  OnSuccess: Schema.optionalKey(SuccessConditions_1),
  BeforeEntry: Schema.optionalKey(BeforeEntryConditions_1),
}).annotate({
  description: "Represents information about a stage and its definition.",
  identifier: "StageDeclaration_1",
});

export type AWSPipelineProps = typeof AWSPipelinePropsSchema.Type;

export const AWSPipelineResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "codepipeline",
  resource: "pipeline",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSPipelinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ArtifactStores: Schema.optionalKey(
      Schema.Array(ArtifactStoreMap)
        .annotate({
          description:
            "A mapping of artifactStore objects and their corresponding AWS Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.",
        })
        .check(Schema.isUnique()),
    ),
    DisableInboundStageTransitions: Schema.optionalKey(ResourceInputItems),
    Stages: Schema.Array(StageDeclaration)
      .annotate({
        description: "Represents information about a stage and its definition.",
      })
      .check(Schema.isUnique()),
    ExecutionMode: Schema.optionalKey(ResourceInputAlternatives_1),
    RestartExecutionOnUpdate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to rerun the CodePipeline pipeline after you update it.",
      }),
    ),
    Triggers: Schema.optionalKey(ResourceInputItems_9),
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
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn",
      }).check(resourcePattern_1),
    ]),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the pipeline." }),
    ),
    Variables: Schema.optionalKey(ResourceInputItems_10),
    ArtifactStore: Schema.optionalKey(ArtifactStore_1),
    PipelineType: Schema.optionalKey(ResourceInputAlternatives_2),
    Tags: Schema.optionalKey(ResourceInputItems_11),
  }),
  AWSPipelineResourceSchema,
);

export type AWSPipelineOutputs = typeof AWSPipelineOutputsSchema.Type;

export const AWSPipelineOutputsSchema = Schema.Struct({
  Version: Schema.optionalKey(
    Schema.String.annotate({ description: "The version of the pipeline." }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the pipeline.",
    }).check(resourcePattern_2),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the pipeline." }),
  ),
});

export type AWSPipelineRequest = typeof AWSPipelineRequestSchema.Type;

export const AWSPipelineRequestSchema = Schema.Struct({
  ArtifactStores: Schema.optionalKey(
    Schema.Array(ArtifactStoreMap_1)
      .annotate({
        description:
          "A mapping of artifactStore objects and their corresponding AWS Regions. There must be an artifact store for the pipeline Region and for each cross-region action in the pipeline.",
      })
      .check(Schema.isUnique()),
  ),
  DisableInboundStageTransitions: Schema.optionalKey(ResourceInputItems),
  Stages: Schema.Array(StageDeclaration_1)
    .annotate({
      description: "Represents information about a stage and its definition.",
    })
    .check(Schema.isUnique()),
  ExecutionMode: Schema.optionalKey(ResourceInputAlternatives_1),
  RestartExecutionOnUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to rerun the CodePipeline pipeline after you update it.",
    }),
  ),
  Triggers: Schema.optionalKey(ResourceInputItems_9),
  RoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) for CodePipeline to use to either perform actions with no actionRoleArn, or to use to assume roles for actions with an actionRoleArn",
  }).check(resourcePattern_1),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the pipeline." }),
  ),
  Variables: Schema.optionalKey(ResourceInputItems_10),
  ArtifactStore: Schema.optionalKey(ArtifactStore_2),
  PipelineType: Schema.optionalKey(ResourceInputAlternatives_2),
  Tags: Schema.optionalKey(ResourceInputItems_11),
});

/**
 * The AWSPipelineResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPipelineResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codepipeline"),
  resource: Schema.tag("pipeline"),
});

/**
 * The AWSPipelineResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPipelineResource<
  Props = AWSPipelineProps,
> extends ResourceDeclaration<
  typeof AWSPipelineResourceTypeSchema.Type,
  Props
> {
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.Version),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPipelineOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPipelineOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPipelineDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPipelineDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPipelineResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPipelineResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPipelineResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPipelineResource(fields);
}

/**
 * The AWSPipeline function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPipeline = Effect.fn("AWSPipeline")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPipelineProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPipelinePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPipelineResourceTypeSchema,
    {
      propsSchema: AWSPipelinePropsSchema,
      requestSchema: AWSPipelineRequestSchema,
      outputsSchema: AWSPipelineOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPipelineResource = createAWSPipelineDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
