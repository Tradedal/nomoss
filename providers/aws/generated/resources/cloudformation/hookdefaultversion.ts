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
  new globalThis.RegExp("^[A-Za-z0-9-]{1,128}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  TypeVersionArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the type version.",
    }).check(resourcePattern_1),
  ),
  TypeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the type being registered.\n\nWe recommend that type names adhere to the following pattern: company_or_organization::service::type.",
    }).check(resourcePattern_2),
  ),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an existing version of the hook to set as the default.",
    }).check(resourcePattern_3),
  ),
});

export type AWSHookDefaultVersionProps =
  typeof AWSHookDefaultVersionPropsSchema.Type;

export const AWSHookDefaultVersionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudformation",
    resource: "hookdefaultversion",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSHookDefaultVersionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHookDefaultVersionResourceSchema,
);

export type AWSHookDefaultVersionOutputs =
  typeof AWSHookDefaultVersionOutputsSchema.Type;

export const AWSHookDefaultVersionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the type. This is used to uniquely identify a HookDefaultVersion",
    }).check(resourcePattern_1),
  ),
});

export type AWSHookDefaultVersionRequest =
  typeof AWSHookDefaultVersionRequestSchema.Type;

export const AWSHookDefaultVersionRequestSchema = ResourceInputProperties;

/**
 * The AWSHookDefaultVersionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHookDefaultVersionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudformation"),
  resource: Schema.tag("hookdefaultversion"),
});

/**
 * The AWSHookDefaultVersionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHookDefaultVersionResource<
  Props = AWSHookDefaultVersionProps,
> extends ResourceDeclaration<
  typeof AWSHookDefaultVersionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSHookDefaultVersionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHookDefaultVersionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSHookDefaultVersionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSHookDefaultVersionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHookDefaultVersionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHookDefaultVersionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHookDefaultVersionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHookDefaultVersionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHookDefaultVersionResource(fields);
}

/**
 * The AWSHookDefaultVersion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHookDefaultVersion = Effect.fn("AWSHookDefaultVersion")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSHookDefaultVersionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSHookDefaultVersionPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSHookDefaultVersionResourceTypeSchema,
      {
        propsSchema: AWSHookDefaultVersionPropsSchema,
        requestSchema: AWSHookDefaultVersionRequestSchema,
        outputsSchema: AWSHookDefaultVersionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSHookDefaultVersionResource =
      createAWSHookDefaultVersionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
