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

const QueryArgProfile = Schema.Struct({
  QueryArg: Schema.String,
  ProfileId: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("cloudfront"),
          resource: Schema.Literal("fieldlevelencryptionprofile"),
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
}).annotate({ identifier: "QueryArgProfile" });

const QueryArgProfiles = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(QueryArgProfile)),
}).annotate({ identifier: "QueryArgProfiles" });

const QueryArgProfileConfig = Schema.Struct({
  ForwardWhenQueryArgProfileIsUnknown: Schema.Boolean,
  QueryArgProfiles: Schema.optionalKey(QueryArgProfiles),
}).annotate({ identifier: "QueryArgProfileConfig" });

const Format = Schema.Literal("URLEncoded").annotate({ identifier: "Format" });

const ContentTypeProfile = Schema.Struct({
  Format: Format,
  ProfileId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cloudfront"),
            resource: Schema.Literal("fieldlevelencryptionprofile"),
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
  ),
  ContentType: Schema.String,
}).annotate({ identifier: "ContentTypeProfile" });

const ContentTypeProfiles = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(ContentTypeProfile)),
}).annotate({ identifier: "ContentTypeProfiles" });

const ContentTypeProfileConfig = Schema.Struct({
  ForwardWhenContentTypeIsUnknown: Schema.Boolean,
  ContentTypeProfiles: Schema.optionalKey(ContentTypeProfiles),
}).annotate({ identifier: "ContentTypeProfileConfig" });

const FieldLevelEncryptionConfig = Schema.Struct({
  CallerReference: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
  QueryArgProfileConfig: Schema.optionalKey(QueryArgProfileConfig),
  ContentTypeProfileConfig: Schema.optionalKey(ContentTypeProfileConfig),
}).annotate({ identifier: "FieldLevelEncryptionConfig" });

const QueryArgProfile_1 = Schema.Struct({
  QueryArg: Schema.String,
  ProfileId: Schema.String,
}).annotate({ identifier: "QueryArgProfile_1" });

const QueryArgProfiles_1 = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(QueryArgProfile_1)),
}).annotate({ identifier: "QueryArgProfiles_1" });

const QueryArgProfileConfig_1 = Schema.Struct({
  ForwardWhenQueryArgProfileIsUnknown: Schema.Boolean,
  QueryArgProfiles: Schema.optionalKey(QueryArgProfiles_1),
}).annotate({ identifier: "QueryArgProfileConfig_1" });

const ContentTypeProfile_1 = Schema.Struct({
  Format: Format,
  ProfileId: Schema.optionalKey(Schema.String),
  ContentType: Schema.String,
}).annotate({ identifier: "ContentTypeProfile_1" });

const ContentTypeProfiles_1 = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(Schema.Array(ContentTypeProfile_1)),
}).annotate({ identifier: "ContentTypeProfiles_1" });

const ContentTypeProfileConfig_1 = Schema.Struct({
  ForwardWhenContentTypeIsUnknown: Schema.Boolean,
  ContentTypeProfiles: Schema.optionalKey(ContentTypeProfiles_1),
}).annotate({ identifier: "ContentTypeProfileConfig_1" });

const FieldLevelEncryptionConfig_1 = Schema.Struct({
  CallerReference: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
  QueryArgProfileConfig: Schema.optionalKey(QueryArgProfileConfig_1),
  ContentTypeProfileConfig: Schema.optionalKey(ContentTypeProfileConfig_1),
}).annotate({ identifier: "FieldLevelEncryptionConfig_1" });

export type AWSFieldLevelEncryptionConfigProps =
  typeof AWSFieldLevelEncryptionConfigPropsSchema.Type;

export const AWSFieldLevelEncryptionConfigResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "fieldlevelencryptionconfig",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSFieldLevelEncryptionConfigPropsSchema = annotateResourceSchema(
  Schema.Struct({ FieldLevelEncryptionConfig: FieldLevelEncryptionConfig }),
  AWSFieldLevelEncryptionConfigResourceSchema,
);

export type AWSFieldLevelEncryptionConfigOutputs =
  typeof AWSFieldLevelEncryptionConfigOutputsSchema.Type;

export const AWSFieldLevelEncryptionConfigOutputsSchema = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
});

export type AWSFieldLevelEncryptionConfigRequest =
  typeof AWSFieldLevelEncryptionConfigRequestSchema.Type;

export const AWSFieldLevelEncryptionConfigRequestSchema = Schema.Struct({
  FieldLevelEncryptionConfig: FieldLevelEncryptionConfig_1,
});

/**
 * The AWSFieldLevelEncryptionConfigResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFieldLevelEncryptionConfigResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("fieldlevelencryptionconfig"),
});

/**
 * The AWSFieldLevelEncryptionConfigResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFieldLevelEncryptionConfigResource<
  Props = AWSFieldLevelEncryptionConfigProps,
> extends ResourceDeclaration<
  typeof AWSFieldLevelEncryptionConfigResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      AWSFieldLevelEncryptionConfigOutputsSchema.fields.Id,
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      AWSFieldLevelEncryptionConfigOutputsSchema.fields.LastModifiedTime,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSFieldLevelEncryptionConfigOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSFieldLevelEncryptionConfigOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSFieldLevelEncryptionConfigDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFieldLevelEncryptionConfigDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSFieldLevelEncryptionConfigResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFieldLevelEncryptionConfigResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFieldLevelEncryptionConfigResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFieldLevelEncryptionConfigResource(fields);
}

/**
 * The AWSFieldLevelEncryptionConfig function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFieldLevelEncryptionConfig = Effect.fn(
  "AWSFieldLevelEncryptionConfig",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFieldLevelEncryptionConfigProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSFieldLevelEncryptionConfigPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFieldLevelEncryptionConfigResourceTypeSchema,
    {
      propsSchema: AWSFieldLevelEncryptionConfigPropsSchema,
      requestSchema: AWSFieldLevelEncryptionConfigRequestSchema,
      outputsSchema: AWSFieldLevelEncryptionConfigOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFieldLevelEncryptionConfigResource =
    createAWSFieldLevelEncryptionConfigDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
