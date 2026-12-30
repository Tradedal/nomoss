// Generated from the native AWS SDK schemas. Do not edit.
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
  new globalThis.RegExp("^d[a-z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^", "u"));

export type AWSBackendEnvironmentProps =
  typeof AWSBackendEnvironmentPropsSchema.Type;

export const AWSBackendEnvironmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "amplify",
    resource: "backendenvironment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["AppId"],
        ["EnvironmentName"],
        ["StackName"],
        ["DeploymentArtifacts"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSBackendEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("app"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AppId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(20),
        resourcePattern_1,
      ),
    ]),
    EnvironmentName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
    StackName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_2,
      ),
    ),
    DeploymentArtifacts: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1000),
        resourcePattern_2,
      ),
    ),
  }),
  AWSBackendEnvironmentResourceSchema,
);

export type AWSBackendEnvironmentOutputs =
  typeof AWSBackendEnvironmentOutputsSchema.Type;

export const AWSBackendEnvironmentOutputsSchema = Schema.Struct({
  Arn: Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_1,
  ),
  EnvironmentName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
});

export type AWSBackendEnvironmentRequest =
  typeof AWSBackendEnvironmentRequestSchema.Type;

export const AWSBackendEnvironmentRequestSchema = Schema.Struct({
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_1,
  ),
  EnvironmentName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  StackName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  DeploymentArtifacts: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
      resourcePattern_2,
    ),
  ),
});

/**
 * The AWSBackendEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBackendEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplify"),
  resource: Schema.tag("backendenvironment"),
});

/**
 * The AWSBackendEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBackendEnvironmentResource<
  Props = AWSBackendEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSBackendEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      AWSBackendEnvironmentOutputsSchema.fields.Arn,
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput(
      "AppId",
      AWSBackendEnvironmentOutputsSchema.fields.AppId,
    );
  }
  /**
   * The EnvironmentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentName() {
    return this.readOutput(
      "EnvironmentName",
      AWSBackendEnvironmentOutputsSchema.fields.EnvironmentName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBackendEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSBackendEnvironmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSBackendEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBackendEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBackendEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBackendEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBackendEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBackendEnvironmentResource(fields);
}

/**
 * The AWSBackendEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBackendEnvironment = Effect.fn("AWSBackendEnvironment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSBackendEnvironmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSBackendEnvironmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSBackendEnvironmentResourceTypeSchema,
      {
        propsSchema: AWSBackendEnvironmentPropsSchema,
        requestSchema: AWSBackendEnvironmentRequestSchema,
        outputsSchema: AWSBackendEnvironmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSBackendEnvironmentResource =
      createAWSBackendEnvironmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
