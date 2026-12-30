// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const TargetExperimentTemplateId = Schema.String.annotate({
  description: "The ID of the experiment template.",
  identifier: "TargetExperimentTemplateId",
});

const TargetAccountId = Schema.String.annotate({
  description: "The AWS account ID of the target account.",
}).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "TargetAccountId",
  }),
);

const TargetAccountRoleArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of an IAM role for the target account.",
}).check(
  Schema.isMaxCodePoints(1224).annotate({
    expected: "a string with at most 1224 code points",
    identifier: "TargetAccountRoleArn",
  }),
);

const TargetAccountConfigurationDescription = Schema.String.annotate({
  description: "The description of the target account.",
}).check(
  Schema.isMaxCodePoints(512).annotate({
    expected: "a string with at most 512 code points",
    identifier: "TargetAccountConfigurationDescription",
  }),
);

const ResourceInputProperties = Schema.Struct({
  ExperimentTemplateId: TargetExperimentTemplateId,
  AccountId: TargetAccountId,
  RoleArn: TargetAccountRoleArn,
  Description: Schema.optionalKey(TargetAccountConfigurationDescription),
});

export type AWSTargetAccountConfigurationProps =
  typeof AWSTargetAccountConfigurationPropsSchema.Type;

export const AWSTargetAccountConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "fis",
    resource: "targetaccountconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ExperimentTemplateId"], ["AccountId"]],
    },
    primaryIdentifier: [
      "/properties/ExperimentTemplateId",
      "/properties/AccountId",
    ],
  });

export const AWSTargetAccountConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTargetAccountConfigurationResourceSchema,
);

export type AWSTargetAccountConfigurationOutputs =
  typeof AWSTargetAccountConfigurationOutputsSchema.Type;

export const AWSTargetAccountConfigurationOutputsSchema = Schema.Struct({
  ExperimentTemplateId: TargetExperimentTemplateId,
  AccountId: TargetAccountId,
});

export type AWSTargetAccountConfigurationRequest =
  typeof AWSTargetAccountConfigurationRequestSchema.Type;

export const AWSTargetAccountConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTargetAccountConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTargetAccountConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("fis"),
  resource: Schema.tag("targetaccountconfiguration"),
});

/**
 * The AWSTargetAccountConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTargetAccountConfigurationResource<
  Props = AWSTargetAccountConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSTargetAccountConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ExperimentTemplateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExperimentTemplateId() {
    return this.readOutput(
      "ExperimentTemplateId",
      AWSTargetAccountConfigurationOutputsSchema.fields.ExperimentTemplateId,
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      AWSTargetAccountConfigurationOutputsSchema.fields.AccountId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTargetAccountConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTargetAccountConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTargetAccountConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTargetAccountConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTargetAccountConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTargetAccountConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTargetAccountConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTargetAccountConfigurationResource(fields);
}

/**
 * The AWSTargetAccountConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTargetAccountConfiguration = Effect.fn(
  "AWSTargetAccountConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTargetAccountConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTargetAccountConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTargetAccountConfigurationResourceTypeSchema,
    {
      propsSchema: AWSTargetAccountConfigurationPropsSchema,
      requestSchema: AWSTargetAccountConfigurationRequestSchema,
      outputsSchema: AWSTargetAccountConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTargetAccountConfigurationResource =
    createAWSTargetAccountConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
