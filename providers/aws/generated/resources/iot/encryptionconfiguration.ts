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

const ResourceInputProperties = Schema.Struct({
  EncryptionType: Schema.Literals([
    "CUSTOMER_MANAGED_KMS_KEY",
    "AWS_OWNED_KMS_KEY",
  ]),
  KmsAccessRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
    ),
  ),
});

export type AWSEncryptionConfigurationProps =
  typeof AWSEncryptionConfigurationPropsSchema.Type;

export const AWSEncryptionConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "encryptionconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSEncryptionConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEncryptionConfigurationResourceSchema,
);

export type AWSEncryptionConfigurationOutputs =
  typeof AWSEncryptionConfigurationOutputsSchema.Type;

export const AWSEncryptionConfigurationOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(Schema.String),
  ConfigurationDetails: Schema.optionalKey(
    Schema.Struct({
      ConfigurationStatus: Schema.optionalKey(
        Schema.Literals(["HEALTHY", "UNHEALTHY"]),
      ),
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
    }),
  ),
  LastModifiedDate: Schema.optionalKey(Schema.String),
});

export type AWSEncryptionConfigurationRequest =
  typeof AWSEncryptionConfigurationRequestSchema.Type;

export const AWSEncryptionConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSEncryptionConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEncryptionConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("encryptionconfiguration"),
});

/**
 * The AWSEncryptionConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEncryptionConfigurationResource<
  Props = AWSEncryptionConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSEncryptionConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSEncryptionConfigurationOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The ConfigurationDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationDetails() {
    return this.readOutput(
      "ConfigurationDetails",
      Schema.requiredKey(
        AWSEncryptionConfigurationOutputsSchema.fields.ConfigurationDetails,
      ),
    );
  }
  /**
   * The LastModifiedDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedDate() {
    return this.readOutput(
      "LastModifiedDate",
      Schema.requiredKey(
        AWSEncryptionConfigurationOutputsSchema.fields.LastModifiedDate,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSEncryptionConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSEncryptionConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSEncryptionConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEncryptionConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEncryptionConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEncryptionConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEncryptionConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEncryptionConfigurationResource(fields);
}

/**
 * The AWSEncryptionConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEncryptionConfiguration = Effect.fn(
  "AWSEncryptionConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEncryptionConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSEncryptionConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEncryptionConfigurationResourceTypeSchema,
    {
      propsSchema: AWSEncryptionConfigurationPropsSchema,
      requestSchema: AWSEncryptionConfigurationRequestSchema,
      outputsSchema: AWSEncryptionConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEncryptionConfigurationResource =
    createAWSEncryptionConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
