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
  new globalThis.RegExp("arn:aws:.*:.*:[0-9]+:.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:iam:.*:[0-9]+:.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:kms:.*:[0-9]+:.*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:glue:.*:[0-9]+:.*", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ResourceArn: Schema.String.annotate({
    description:
      "The connection ARN of the source, or the database ARN of the target.",
  }).check(resourcePattern_1),
  SourceProcessingProperties: Schema.optionalKey(
    Schema.Struct({
      RoleArn: Schema.String.annotate({
        description: "The IAM role to access the Glue connection.",
      }).check(Schema.isMaxCodePoints(128)),
    }).annotate({
      description:
        "The resource properties associated with the integration source.",
    }),
  ),
  TargetProcessingProperties: Schema.optionalKey(
    Schema.Struct({
      RoleArn: Schema.String.annotate({
        description: "The IAM role to access the Glue database.",
      }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
      KmsArn: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ARN of the KMS key used for encryption.",
        }).check(Schema.isMaxCodePoints(128), resourcePattern_3),
      ),
      ConnectionName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The Glue network connection to configure the Glue job running in the customer VPC.",
        }).check(Schema.isMaxCodePoints(128)),
      ),
      EventBusArn: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The ARN of an Eventbridge event bus to receive the integration status notification.",
        }).check(Schema.isMaxCodePoints(128)),
      ),
    }).annotate({
      description:
        "The resource properties associated with the integration target.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSIntegrationResourcePropertyProps =
  typeof AWSIntegrationResourcePropertyPropsSchema.Type;

export const AWSIntegrationResourcePropertyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "glue",
    resource: "integrationresourceproperty",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceArn"]],
    },
    primaryIdentifier: [
      "/properties/ResourceArn",
      "/properties/ResourcePropertyArn",
    ],
  });

export const AWSIntegrationResourcePropertyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIntegrationResourcePropertyResourceSchema,
);

export type AWSIntegrationResourcePropertyOutputs =
  typeof AWSIntegrationResourcePropertyOutputsSchema.Type;

export const AWSIntegrationResourcePropertyOutputsSchema = Schema.Struct({
  ResourcePropertyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The integration resource property ARN.",
    }).check(resourcePattern_4),
  ),
  ResourceArn: Schema.String.annotate({
    description:
      "The connection ARN of the source, or the database ARN of the target.",
  }).check(resourcePattern_1),
});

export type AWSIntegrationResourcePropertyRequest =
  typeof AWSIntegrationResourcePropertyRequestSchema.Type;

export const AWSIntegrationResourcePropertyRequestSchema =
  ResourceInputProperties;

/**
 * The AWSIntegrationResourcePropertyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntegrationResourcePropertyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("integrationresourceproperty"),
});

/**
 * The AWSIntegrationResourcePropertyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntegrationResourcePropertyResource<
  Props = AWSIntegrationResourcePropertyProps,
> extends ResourceDeclaration<
  typeof AWSIntegrationResourcePropertyResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourcePropertyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourcePropertyArn() {
    return this.readOutput(
      "ResourcePropertyArn",
      Schema.requiredKey(
        AWSIntegrationResourcePropertyOutputsSchema.fields.ResourcePropertyArn,
      ),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      AWSIntegrationResourcePropertyOutputsSchema.fields.ResourceArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSIntegrationResourcePropertyOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIntegrationResourcePropertyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIntegrationResourcePropertyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntegrationResourcePropertyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSIntegrationResourcePropertyResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResourcePropertyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntegrationResourcePropertyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntegrationResourcePropertyResource(fields);
}

/**
 * The AWSIntegrationResourceProperty function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntegrationResourceProperty = Effect.fn(
  "AWSIntegrationResourceProperty",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIntegrationResourcePropertyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIntegrationResourcePropertyPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIntegrationResourcePropertyResourceTypeSchema,
    {
      propsSchema: AWSIntegrationResourcePropertyPropsSchema,
      requestSchema: AWSIntegrationResourcePropertyRequestSchema,
      outputsSchema: AWSIntegrationResourcePropertyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIntegrationResourcePropertyResource =
    createAWSIntegrationResourcePropertyDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
