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
  new globalThis.RegExp("[a-zA-Z][-a-zA-Z0-9]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("s3:\\/\\/.*", "u"),
);

const ResourceInputProperties = Schema.Struct({
  DocumentName: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(128)),
  ),
  DocumentVersion: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({
  description:
    "The TemplateSSMDocumentDetails object contains the name of the SSM document and the version of the SSM document.",
});

const ParameterName = Schema.String.annotate({
  description: "Key part of key-value pair with value being parameter value",
}).check(
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ParameterName",
  }),
);

const ParameterValue = Schema.String.annotate({
  description: "Value part of key-value pair with key being parameter Name",
}).check(
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "ParameterValue",
  }),
);

const ConformancePackInputParameter = Schema.Struct({
  ParameterName: ParameterName,
  ParameterValue: ParameterValue,
}).annotate({
  description:
    "Input parameters in the form of key-value pairs for the conformance pack.",
  identifier: "ConformancePackInputParameter",
});

const ResourceInputItems = Schema.Array(ConformancePackInputParameter)
  .annotate({ description: "A list of ConformancePackInputParameter objects." })
  .check(Schema.isMinLength(0), Schema.isMaxLength(60));

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "The tags for the conformance pack." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

export type AWSConformancePackProps = typeof AWSConformancePackPropsSchema.Type;

export const AWSConformancePackResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "config",
    resource: "conformancepack",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConformancePackName"]],
    },
    primaryIdentifier: ["/properties/ConformancePackName"],
  });

export const AWSConformancePackPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ConformancePackName: Schema.String.annotate({
      description:
        "Name of the conformance pack which will be assigned as the unique identifier.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
    DeliveryS3Bucket: Schema.optionalKey(
      Schema.Union([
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
            "AWS Config stores intermediate files while processing conformance pack template.",
        }).check(Schema.isMaxCodePoints(63)),
      ]),
    ),
    DeliveryS3KeyPrefix: Schema.optionalKey(
      Schema.String.annotate({
        description: "The prefix for delivery S3 bucket.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    TemplateBody: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A string containing full conformance pack template body. You can only specify one of the template body or template S3Uri fields.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
    ),
    TemplateS3Uri: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Location of file containing the template body which points to the conformance pack template that is located in an Amazon S3 bucket. You can only specify one of the template body or template S3Uri fields.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_2,
      ),
    ),
    TemplateSSMDocumentDetails: Schema.optionalKey(ResourceInputProperties),
    ConformancePackInputParameters: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSConformancePackResourceSchema,
);

export type AWSConformancePackOutputs =
  typeof AWSConformancePackOutputsSchema.Type;

export const AWSConformancePackOutputsSchema = Schema.Struct({
  ConformancePackArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the conformance pack.",
    }),
  ),
  ConformancePackName: Schema.String.annotate({
    description:
      "Name of the conformance pack which will be assigned as the unique identifier.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
});

export type AWSConformancePackRequest =
  typeof AWSConformancePackRequestSchema.Type;

export const AWSConformancePackRequestSchema = Schema.Struct({
  ConformancePackName: Schema.String.annotate({
    description:
      "Name of the conformance pack which will be assigned as the unique identifier.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  DeliveryS3Bucket: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "AWS Config stores intermediate files while processing conformance pack template.",
    }).check(Schema.isMaxCodePoints(63)),
  ),
  DeliveryS3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix for delivery S3 bucket.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  TemplateBody: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string containing full conformance pack template body. You can only specify one of the template body or template S3Uri fields.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
  ),
  TemplateS3Uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Location of file containing the template body which points to the conformance pack template that is located in an Amazon S3 bucket. You can only specify one of the template body or template S3Uri fields.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1024),
      resourcePattern_2,
    ),
  ),
  TemplateSSMDocumentDetails: Schema.optionalKey(ResourceInputProperties),
  ConformancePackInputParameters: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSConformancePackResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConformancePackResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("conformancepack"),
});

/**
 * The AWSConformancePackResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConformancePackResource<
  Props = AWSConformancePackProps,
> extends ResourceDeclaration<
  typeof AWSConformancePackResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConformancePackArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConformancePackArn() {
    return this.readOutput(
      "ConformancePackArn",
      Schema.requiredKey(
        AWSConformancePackOutputsSchema.fields.ConformancePackArn,
      ),
    );
  }
  /**
   * The ConformancePackName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConformancePackName() {
    return this.readOutput(
      "ConformancePackName",
      AWSConformancePackOutputsSchema.fields.ConformancePackName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConformancePackOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConformancePackOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConformancePackDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConformancePackDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConformancePackResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConformancePackResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConformancePackResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConformancePackResource(fields);
}

/**
 * The AWSConformancePack function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConformancePack = Effect.fn("AWSConformancePack")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConformancePackProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConformancePackPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConformancePackResourceTypeSchema,
      {
        propsSchema: AWSConformancePackPropsSchema,
        requestSchema: AWSConformancePackRequestSchema,
        outputsSchema: AWSConformancePackOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConformancePackResource =
      createAWSConformancePackDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
