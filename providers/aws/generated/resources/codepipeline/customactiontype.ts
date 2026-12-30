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

const ConfigurationProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the action configuration property that is displayed to users. ",
    }),
  ),
  Key: Schema.Boolean.annotate({
    description: "Whether the configuration property is a key.",
  }),
  Name: Schema.String.annotate({
    description: "The name of the action configuration property.",
  }),
  Queryable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates that the property is used with PollForJobs. When creating a custom action, an action can have up to one queryable property. If it has one, that property must be both required and not secret.If you create a pipeline with a custom action type, and that custom action contains a queryable property, the value for that configuration property is subject to other restrictions. The value must be less than or equal to twenty (20) characters. The value can contain only alphanumeric characters, underscores, and hyphens. ",
    }),
  ),
  Required: Schema.Boolean.annotate({
    description: "Whether the configuration property is a required value.",
  }),
  Secret: Schema.Boolean.annotate({
    description:
      "Whether the configuration property is secret. Secrets are hidden from all calls except for GetJobDetails, GetThirdPartyJobDetails, PollForJobs, and PollForThirdPartyJobs.",
  }),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of the configuration property.",
    }),
  ),
}).annotate({
  description: "The configuration properties for the custom action.",
  identifier: "ConfigurationProperties",
});

const ArtifactDetails = Schema.Struct({
  MaximumCount: Schema.Number.annotate({
    description: "The maximum number of artifacts allowed for the action type.",
  }).check(Schema.isInt()),
  MinimumCount: Schema.Number.annotate({
    description: "The minimum number of artifacts allowed for the action type.",
  }).check(Schema.isInt()),
}).annotate({
  description: "Returns information about the details of an artifact.",
  identifier: "ArtifactDetails",
});

const Settings = Schema.Struct({
  EntityUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL returned to the AWS CodePipeline console that provides a deep link to the resources of the external system, such as the configuration page for an AWS CodeDeploy deployment group. This link is provided as part of the action display in the pipeline. ",
    }),
  ),
  ExecutionUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL returned to the AWS CodePipeline console that contains a link to the top-level landing page for the external system, such as the console page for AWS CodeDeploy. This link is shown on the pipeline view page in the AWS CodePipeline console and provides a link to the execution entity of the external action. ",
    }),
  ),
  RevisionUrlTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL returned to the AWS CodePipeline console that contains a link to the page where customers can update or change the configuration of the external action. ",
    }),
  ),
  ThirdPartyConfigurationUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of a sign-up page where users can sign up for an external service and perform initial configuration of the action provided by that service.",
    }),
  ),
}).annotate({
  description:
    "Settings is a property of the AWS::CodePipeline::CustomActionType resource that provides URLs that users can access to view information about the CodePipeline custom action. ",
  identifier: "Settings",
});

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Category: Schema.String.annotate({
    description:
      "The category of the custom action, such as a build action or a test action.",
  }),
  ConfigurationProperties: Schema.optionalKey(
    Schema.Array(ConfigurationProperties)
      .annotate({
        description: "The configuration properties for the custom action.",
      })
      .check(Schema.isUnique()),
  ),
  InputArtifactDetails: ArtifactDetails,
  OutputArtifactDetails: ArtifactDetails,
  Provider: Schema.String.annotate({
    description:
      "The provider of the service used in the custom action, such as AWS CodeDeploy.",
  }),
  Settings: Schema.optionalKey(Settings),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the custom action.",
    }),
  ),
  Version: Schema.String.annotate({
    description: "The version identifier of the custom action.",
  }),
});

export type AWSCustomActionTypeProps =
  typeof AWSCustomActionTypePropsSchema.Type;

export const AWSCustomActionTypeResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "codepipeline",
    resource: "customactiontype",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Category"],
        ["ConfigurationProperties"],
        ["InputArtifactDetails"],
        ["OutputArtifactDetails"],
        ["Provider"],
        ["Settings"],
        ["Version"],
      ],
    },
    primaryIdentifier: [
      "/properties/Category",
      "/properties/Provider",
      "/properties/Version",
    ],
  });

export const AWSCustomActionTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomActionTypeResourceSchema,
);

export type AWSCustomActionTypeOutputs =
  typeof AWSCustomActionTypeOutputsSchema.Type;

export const AWSCustomActionTypeOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Category: Schema.String.annotate({
    description:
      "The category of the custom action, such as a build action or a test action.",
  }),
  Provider: Schema.String.annotate({
    description:
      "The provider of the service used in the custom action, such as AWS CodeDeploy.",
  }),
  Version: Schema.String.annotate({
    description: "The version identifier of the custom action.",
  }),
});

export type AWSCustomActionTypeRequest =
  typeof AWSCustomActionTypeRequestSchema.Type;

export const AWSCustomActionTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSCustomActionTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomActionTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codepipeline"),
  resource: Schema.tag("customactiontype"),
});

/**
 * The AWSCustomActionTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomActionTypeResource<
  Props = AWSCustomActionTypeProps,
> extends ResourceDeclaration<
  typeof AWSCustomActionTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCustomActionTypeOutputsSchema.fields.Id),
    );
  }
  /**
   * The Category getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Category() {
    return this.readOutput(
      "Category",
      AWSCustomActionTypeOutputsSchema.fields.Category,
    );
  }
  /**
   * The Provider getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Provider() {
    return this.readOutput(
      "Provider",
      AWSCustomActionTypeOutputsSchema.fields.Provider,
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      AWSCustomActionTypeOutputsSchema.fields.Version,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCustomActionTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCustomActionTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCustomActionTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomActionTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCustomActionTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomActionTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomActionTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomActionTypeResource(fields);
}

/**
 * The AWSCustomActionType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomActionType = Effect.fn("AWSCustomActionType")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCustomActionTypeProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCustomActionTypePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCustomActionTypeResourceTypeSchema,
      {
        propsSchema: AWSCustomActionTypePropsSchema,
        requestSchema: AWSCustomActionTypeRequestSchema,
        outputsSchema: AWSCustomActionTypeOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCustomActionTypeResource =
      createAWSCustomActionTypeDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
