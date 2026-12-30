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
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/module\\/.+\\/[0-9]{8}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::MODULE",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{8}$", "u"),
);

export type AWSModuleDefaultVersionProps =
  typeof AWSModuleDefaultVersionPropsSchema.Type;

export const AWSModuleDefaultVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "moduledefaultversion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Arn"], ["ModuleName"], ["VersionId"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSModuleDefaultVersionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Arn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cloudformation"),
              resource: Schema.Literal("moduleversion"),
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
          description:
            "The Amazon Resource Name (ARN) of the module version to set as the default version.",
        }).check(resourcePattern_1),
      ]),
    ),
    ModuleName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of a module existing in the registry.",
      }).check(resourcePattern_2),
    ),
    VersionId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an existing version of the named module to set as the default.",
      }).check(resourcePattern_3),
    ),
  }),
  AWSModuleDefaultVersionResourceSchema,
);

export type AWSModuleDefaultVersionOutputs =
  typeof AWSModuleDefaultVersionOutputsSchema.Type;

export const AWSModuleDefaultVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the module version to set as the default version.",
    }).check(resourcePattern_1),
  ),
});

export type AWSModuleDefaultVersionRequest =
  typeof AWSModuleDefaultVersionRequestSchema.Type;

export const AWSModuleDefaultVersionRequestSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the module version to set as the default version.",
    }).check(resourcePattern_1),
  ),
  ModuleName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of a module existing in the registry.",
    }).check(resourcePattern_2),
  ),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an existing version of the named module to set as the default.",
    }).check(resourcePattern_3),
  ),
});

/**
 * The AWSModuleDefaultVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModuleDefaultVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("moduledefaultversion"),
});

/**
 * The AWSModuleDefaultVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModuleDefaultVersionResource<
  Props = AWSModuleDefaultVersionProps,
> extends ResourceDeclaration<
  typeof AWSModuleDefaultVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSModuleDefaultVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModuleDefaultVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSModuleDefaultVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSModuleDefaultVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModuleDefaultVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSModuleDefaultVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModuleDefaultVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModuleDefaultVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModuleDefaultVersionResource(fields);
}

/**
 * The AWSModuleDefaultVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModuleDefaultVersion = Effect.fn("AWSModuleDefaultVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSModuleDefaultVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSModuleDefaultVersionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSModuleDefaultVersionResourceTypeSchema,
      {
        propsSchema: AWSModuleDefaultVersionPropsSchema,
        requestSchema: AWSModuleDefaultVersionRequestSchema,
        outputsSchema: AWSModuleDefaultVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSModuleDefaultVersionResource =
      createAWSModuleDefaultVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
