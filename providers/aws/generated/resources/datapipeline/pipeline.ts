// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const ParameterAttribute = Schema.Struct({
  Key: Schema.String.annotate({ description: "The field identifier." }),
  StringValue: Schema.String.annotate({
    description: "The field value, expressed as a String.",
  }),
}).annotate({ identifier: "ParameterAttribute" });

const ParameterObject = Schema.Struct({
  Attributes: Schema.Array(ParameterAttribute).annotate({
    description: "The attributes of the parameter object.",
  }),
  Id: Schema.String.annotate({
    description: "The ID of the parameter object.",
  }),
}).annotate({ identifier: "ParameterObject" });

const ResourceInputItems = Schema.Array(ParameterObject).annotate({
  description: "The parameter objects used with the pipeline.",
});

const ParameterValue = Schema.Struct({
  Id: Schema.String.annotate({ description: "The ID of the parameter value." }),
  StringValue: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("ec2"),
          resource: Schema.Literal("subnet"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["SubnetId"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.annotate({
      description: "The field value, expressed as a String.",
    }),
  ]),
}).annotate({ identifier: "ParameterValue" });

const Field = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Specifies the name of a field for a particular object. To view valid values for a particular field, see Pipeline Object Reference in the AWS Data Pipeline Developer Guide.",
  }),
  RefValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field value that you specify as an identifier of another object in the same pipeline definition.",
    }),
  ),
  StringValue: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sns"),
            resource: Schema.Literal("topic"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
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
                source: ["RoleName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("instanceprofile"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["InstanceProfileName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "A field value that you specify as a string. To view valid values for a particular field, see Pipeline Object Reference in the AWS Data Pipeline Developer Guide.",
      }),
    ]),
  ),
}).annotate({ identifier: "Field" });

const PipelineObject = Schema.Struct({
  Fields: Schema.Array(Field).annotate({
    description: "Key-value pairs that define the properties of the object.",
  }),
  Id: Schema.String.annotate({ description: "The ID of the object." }),
  Name: Schema.String.annotate({ description: "The name of the object." }),
}).annotate({ identifier: "PipelineObject" });

const PipelineTag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of a tag." }),
  Value: Schema.String.annotate({
    description: "The value to associate with the key name.",
  }),
}).annotate({ identifier: "PipelineTag" });

const ResourceInputItems_1 = Schema.Array(PipelineTag).annotate({
  description:
    "A list of arbitrary tags (key-value pairs) to associate with the pipeline, which you can use to control permissions. For more information, see Controlling Access to Pipelines and Resources in the AWS Data Pipeline Developer Guide.",
});

const ParameterValue_1 = Schema.Struct({
  Id: Schema.String.annotate({ description: "The ID of the parameter value." }),
  StringValue: Schema.String.annotate({
    description: "The field value, expressed as a String.",
  }),
}).annotate({ identifier: "ParameterValue_1" });

const Field_1 = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "Specifies the name of a field for a particular object. To view valid values for a particular field, see Pipeline Object Reference in the AWS Data Pipeline Developer Guide.",
  }),
  RefValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field value that you specify as an identifier of another object in the same pipeline definition.",
    }),
  ),
  StringValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A field value that you specify as a string. To view valid values for a particular field, see Pipeline Object Reference in the AWS Data Pipeline Developer Guide.",
    }),
  ),
}).annotate({ identifier: "Field_1" });

const PipelineObject_1 = Schema.Struct({
  Fields: Schema.Array(Field_1).annotate({
    description: "Key-value pairs that define the properties of the object.",
  }),
  Id: Schema.String.annotate({ description: "The ID of the object." }),
  Name: Schema.String.annotate({ description: "The name of the object." }),
}).annotate({ identifier: "PipelineObject_1" });

export type AWSPipelineProps = typeof AWSPipelinePropsSchema.Type;

export const AWSPipelineResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datapipeline",
  resource: "pipeline",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Description"], ["Name"]],
  },
  primaryIdentifier: ["/properties/PipelineId"],
});

export const AWSPipelinePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Activate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether to validate and start the pipeline or stop an active pipeline. By default, the value is set to true.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the pipeline." }),
    ),
    Name: Schema.String.annotate({ description: "The name of the pipeline." }),
    ParameterObjects: Schema.optionalKey(ResourceInputItems),
    ParameterValues: Schema.optionalKey(
      Schema.Array(ParameterValue).annotate({
        description: "The parameter values used with the pipeline.",
      }),
    ),
    PipelineObjects: Schema.optionalKey(
      Schema.Array(PipelineObject).annotate({
        description:
          "The objects that define the pipeline. These objects overwrite the existing pipeline definition. Not all objects, fields, and values can be updated. For information about restrictions, see Editing Your Pipeline in the AWS Data Pipeline Developer Guide.",
      }),
    ),
    PipelineTags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSPipelineResourceSchema,
);

export type AWSPipelineOutputs = typeof AWSPipelineOutputsSchema.Type;

export const AWSPipelineOutputsSchema = Schema.Struct({
  PipelineId: Schema.optionalKey(Schema.String),
});

export type AWSPipelineRequest = typeof AWSPipelineRequestSchema.Type;

export const AWSPipelineRequestSchema = Schema.Struct({
  Activate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to validate and start the pipeline or stop an active pipeline. By default, the value is set to true.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the pipeline." }),
  ),
  Name: Schema.String.annotate({ description: "The name of the pipeline." }),
  ParameterObjects: Schema.optionalKey(ResourceInputItems),
  ParameterValues: Schema.optionalKey(
    Schema.Array(ParameterValue_1).annotate({
      description: "The parameter values used with the pipeline.",
    }),
  ),
  PipelineObjects: Schema.optionalKey(
    Schema.Array(PipelineObject_1).annotate({
      description:
        "The objects that define the pipeline. These objects overwrite the existing pipeline definition. Not all objects, fields, and values can be updated. For information about restrictions, see Editing Your Pipeline in the AWS Data Pipeline Developer Guide.",
    }),
  ),
  PipelineTags: Schema.optionalKey(ResourceInputItems_1),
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
  service: Schema.tag("datapipeline"),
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
   * The PipelineId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PipelineId() {
    return this.readOutput(
      "PipelineId",
      Schema.requiredKey(AWSPipelineOutputsSchema.fields.PipelineId),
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
