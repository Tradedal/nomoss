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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description:
    "The metadata that you apply to CodeDeploy applications to help you organize and categorize them. Each tag consists of a key and an optional value, both of which you define. ",
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "codedeploy",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationName"], ["ComputePlatform"]],
    },
    primaryIdentifier: ["/properties/ApplicationName"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApplicationName: Schema.optionalKey(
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
                  source: ["FunctionName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "A name for the application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
        }),
      ]),
    ),
    ComputePlatform: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The compute platform that CodeDeploy deploys the application to.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
    }),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  ApplicationName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
    }),
  ),
  ComputePlatform: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The compute platform that CodeDeploy deploys the application to.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("codedeploy"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
