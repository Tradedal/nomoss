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

const ProvisioningArtifactProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the provisioning artifact, including how it differs from the previous provisioning artifact.",
    }),
  ),
  Info: Schema.Struct({
    LoadTemplateFromURL: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The URL of the AWS CloudFormation template in Amazon S3 in JSON format.",
      }),
    ),
    ImportFromPhysicalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The physical id of the resource that contains the template. Currently only supports AWS CloudFormation stack arn",
      }),
    ),
  }).annotate({
    description:
      'Specify the template source with one of the following options, but not both. Keys accepted: [ LoadTemplateFromURL, ImportFromPhysicalId ] The URL of the AWS CloudFormation template in Amazon S3 in JSON format. Specify the URL in JSON format as follows:\n\n"LoadTemplateFromURL": "https://s3.amazonaws.com/cf-templates-ozkq9d3hgiq2-us-east-1/..."\n\nImportFromPhysicalId: The physical id of the resource that contains the template. Currently only supports AWS CloudFormation stack arn. Specify the physical id in JSON format as follows: ImportFromPhysicalId: "arn:aws:cloudformation:[us-east-1]:[accountId]:stack/[StackName]/[resourceId]',
  }),
  DisableTemplateValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, AWS Service Catalog stops validating the specified provisioning artifact even if it is invalid.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the provisioning artifact (for example, v1 v2beta). No spaces are allowed.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals([
      "CLOUD_FORMATION_TEMPLATE",
      "MARKETPLACE_AMI",
      "MARKETPLACE_CAR",
      "TERRAFORM_OPEN_SOURCE",
      "TERRAFORM_CLOUD",
      "EXTERNAL",
    ]).annotate({
      description:
        "The type of provisioning artifact. Valid values are CLOUD_FORMATION_TEMPLATE, TERRAFORM_OPEN_SOURCE, TERRAFORM_CLOUD, EXTERNAL",
    }),
  ),
}).annotate({ identifier: "ProvisioningArtifactProperties" });

const CodeStarParameters = Schema.Struct({
  ArtifactPath: Schema.String.annotate({
    description:
      'The absolute path where the artifact resides within the repo and branch, formatted as "folder/file.json".',
  }),
  Branch: Schema.String.annotate({
    description: "The specific branch where the artifact resides.",
  }),
  ConnectionArn: Schema.String.annotate({
    description:
      "The CodeStar ARN, which is the connection between AWS Service Catalog and the external repository.\n\n",
  }),
  Repository: Schema.String.annotate({
    description:
      'The specific repository where the product\'s artifact-to-be-synced resides, formatted as "Account/Repo."',
  }),
}).annotate({ identifier: "CodeStarParameters" });

const SourceConnection = Schema.Struct({
  ConnectionParameters: Schema.Struct({
    CodeStar: Schema.optionalKey(CodeStarParameters),
  }).annotate({
    description: "The connection details based on the connection Type.",
  }),
  Type: Schema.String.annotate({
    description: "The only supported SourceConnection type is Codestar.",
  }),
}).annotate({ identifier: "SourceConnection" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }),
  Value: Schema.String.annotate({ description: "The tag value" }),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Owner: Schema.String.annotate({ description: "The owner of the product." }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the product." }),
  ),
  SupportEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: "The contact email for product support.",
    }),
  ),
  SupportUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The contact URL for product support.",
    }),
  ),
  ProductType: Schema.optionalKey(
    Schema.Literals([
      "CLOUD_FORMATION_TEMPLATE",
      "MARKETPLACE_AMI",
      "MARKETPLACE_CAR",
      "TERRAFORM_OPEN_SOURCE",
      "TERRAFORM_CLOUD",
      "EXTERNAL",
    ]).annotate({ description: "The type of product." }),
  ),
  ProvisioningArtifactParameters: Schema.optionalKey(
    Schema.Array(ProvisioningArtifactProperties).annotate({
      description:
        "The configuration of the provisioning artifact (also known as a version).",
    }),
  ),
  Name: Schema.String.annotate({ description: "The name of the product." }),
  ReplaceProvisioningArtifacts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This property is turned off by default. If turned off, you can update provisioning artifacts or product attributes (such as description, distributor, name, owner, and more) and the associated provisioning artifacts will retain the same unique identifier. Provisioning artifacts are matched within the CloudFormationProduct resource, and only those that have been updated will be changed. Provisioning artifacts are matched by a combinaton of provisioning artifact template URL and name.",
    }),
  ),
  SupportDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: "The support information about the product.",
    }),
  ),
  Distributor: Schema.optionalKey(
    Schema.String.annotate({ description: "The distributor of the product." }),
  ),
  AcceptLanguage: Schema.optionalKey(
    Schema.String.annotate({ description: "The language code." }),
  ),
  SourceConnection: Schema.optionalKey(SourceConnection),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({ description: "One or more tags." }),
  ),
});

export type AWSCloudFormationProductProps =
  typeof AWSCloudFormationProductPropsSchema.Type;

export const AWSCloudFormationProductResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "servicecatalog",
    resource: "cloudformationproduct",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCloudFormationProductPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCloudFormationProductResourceSchema,
);

export type AWSCloudFormationProductOutputs =
  typeof AWSCloudFormationProductOutputsSchema.Type;

export const AWSCloudFormationProductOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the product, such as prod-tsjbmal34qvek",
    }),
  ),
  ProvisioningArtifactIds: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IDs of the provisioning artifacts",
    }),
  ),
  ProvisioningArtifactNames: Schema.optionalKey(
    Schema.String.annotate({
      description: "The names of the provisioning artifacts",
    }),
  ),
  ProductName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the product." }),
  ),
});

export type AWSCloudFormationProductRequest =
  typeof AWSCloudFormationProductRequestSchema.Type;

export const AWSCloudFormationProductRequestSchema = ResourceInputProperties;

/**
 * The AWSCloudFormationProductResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCloudFormationProductResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicecatalog"),
  resource: Schema.tag("cloudformationproduct"),
});

/**
 * The AWSCloudFormationProductResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCloudFormationProductResource<
  Props = AWSCloudFormationProductProps,
> extends ResourceDeclaration<
  typeof AWSCloudFormationProductResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCloudFormationProductOutputsSchema.fields.Id),
    );
  }
  /**
   * The ProvisioningArtifactIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisioningArtifactIds() {
    return this.readOutput(
      "ProvisioningArtifactIds",
      Schema.requiredKey(
        AWSCloudFormationProductOutputsSchema.fields.ProvisioningArtifactIds,
      ),
    );
  }
  /**
   * The ProvisioningArtifactNames getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProvisioningArtifactNames() {
    return this.readOutput(
      "ProvisioningArtifactNames",
      Schema.requiredKey(
        AWSCloudFormationProductOutputsSchema.fields.ProvisioningArtifactNames,
      ),
    );
  }
  /**
   * The ProductName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProductName() {
    return this.readOutput(
      "ProductName",
      Schema.requiredKey(
        AWSCloudFormationProductOutputsSchema.fields.ProductName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCloudFormationProductOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCloudFormationProductOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCloudFormationProductDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCloudFormationProductDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCloudFormationProductResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCloudFormationProductResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCloudFormationProductResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCloudFormationProductResource(fields);
}

/**
 * The AWSCloudFormationProduct function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCloudFormationProduct = Effect.fn("AWSCloudFormationProduct")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCloudFormationProductProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCloudFormationProductPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCloudFormationProductResourceTypeSchema,
      {
        propsSchema: AWSCloudFormationProductPropsSchema,
        requestSchema: AWSCloudFormationProductRequestSchema,
        outputsSchema: AWSCloudFormationProductOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCloudFormationProductResource =
      createAWSCloudFormationProductDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
