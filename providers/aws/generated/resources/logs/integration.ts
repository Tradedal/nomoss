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
  new globalThis.RegExp("[\\w#+=/:,.@-]*\\*?", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const Arn = Schema.String.check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [\\w#+=/:,.@-]*\\*?",
    identifier: "Arn",
  }),
);

const OpenSearchResourceConfig = Schema.Struct({
  KmsKeyArn: Schema.optionalKey(Arn),
  DataSourceRoleArn: Arn,
  DashboardViewerPrincipals: Schema.Array(Arn),
  ApplicationARN: Schema.optionalKey(Arn),
  RetentionDays: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3650),
    ),
  ),
}).annotate({ identifier: "OpenSearchResourceConfig" });

const ResourceInputProperties = Schema.Struct({
  IntegrationName: Schema.String.annotate({
    description:
      "User provided identifier for integration, unique to the user account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_2,
  ),
  IntegrationType: Schema.Literal("OPENSEARCH").annotate({
    description: "The type of the Integration.",
  }),
  ResourceConfig: Schema.Struct({
    OpenSearchResourceConfig: Schema.optionalKey(OpenSearchResourceConfig),
  }).annotate({
    description: "OpenSearchResourceConfig for the given Integration",
  }),
});

export type AWSIntegrationProps = typeof AWSIntegrationPropsSchema.Type;

export const AWSIntegrationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "logs",
    resource: "integration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [
        ["IntegrationName"],
        ["IntegrationType"],
        ["ResourceConfig"],
      ],
    },
    primaryIdentifier: ["/properties/IntegrationName"],
  },
);

export const AWSIntegrationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIntegrationResourceSchema,
);

export type AWSIntegrationOutputs = typeof AWSIntegrationOutputsSchema.Type;

export const AWSIntegrationOutputsSchema = Schema.Struct({
  IntegrationStatus: Schema.optionalKey(
    Schema.Literals(["PROVISIONING", "ACTIVE", "FAILED"]).annotate({
      description: "Status of creation for the Integration and its resources",
    }),
  ),
  IntegrationName: Schema.String.annotate({
    description:
      "User provided identifier for integration, unique to the user account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_2,
  ),
});

export type AWSIntegrationRequest = typeof AWSIntegrationRequestSchema.Type;

export const AWSIntegrationRequestSchema = ResourceInputProperties;

/**
 * The AWSIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("integration"),
});

/**
 * The AWSIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntegrationResource<
  Props = AWSIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The IntegrationStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationStatus() {
    return this.readOutput(
      "IntegrationStatus",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.IntegrationStatus),
    );
  }
  /**
   * The IntegrationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IntegrationName() {
    return this.readOutput(
      "IntegrationName",
      AWSIntegrationOutputsSchema.fields.IntegrationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIntegrationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntegrationResource(fields);
}

/**
 * The AWSIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntegration = Effect.fn("AWSIntegration")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIntegrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIntegrationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIntegrationResourceTypeSchema,
    {
      propsSchema: AWSIntegrationPropsSchema,
      requestSchema: AWSIntegrationRequestSchema,
      outputsSchema: AWSIntegrationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIntegrationResource = createAWSIntegrationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
