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

const SourceBundle = Schema.Struct({
  S3Bucket: Schema.String.annotate({
    description: "The Amazon S3 bucket where the data is located.",
  }),
  S3Key: Schema.String.annotate({
    description: "The Amazon S3 key where the data is located.",
  }),
}).annotate({ identifier: "SourceBundle" });

export type AWSApplicationVersionProps =
  typeof AWSApplicationVersionPropsSchema.Type;

export const AWSApplicationVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticbeanstalk",
    resource: "applicationversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SourceBundle"], ["ApplicationName"]],
    },
    primaryIdentifier: ["/properties/ApplicationName", "/properties/Id"],
  });

export const AWSApplicationVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApplicationName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticbeanstalk"),
            resource: Schema.Literal("application"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApplicationName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the Elastic Beanstalk application that is associated with this application version. ",
      }),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of this application version.",
      }),
    ),
    SourceBundle: SourceBundle,
  }),
  AWSApplicationVersionResourceSchema,
);

export type AWSApplicationVersionOutputs =
  typeof AWSApplicationVersionOutputsSchema.Type;

export const AWSApplicationVersionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  ApplicationName: Schema.String.annotate({
    description:
      "The name of the Elastic Beanstalk application that is associated with this application version. ",
  }),
});

export type AWSApplicationVersionRequest =
  typeof AWSApplicationVersionRequestSchema.Type;

export const AWSApplicationVersionRequestSchema = Schema.Struct({
  ApplicationName: Schema.String.annotate({
    description:
      "The name of the Elastic Beanstalk application that is associated with this application version. ",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of this application version.",
    }),
  ),
  SourceBundle: SourceBundle,
});

/**
 * The AWSApplicationVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticbeanstalk"),
  resource: Schema.tag("applicationversion"),
});

/**
 * The AWSApplicationVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationVersionResource<
  Props = AWSApplicationVersionProps,
> extends ResourceDeclaration<
  typeof AWSApplicationVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApplicationVersionOutputsSchema.fields.Id),
    );
  }
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      AWSApplicationVersionOutputsSchema.fields.ApplicationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSApplicationVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationVersionResource(fields);
}

/**
 * The AWSApplicationVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationVersion = Effect.fn("AWSApplicationVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSApplicationVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSApplicationVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSApplicationVersionResourceTypeSchema,
      {
        propsSchema: AWSApplicationVersionPropsSchema,
        requestSchema: AWSApplicationVersionRequestSchema,
        outputsSchema: AWSApplicationVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSApplicationVersionResource =
      createAWSApplicationVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
