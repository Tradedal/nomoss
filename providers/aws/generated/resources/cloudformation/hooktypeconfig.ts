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
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\\/hook\\/.+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type(-configuration)?\\/hook\\/.+$",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  TypeArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the type without version number.",
    }).check(resourcePattern_1),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
    }).check(resourcePattern_2),
  ),
  Configuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The configuration data for the extension, in this account and region.",
    }).check(resourcePattern_3),
  ),
  ConfigurationAlias: Schema.optionalKey(
    Schema.Literal("default").annotate({
      description:
        "An alias by which to refer to this extension configuration data.",
    }),
  ),
});

export type AWSHookTypeConfigProps = typeof AWSHookTypeConfigPropsSchema.Type;

export const AWSHookTypeConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "hooktypeconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConfigurationAlias"]],
    },
    primaryIdentifier: ["/properties/ConfigurationArn"],
  });

export const AWSHookTypeConfigPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHookTypeConfigResourceSchema,
);

export type AWSHookTypeConfigOutputs =
  typeof AWSHookTypeConfigOutputsSchema.Type;

export const AWSHookTypeConfigOutputsSchema = Schema.Struct({
  ConfigurationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the configuration data, in this account and region.",
    }).check(resourcePattern_4),
  ),
});

export type AWSHookTypeConfigRequest =
  typeof AWSHookTypeConfigRequestSchema.Type;

export const AWSHookTypeConfigRequestSchema = ResourceInputProperties;

/**
 * The AWSHookTypeConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHookTypeConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("hooktypeconfig"),
});

/**
 * The AWSHookTypeConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHookTypeConfigResource<
  Props = AWSHookTypeConfigProps,
> extends ResourceDeclaration<
  typeof AWSHookTypeConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigurationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationArn() {
    return this.readOutput(
      "ConfigurationArn",
      Schema.requiredKey(
        AWSHookTypeConfigOutputsSchema.fields.ConfigurationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHookTypeConfigOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSHookTypeConfigOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHookTypeConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHookTypeConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHookTypeConfigResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHookTypeConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHookTypeConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHookTypeConfigResource(fields);
}

/**
 * The AWSHookTypeConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHookTypeConfig = Effect.fn("AWSHookTypeConfig")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSHookTypeConfigProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSHookTypeConfigPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSHookTypeConfigResourceTypeSchema,
      {
        propsSchema: AWSHookTypeConfigPropsSchema,
        requestSchema: AWSHookTypeConfigRequestSchema,
        outputsSchema: AWSHookTypeConfigOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSHookTypeConfigResource =
      createAWSHookTypeConfigDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
