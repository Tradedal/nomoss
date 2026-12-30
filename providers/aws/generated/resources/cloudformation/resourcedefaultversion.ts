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
  new globalThis.RegExp("^[A-Za-z0-9-]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/resource\\/.+$",
    "u",
  ),
);

export type AWSResourceDefaultVersionProps =
  typeof AWSResourceDefaultVersionPropsSchema.Type;

export const AWSResourceDefaultVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "resourcedefaultversion",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResourceDefaultVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VersionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an existing version of the resource to set as the default.",
      }).check(resourcePattern_1),
    ),
    TypeName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
      }).check(resourcePattern_2),
    ),
    TypeVersionArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudformation"),
              resource: Schema.Literal("resourceversion"),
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
          description: "The Amazon Resource Name (ARN) of the type version.",
        }).check(resourcePattern_3),
      ]),
    ),
  }),
  AWSResourceDefaultVersionResourceSchema,
);

export type AWSResourceDefaultVersionOutputs =
  typeof AWSResourceDefaultVersionOutputsSchema.Type;

export const AWSResourceDefaultVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the type. This is used to uniquely identify a ResourceDefaultVersion",
    }).check(resourcePattern_3),
  ),
});

export type AWSResourceDefaultVersionRequest =
  typeof AWSResourceDefaultVersionRequestSchema.Type;

export const AWSResourceDefaultVersionRequestSchema = Schema.Struct({
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an existing version of the resource to set as the default.",
    }).check(resourcePattern_1),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
    }).check(resourcePattern_2),
  ),
  TypeVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the type version.",
    }).check(resourcePattern_3),
  ),
});

/**
 * The AWSResourceDefaultVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceDefaultVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("resourcedefaultversion"),
});

/**
 * The AWSResourceDefaultVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceDefaultVersionResource<
  Props = AWSResourceDefaultVersionProps,
> extends ResourceDeclaration<
  typeof AWSResourceDefaultVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResourceDefaultVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResourceDefaultVersionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResourceDefaultVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceDefaultVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceDefaultVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceDefaultVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceDefaultVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceDefaultVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceDefaultVersionResource(fields);
}

/**
 * The AWSResourceDefaultVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceDefaultVersion = Effect.fn("AWSResourceDefaultVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSResourceDefaultVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSResourceDefaultVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSResourceDefaultVersionResourceTypeSchema,
      {
        propsSchema: AWSResourceDefaultVersionPropsSchema,
        requestSchema: AWSResourceDefaultVersionRequestSchema,
        outputsSchema: AWSResourceDefaultVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSResourceDefaultVersionResource =
      createAWSResourceDefaultVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
