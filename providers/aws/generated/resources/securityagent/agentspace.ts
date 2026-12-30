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

const VpcConfig = Schema.Struct({
  VpcArn: Schema.optionalKey(
    Schema.String.annotate({ description: "ARN of the customer VPC" }),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "List of security group ARNs in the customer VPC",
    }),
  ),
  SubnetArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "List of subnet ARNs in the customer VPC",
    }),
  ),
}).annotate({
  description:
    "Customer VPC configuration that the security testing environment accesses",
  identifier: "VpcConfig",
});

const AWSResources = Schema.Struct({
  Vpcs: Schema.optionalKey(
    Schema.Array(VpcConfig).annotate({ description: "VPC configurations" }),
  ),
  LogGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "CloudWatch log group ARNs",
    }),
  ),
  S3Buckets: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "S3 bucket ARNs" }),
  ),
  SecretArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "SecretsManager secret ARNs used to store tester credentials for pentests",
    }),
  ),
  LambdaFunctionArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Lambda function ARNs used to retrieve tester credentials for pentests",
    }),
  ),
  IamRoles: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: "IAM role ARNs" }),
  ),
}).annotate({
  description: "AWS resource configuration",
  identifier: "AWSResources",
});

const CodeReviewSettings = Schema.Struct({
  ControlsScanning: Schema.Boolean.annotate({
    description: "Whether Controls are utilized for code review analysis",
  }),
  GeneralPurposeScanning: Schema.Boolean.annotate({
    description:
      "Whether general purpose analysis is performed for code review",
  }),
}).annotate({
  description: "Details of code review settings",
  identifier: "CodeReviewSettings",
});

const GitHubRepositoryResource = Schema.Struct({
  Name: Schema.String.annotate({ description: "GitHub repository name" }),
  Owner: Schema.String.annotate({
    description: "GitHub repository owner (user or organization)",
  }),
}).annotate({
  description: "GitHub repository details",
  identifier: "GitHubRepositoryResource",
});

const GitHubCapabilitiesResource = Schema.Struct({
  LeaveComments: Schema.Boolean.annotate({
    description: "Enables Code Review in the repository",
  }),
  RemediateCode: Schema.Boolean.annotate({
    description: "Enables creation of pull requests with automated fixes",
  }),
}).annotate({
  description: "GitHub repository capabilities",
  identifier: "GitHubCapabilitiesResource",
});

const GitLabRepositoryResource = Schema.Struct({
  Name: Schema.String.annotate({ description: "GitLab project name" }),
  Namespace: Schema.String.annotate({
    description: "GitLab project namespace (user, group, or subgroup path)",
  }),
}).annotate({
  description: "GitLab repository details",
  identifier: "GitLabRepositoryResource",
});

const GitLabCapabilitiesResource = Schema.Struct({
  LeaveComments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables Code Review in the repository",
    }),
  ),
  RemediateCode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables creation of merge requests with automated fixes",
    }),
  ),
}).annotate({
  description: "GitLab repository capabilities",
  identifier: "GitLabCapabilitiesResource",
});

const BitbucketRepositoryResource = Schema.Struct({
  Name: Schema.String.annotate({ description: "Bitbucket repository name" }),
  Workspace: Schema.String.annotate({
    description: "Bitbucket workspace slug owning the repository",
  }),
}).annotate({
  description: "Bitbucket repository details",
  identifier: "BitbucketRepositoryResource",
});

const BitbucketCapabilitiesResource = Schema.Struct({
  LeaveComments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables Code Review in the repository",
    }),
  ),
  RemediateCode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables creation of pull requests with automated fixes",
    }),
  ),
}).annotate({
  description: "Bitbucket repository capabilities",
  identifier: "BitbucketCapabilitiesResource",
});

const ConfluenceDocumentResource = Schema.Struct({
  Name: Schema.String.annotate({
    description: "Customer-supplied logical name for the Confluence document",
  }),
  SpaceKey: Schema.String.annotate({
    description: "Confluence space key containing the document",
  }),
  PageId: Schema.String.annotate({ description: "Confluence page identifier" }),
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Read-only human-readable title of the page, populated from service-side metadata",
    }),
  ),
  SpaceTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Read-only human-readable title of the containing space, populated from service-side metadata",
    }),
  ),
}).annotate({
  description: "Confluence document details",
  identifier: "ConfluenceDocumentResource",
});

const ConfluenceCapabilitiesResource = Schema.Struct({
  FetchDocument: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Enables read access to the document content",
    }),
  ),
  CreateDocument: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables creation of new Confluence documents in the same space",
    }),
  ),
  UpdateDocument: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Enables updates to the document" }),
  ),
}).annotate({
  description: "Confluence document capabilities",
  identifier: "ConfluenceCapabilitiesResource",
});

const ProviderResource = Schema.Union(
  [
    Schema.Struct({
      GitHubRepository: GitHubRepositoryResource,
      GitHubCapabilities: GitHubCapabilitiesResource,
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: GitHubRepositoryResource,
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: GitLabCapabilitiesResource,
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: GitHubRepositoryResource,
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: BitbucketCapabilitiesResource,
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: GitHubRepositoryResource,
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: ConfluenceCapabilitiesResource,
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: GitHubCapabilitiesResource,
      GitLabRepository: GitLabRepositoryResource,
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: GitLabRepositoryResource,
      GitLabCapabilities: GitLabCapabilitiesResource,
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: GitLabRepositoryResource,
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: BitbucketCapabilitiesResource,
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: GitLabRepositoryResource,
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: ConfluenceCapabilitiesResource,
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: GitHubCapabilitiesResource,
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: BitbucketRepositoryResource,
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: GitLabCapabilitiesResource,
      BitbucketRepository: BitbucketRepositoryResource,
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: BitbucketRepositoryResource,
      BitbucketCapabilities: BitbucketCapabilitiesResource,
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: BitbucketRepositoryResource,
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: Schema.optionalKey(ConfluenceDocumentResource),
      ConfluenceCapabilities: ConfluenceCapabilitiesResource,
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: GitHubCapabilitiesResource,
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: ConfluenceDocumentResource,
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: GitLabCapabilitiesResource,
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: ConfluenceDocumentResource,
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: BitbucketCapabilitiesResource,
      ConfluenceDocument: ConfluenceDocumentResource,
      ConfluenceCapabilities: Schema.optionalKey(
        ConfluenceCapabilitiesResource,
      ),
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
    Schema.Struct({
      GitHubRepository: Schema.optionalKey(GitHubRepositoryResource),
      GitHubCapabilities: Schema.optionalKey(GitHubCapabilitiesResource),
      GitLabRepository: Schema.optionalKey(GitLabRepositoryResource),
      GitLabCapabilities: Schema.optionalKey(GitLabCapabilitiesResource),
      BitbucketRepository: Schema.optionalKey(BitbucketRepositoryResource),
      BitbucketCapabilities: Schema.optionalKey(BitbucketCapabilitiesResource),
      ConfluenceDocument: ConfluenceDocumentResource,
      ConfluenceCapabilities: ConfluenceCapabilitiesResource,
    }).annotate({
      description:
        "Selected Resource (eg: Code Repository, Document) from an Integration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ProviderResource" });

const IntegratedResource = Schema.Struct({
  Integration: Schema.String.annotate({
    description: "Unique identifier of the Provider Integration",
  }),
  ProviderResources: Schema.Array(ProviderResource).annotate({
    description: "List of selected Resources from the Integration",
  }),
}).annotate({
  description: "Integrated Resource details",
  identifier: "IntegratedResource",
});

const IntegratedResources = Schema.Array(IntegratedResource).annotate({
  description: "Integrated Resources configuration",
  identifier: "IntegratedResources",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The value for the tag" }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the agent space" }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the agent space" }),
  ),
  AwsResources: Schema.optionalKey(AWSResources),
  CodeReviewSettings: Schema.optionalKey(CodeReviewSettings),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier of the KMS key used to encrypt data. Can be a key ID, key ARN, alias name, or alias ARN. If not specified, an AWS managed key is used.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  IntegratedResources: Schema.optionalKey(IntegratedResources),
  TargetDomainIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "List of target domain identifiers registered with the agent space",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "Tags for the agent space" }),
  ),
});

export type AWSAgentSpaceProps = typeof AWSAgentSpacePropsSchema.Type;

export const AWSAgentSpaceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securityagent",
  resource: "agentspace",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["KmsKeyId"]],
  },
  primaryIdentifier: ["/properties/AgentSpaceId"],
});

export const AWSAgentSpacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAgentSpaceResourceSchema,
);

export type AWSAgentSpaceOutputs = typeof AWSAgentSpaceOutputsSchema.Type;

export const AWSAgentSpaceOutputsSchema = Schema.Struct({
  AgentSpaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Unique identifier of the agent space",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the agent space was created",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp when the agent space was last updated",
      format: "date-time",
    }),
  ),
});

export type AWSAgentSpaceRequest = typeof AWSAgentSpaceRequestSchema.Type;

export const AWSAgentSpaceRequestSchema = ResourceInputProperties;

/**
 * The AWSAgentSpaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgentSpaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityagent"),
  resource: Schema.tag("agentspace"),
});

/**
 * The AWSAgentSpaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgentSpaceResource<
  Props = AWSAgentSpaceProps,
> extends ResourceDeclaration<
  typeof AWSAgentSpaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The AgentSpaceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentSpaceId() {
    return this.readOutput(
      "AgentSpaceId",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.AgentSpaceId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAgentSpaceOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgentSpaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAgentSpaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgentSpaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgentSpaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAgentSpaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgentSpaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgentSpaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgentSpaceResource(fields);
}

/**
 * The AWSAgentSpace function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgentSpace = Effect.fn("AWSAgentSpace")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgentSpaceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgentSpacePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAgentSpaceResourceTypeSchema,
    {
      propsSchema: AWSAgentSpacePropsSchema,
      requestSchema: AWSAgentSpaceRequestSchema,
      outputsSchema: AWSAgentSpaceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAgentSpaceResource = createAWSAgentSpaceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
