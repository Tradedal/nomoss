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
    "^aws:PrincipalTag\\/qbusiness-dataaccessor:[a-zA-Z]+",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^qbusiness:[a-zA-Z]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:iam::[0-9]{12}:role\\/[a-zA-Z0-9_/+=,.@-]+$",
    "u",
  ),
);

const Condition = Schema.Struct({
  ConditionOperator: Schema.Literal("StringEquals"),
  ConditionKey: Schema.String.check(resourcePattern_1),
  ConditionValues: Schema.Array(Schema.String).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
}).annotate({ identifier: "Condition" });

const ResourceInputProperties = Schema.Struct({
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  StatementId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
  Actions: Schema.Array(Schema.String.check(resourcePattern_4)).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
  Conditions: Schema.optionalKey(
    Schema.Array(Condition).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(10),
    ),
  ),
  Principal: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1284),
    resourcePattern_5,
  ),
});

export type AWSPermissionProps = typeof AWSPermissionPropsSchema.Type;

export const AWSPermissionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "qbusiness",
  resource: "permission",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ApplicationId"],
      ["StatementId"],
      ["Actions"],
      ["Principal"],
      ["Conditions"],
    ],
  },
  primaryIdentifier: ["/properties/ApplicationId", "/properties/StatementId"],
});

export const AWSPermissionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPermissionResourceSchema,
);

export type AWSPermissionOutputs = typeof AWSPermissionOutputsSchema.Type;

export const AWSPermissionOutputsSchema = Schema.Struct({
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_2,
  ),
  StatementId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_3,
  ),
});

export type AWSPermissionRequest = typeof AWSPermissionRequestSchema.Type;

export const AWSPermissionRequestSchema = ResourceInputProperties;

/**
 * The AWSPermissionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPermissionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("permission"),
});

/**
 * The AWSPermissionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPermissionResource<
  Props = AWSPermissionProps,
> extends ResourceDeclaration<
  typeof AWSPermissionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSPermissionOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The StatementId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatementId() {
    return this.readOutput(
      "StatementId",
      AWSPermissionOutputsSchema.fields.StatementId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPermissionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPermissionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPermissionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPermissionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPermissionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPermissionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPermissionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPermissionResource(fields);
}

/**
 * The AWSPermission function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPermission = Effect.fn("AWSPermission")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPermissionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPermissionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPermissionResourceTypeSchema,
    {
      propsSchema: AWSPermissionPropsSchema,
      requestSchema: AWSPermissionRequestSchema,
      outputsSchema: AWSPermissionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPermissionResource = createAWSPermissionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
