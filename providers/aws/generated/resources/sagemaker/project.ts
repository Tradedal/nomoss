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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("(?=.{1,32}$)[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("(?=.{1,1024}$)(https):\\/\\/([^/]+)\\/(.+)", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:project.*",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ProjectName = Schema.String.annotate({
  description: "The name of the project.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "ProjectName",
  }),
);

const ProjectDescription = Schema.String.annotate({
  description: "The description of the project.",
}).check(
  Schema.isMaxCodePoints(1024),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "ProjectDescription",
  }),
);

const ProductId = Schema.String.annotate({
  description: "Service Catalog product identifier.",
}).check(
  Schema.isMaxCodePoints(100),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "ProductId",
  }),
);

const ProvisioningArtifactId = Schema.String.annotate({
  description:
    "The identifier of the provisioning artifact (also known as a version).",
}).check(
  Schema.isMaxCodePoints(100),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "ProvisioningArtifactId",
  }),
);

const PathId = Schema.String.annotate({
  description: "The path identifier of the product.",
}).check(
  Schema.isMaxCodePoints(100),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*$",
    identifier: "PathId",
  }),
);

const ProvisioningParameter = Schema.Struct({
  Key: Schema.String.annotate({ description: "The parameter key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({ description: "The parameter value." }).check(
    Schema.isMaxCodePoints(4096),
    resourcePattern_3,
  ),
}).annotate({
  description: "Information about a parameter used to provision a product.",
  identifier: "ProvisioningParameter",
});

const ProvisionedProductStatusMessage = Schema.String.annotate({
  description: "Provisioned Product Status Message",
  identifier: "ProvisionedProductStatusMessage",
});

const CfnStackParameter = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key of the parameter.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Value: Schema.String.annotate({
    description: "The value of the parameter.",
  }).check(Schema.isMaxCodePoints(4096)),
}).annotate({ identifier: "CfnStackParameter" });

const CfnStackParameters = Schema.Array(CfnStackParameter)
  .annotate({
    description: "A list of parameters used in the CloudFormation template.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(180).annotate({
      expected: "a value with a length of at most 180",
      identifier: "CfnStackParameters",
    }),
  );

const CfnTemplateProviderDetail = Schema.Struct({
  Parameters: Schema.optionalKey(CfnStackParameters),
  RoleARN: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IAM role used by the template provider.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  TemplateName: Schema.String.annotate({
    description: "The name of the template used for the project.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
    resourcePattern_5,
  ),
  TemplateURL: Schema.String.annotate({
    description: "The URL of the CloudFormation template.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_6,
  ),
}).annotate({
  description:
    "CloudFormation template provider details for a SageMaker project.",
  identifier: "CfnTemplateProviderDetail",
});

const TemplateProviderDetail = Schema.Union(
  [
    Schema.Struct({
      CfnTemplateProviderDetail: CfnTemplateProviderDetail,
    }).annotate({
      description:
        "Details about the template provider for the SageMaker project.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "TemplateProviderDetail" });

const ResourceInputProperties = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(40)),
  ),
  ProjectName: ProjectName,
  ProjectDescription: Schema.optionalKey(ProjectDescription),
  ServiceCatalogProvisioningDetails: Schema.optionalKey(
    Schema.Struct({
      ProductId: ProductId,
      ProvisioningArtifactId: Schema.optionalKey(ProvisioningArtifactId),
      PathId: Schema.optionalKey(PathId),
      ProvisioningParameters: Schema.optionalKey(
        Schema.Array(ProvisioningParameter).annotate({
          description:
            "Parameters specified by the administrator that are required for provisioning the product.",
        }),
      ),
    }).annotate({ description: "Input ServiceCatalog Provisioning Details" }),
  ),
  ServiceCatalogProvisionedProductDetails: Schema.optionalKey(
    Schema.Struct({
      ProvisionedProductId: Schema.optionalKey(ProvisioningArtifactId),
      ProvisionedProductStatusMessage: Schema.optionalKey(
        ProvisionedProductStatusMessage,
      ),
    }).annotate({ description: "Provisioned ServiceCatalog  Details" }),
  ),
  TemplateProviderDetails: Schema.optionalKey(
    Schema.Array(TemplateProviderDetail)
      .annotate({
        description:
          "An array of template providers associated with the project.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
});

const ProjectArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the Project.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_7.annotate({
    expected:
      "a string matching the RegExp arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:project.*",
    identifier: "ProjectArn",
  }),
);

const ProjectId = Schema.String.annotate({ description: "Project Id." }).check(
  Schema.isMaxCodePoints(20),
  resourcePattern_8.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*",
    identifier: "ProjectId",
  }),
);

export type AWSProjectProps = typeof AWSProjectPropsSchema.Type;

export const AWSProjectResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "sagemaker",
  resource: "project",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ProjectName"],
      ["ProjectDescription"],
      ["ServiceCatalogProvisioningDetails"],
      ["TemplateProviderDetails"],
      ["Tags"],
    ],
  },
  primaryIdentifier: ["/properties/ProjectArn"],
});

export const AWSProjectPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSProjectResourceSchema,
);

export type AWSProjectOutputs = typeof AWSProjectOutputsSchema.Type;

export const AWSProjectOutputsSchema = Schema.Struct({
  ProjectArn: Schema.optionalKey(ProjectArn),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the project was created.",
    }),
  ),
  ProjectId: Schema.optionalKey(ProjectId),
  ProjectStatus: Schema.optionalKey(
    Schema.Literals([
      "Pending",
      "CreateInProgress",
      "CreateCompleted",
      "CreateFailed",
      "DeleteInProgress",
      "DeleteFailed",
      "DeleteCompleted",
    ]).annotate({ description: "The status of a project." }),
  ),
});

export type AWSProjectRequest = typeof AWSProjectRequestSchema.Type;

export const AWSProjectRequestSchema = ResourceInputProperties;

/**
 * The AWSProjectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProjectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sagemaker"),
  resource: Schema.tag("project"),
});

/**
 * The AWSProjectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProjectResource<
  Props = AWSProjectProps,
> extends ResourceDeclaration<typeof AWSProjectResourceTypeSchema.Type, Props> {
  /**
   * The ProjectArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectArn() {
    return this.readOutput(
      "ProjectArn",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.ProjectArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The ProjectId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectId() {
    return this.readOutput(
      "ProjectId",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.ProjectId),
    );
  }
  /**
   * The ProjectStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProjectStatus() {
    return this.readOutput(
      "ProjectStatus",
      Schema.requiredKey(AWSProjectOutputsSchema.fields.ProjectStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProjectOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProjectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProjectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProjectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProjectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProjectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProjectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProjectResource(fields);
}

/**
 * The AWSProject function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProject = Effect.fn("AWSProject")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProjectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProjectPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProjectResourceTypeSchema,
    {
      propsSchema: AWSProjectPropsSchema,
      requestSchema: AWSProjectRequestSchema,
      outputsSchema: AWSProjectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProjectResource = createAWSProjectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
