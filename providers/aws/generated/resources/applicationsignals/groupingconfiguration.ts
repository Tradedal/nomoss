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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const GroupingString = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128).annotate({
    expected: "a string with at most 128 code points",
    identifier: "GroupingString",
  }),
);

const GroupingAttributeDefinition = Schema.Struct({
  GroupingName: GroupingString,
  GroupingSourceKeys: Schema.Array(GroupingString).check(Schema.isMinLength(1)),
  DefaultGroupingValue: Schema.optionalKey(GroupingString),
}).annotate({ identifier: "GroupingAttributeDefinition" });

const GroupingAttributeDefinitions = Schema.Array(
  GroupingAttributeDefinition,
).annotate({ identifier: "GroupingAttributeDefinitions" });

const ResourceInputProperties = Schema.Struct({
  GroupingAttributeDefinitions: GroupingAttributeDefinitions,
});

const Timestamp = Schema.String.annotate({ identifier: "Timestamp" });

const AccountId = Schema.String.annotate({
  description: "The identifier for the specified AWS account.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[0-9]{12}$",
    identifier: "AccountId",
  }),
);

export type AWSGroupingConfigurationProps =
  typeof AWSGroupingConfigurationPropsSchema.Type;

export const AWSGroupingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "applicationsignals",
    resource: "groupingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSGroupingConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGroupingConfigurationResourceSchema,
);

export type AWSGroupingConfigurationOutputs =
  typeof AWSGroupingConfigurationOutputsSchema.Type;

export const AWSGroupingConfigurationOutputsSchema = Schema.Struct({
  UpdatedAt: Schema.optionalKey(Timestamp),
  AccountId: Schema.optionalKey(AccountId),
});

export type AWSGroupingConfigurationRequest =
  typeof AWSGroupingConfigurationRequestSchema.Type;

export const AWSGroupingConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSGroupingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGroupingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("applicationsignals"),
  resource: Schema.tag("groupingconfiguration"),
});

/**
 * The AWSGroupingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGroupingConfigurationResource<
  Props = AWSGroupingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSGroupingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSGroupingConfigurationOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSGroupingConfigurationOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSGroupingConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSGroupingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSGroupingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGroupingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGroupingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGroupingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGroupingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGroupingConfigurationResource(fields);
}

/**
 * The AWSGroupingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGroupingConfiguration = Effect.fn("AWSGroupingConfiguration")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGroupingConfigurationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSGroupingConfigurationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGroupingConfigurationResourceTypeSchema,
      {
        propsSchema: AWSGroupingConfigurationPropsSchema,
        requestSchema: AWSGroupingConfigurationRequestSchema,
        outputsSchema: AWSGroupingConfigurationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGroupingConfigurationResource =
      createAWSGroupingConfigurationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
