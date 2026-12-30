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
    "^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:((schemamapping|matchingworkflow|idmappingworkflow|idnamespace)\\/[a-zA-Z_0-9-]{1,255})$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(entityresolution:[a-zA-Z0-9]+)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(\\\\d{12})|([a-z0-9\\\\.]+)$", "u"),
);

const VeniceGlobalArn = Schema.String.annotate({
  description:
    "Arn of the resource to which the policy statement is being attached.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-us-gov|aws-cn):entityresolution:[a-z]{2}-[a-z]{1,10}-[0-9]:[0-9]{12}:((schemamapping|matchingworkflow|idmappingworkflow|idnamespace)\\/[a-zA-Z_0-9-]{1,255})$",
    identifier: "VeniceGlobalArn",
  }),
);

const StatementId = Schema.String.annotate({
  description:
    "The Statement Id of the policy statement that is being attached.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[0-9A-Za-z]+$",
    identifier: "StatementId",
  }),
);

const StatementEffect = Schema.Literals(["Allow", "Deny"]).annotate({
  identifier: "StatementEffect",
});

const StatementAction = Schema.String.check(
  Schema.isMinCodePoints(3),
  Schema.isMaxCodePoints(64),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^(entityresolution:[a-zA-Z0-9]+)$",
    identifier: "StatementAction",
  }),
);

const StatementActionList = Schema.Array(StatementAction).annotate({
  identifier: "StatementActionList",
});

const StatementPrincipal = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(64),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^(\\\\d{12})|([a-z0-9\\\\.]+)$",
    identifier: "StatementPrincipal",
  }),
);

const StatementPrincipalList = Schema.Array(StatementPrincipal).annotate({
  identifier: "StatementPrincipalList",
});

const StatementCondition = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(40960).annotate({
    expected: "a string with at most 40960 code points",
    identifier: "StatementCondition",
  }),
);

const ResourceInputProperties = Schema.Struct({
  Arn: VeniceGlobalArn,
  StatementId: StatementId,
  Effect: Schema.optionalKey(StatementEffect),
  Action: Schema.optionalKey(StatementActionList),
  Principal: Schema.optionalKey(StatementPrincipalList),
  Condition: Schema.optionalKey(StatementCondition),
});

export type AWSPolicyStatementProps = typeof AWSPolicyStatementPropsSchema.Type;

export const AWSPolicyStatementResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "entityresolution",
    resource: "policystatement",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["StatementId"], ["Arn"]],
    },
    primaryIdentifier: ["/properties/Arn", "/properties/StatementId"],
  });

export const AWSPolicyStatementPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyStatementResourceSchema,
);

export type AWSPolicyStatementOutputs =
  typeof AWSPolicyStatementOutputsSchema.Type;

export const AWSPolicyStatementOutputsSchema = Schema.Struct({
  Arn: VeniceGlobalArn,
  StatementId: StatementId,
});

export type AWSPolicyStatementRequest =
  typeof AWSPolicyStatementRequestSchema.Type;

export const AWSPolicyStatementRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyStatementResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyStatementResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("entityresolution"),
  resource: Schema.tag("policystatement"),
});

/**
 * The AWSPolicyStatementResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyStatementResource<
  Props = AWSPolicyStatementProps,
> extends ResourceDeclaration<
  typeof AWSPolicyStatementResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput("Arn", AWSPolicyStatementOutputsSchema.fields.Arn);
  }
  /**
   * The StatementId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatementId() {
    return this.readOutput(
      "StatementId",
      AWSPolicyStatementOutputsSchema.fields.StatementId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyStatementOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPolicyStatementOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyStatementDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyStatementDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPolicyStatementResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyStatementResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyStatementResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyStatementResource(fields);
}

/**
 * The AWSPolicyStatement function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyStatement = Effect.fn("AWSPolicyStatement")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPolicyStatementProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPolicyStatementPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPolicyStatementResourceTypeSchema,
      {
        propsSchema: AWSPolicyStatementPropsSchema,
        requestSchema: AWSPolicyStatementRequestSchema,
        outputsSchema: AWSPolicyStatementOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPolicyStatementResource =
      createAWSPolicyStatementDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
