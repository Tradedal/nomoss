// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSSecurityConfigurationProps =
  typeof AWSSecurityConfigurationPropsSchema.Type;

export const AWSSecurityConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "emr",
    resource: "securityconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["SecurityConfiguration"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSSecurityConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the security configuration.",
      }),
    ),
    SecurityConfiguration: Schema.Union([
      Schema.Record(Schema.String, ResourceInputJsonSchema),
      Schema.String,
    ]).annotate({
      description: "The security configuration details in JSON format.",
    }),
  }),
  AWSSecurityConfigurationResourceSchema,
);

export type AWSSecurityConfigurationOutputs =
  typeof AWSSecurityConfigurationOutputsSchema.Type;

export const AWSSecurityConfigurationOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the security configuration.",
    }),
  ),
});

export type AWSSecurityConfigurationRequest =
  typeof AWSSecurityConfigurationRequestSchema.Type;

export const AWSSecurityConfigurationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the security configuration.",
    }),
  ),
  SecurityConfiguration: Schema.Union([
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
    Schema.String,
  ]).annotate({
    description: "The security configuration details in JSON format.",
  }),
});

/**
 * The AWSSecurityConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("emr"),
  resource: Schema.tag("securityconfiguration"),
});

/**
 * The AWSSecurityConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityConfigurationResource<
  Props = AWSSecurityConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSSecurityConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSSecurityConfigurationOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSecurityConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSecurityConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecurityConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityConfigurationResource(fields);
}

/**
 * The AWSSecurityConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityConfiguration = Effect.fn("AWSSecurityConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSecurityConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityConfigurationResourceTypeSchema,
      {
        propsSchema: AWSSecurityConfigurationPropsSchema,
        requestSchema: AWSSecurityConfigurationRequestSchema,
        outputsSchema: AWSSecurityConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityConfigurationResource =
      createAWSSecurityConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
