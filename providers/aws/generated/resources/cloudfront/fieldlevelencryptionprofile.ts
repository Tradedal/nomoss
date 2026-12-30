// Generated from the native AWS SDK schemas. Do not edit.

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

const FieldPatterns = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "FieldPatterns" });

const EncryptionEntity = Schema.Struct({
  PublicKeyId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("publickey"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["Id"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String,
  ]),
  ProviderId: Schema.String,
  FieldPatterns: FieldPatterns,
}).annotate({ identifier: "EncryptionEntity" });

const EncryptionEntities = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(EncryptionEntity)),
}).annotate({ identifier: "EncryptionEntities" });

const FieldLevelEncryptionProfileConfig = Schema.Struct({
  Name: Schema.String,
  CallerReference: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
  EncryptionEntities: EncryptionEntities,
}).annotate({ identifier: "FieldLevelEncryptionProfileConfig" });

const EncryptionEntity_1 = Schema.Struct({
  PublicKeyId: Schema.String,
  ProviderId: Schema.String,
  FieldPatterns: FieldPatterns,
}).annotate({ identifier: "EncryptionEntity_1" });

const EncryptionEntities_1 = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(EncryptionEntity_1)),
}).annotate({ identifier: "EncryptionEntities_1" });

const FieldLevelEncryptionProfileConfig_1 = Schema.Struct({
  Name: Schema.String,
  CallerReference: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
  EncryptionEntities: EncryptionEntities_1,
}).annotate({ identifier: "FieldLevelEncryptionProfileConfig_1" });

export type AWSFieldLevelEncryptionProfileProps =
  typeof AWSFieldLevelEncryptionProfilePropsSchema.Type;

export const AWSFieldLevelEncryptionProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "fieldlevelencryptionprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFieldLevelEncryptionProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
  }),
  AWSFieldLevelEncryptionProfileResourceSchema,
);

export type AWSFieldLevelEncryptionProfileOutputs =
  typeof AWSFieldLevelEncryptionProfileOutputsSchema.Type;

export const AWSFieldLevelEncryptionProfileOutputsSchema = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
});

export type AWSFieldLevelEncryptionProfileRequest =
  typeof AWSFieldLevelEncryptionProfileRequestSchema.Type;

export const AWSFieldLevelEncryptionProfileRequestSchema = Schema.Struct({
  FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig_1,
});

/**
 * The AWSFieldLevelEncryptionProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFieldLevelEncryptionProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("fieldlevelencryptionprofile"),
});

/**
 * The AWSFieldLevelEncryptionProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFieldLevelEncryptionProfileResource<
  Props = AWSFieldLevelEncryptionProfileProps,
> extends ResourceDeclaration<
  typeof AWSFieldLevelEncryptionProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      AWSFieldLevelEncryptionProfileOutputsSchema.fields.Id,
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      AWSFieldLevelEncryptionProfileOutputsSchema.fields.LastModifiedTime,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSFieldLevelEncryptionProfileOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSFieldLevelEncryptionProfileOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFieldLevelEncryptionProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFieldLevelEncryptionProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSFieldLevelEncryptionProfileResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFieldLevelEncryptionProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFieldLevelEncryptionProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFieldLevelEncryptionProfileResource(fields);
}

/**
 * The AWSFieldLevelEncryptionProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFieldLevelEncryptionProfile = Effect.fn(
  "AWSFieldLevelEncryptionProfile",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFieldLevelEncryptionProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSFieldLevelEncryptionProfilePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFieldLevelEncryptionProfileResourceTypeSchema,
    {
      propsSchema: AWSFieldLevelEncryptionProfilePropsSchema,
      requestSchema: AWSFieldLevelEncryptionProfileRequestSchema,
      outputsSchema: AWSFieldLevelEncryptionProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFieldLevelEncryptionProfileResource =
    createAWSFieldLevelEncryptionProfileDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
