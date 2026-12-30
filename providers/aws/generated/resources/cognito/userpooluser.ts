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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const AttributeType = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AttributeType" });

const ResourceInputItems = Schema.Array(AttributeType);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const ResourceInputItems_2 = Schema.Array(AttributeType);

export type AWSUserPoolUserProps = typeof AWSUserPoolUserPropsSchema.Type;

export const AWSUserPoolUserResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpooluser",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DesiredDeliveryMediums"],
        ["ForceAliasCreation"],
        ["UserAttributes"],
        ["Username"],
        ["UserPoolId"],
        ["ValidationData"],
        ["ClientMetadata"],
        ["MessageAction"],
      ],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/Username"],
  });

export const AWSUserPoolUserPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ValidationData: Schema.optionalKey(ResourceInputItems),
    UserPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("userpool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Username: Schema.optionalKey(Schema.String),
    MessageAction: Schema.optionalKey(Schema.String),
    ClientMetadata: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ),
    ),
    DesiredDeliveryMediums: Schema.optionalKey(ResourceInputItems_1),
    ForceAliasCreation: Schema.optionalKey(Schema.Boolean),
    UserAttributes: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSUserPoolUserResourceSchema,
);

export type AWSUserPoolUserOutputs = typeof AWSUserPoolUserOutputsSchema.Type;

export const AWSUserPoolUserOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Username: Schema.optionalKey(Schema.String),
});

export type AWSUserPoolUserRequest = typeof AWSUserPoolUserRequestSchema.Type;

export const AWSUserPoolUserRequestSchema = Schema.Struct({
  ValidationData: Schema.optionalKey(ResourceInputItems),
  UserPoolId: Schema.String,
  Username: Schema.optionalKey(Schema.String),
  MessageAction: Schema.optionalKey(Schema.String),
  ClientMetadata: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
  DesiredDeliveryMediums: Schema.optionalKey(ResourceInputItems_1),
  ForceAliasCreation: Schema.optionalKey(Schema.Boolean),
  UserAttributes: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSUserPoolUserResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolUserResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("userpooluser"),
});

/**
 * The AWSUserPoolUserResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolUserResource<
  Props = AWSUserPoolUserProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolUserResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolUserOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The Username getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Username() {
    return this.readOutput(
      "Username",
      Schema.requiredKey(AWSUserPoolUserOutputsSchema.fields.Username),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSUserPoolUserOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSUserPoolUserOutputsSchema.fields, name);
  }
}

/**
 * The createAWSUserPoolUserDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolUserDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserPoolUserResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolUserResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolUserResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolUserResource(fields);
}

/**
 * The AWSUserPoolUser function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolUser = Effect.fn("AWSUserPoolUser")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolUserProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSUserPoolUserPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolUserResourceTypeSchema,
    {
      propsSchema: AWSUserPoolUserPropsSchema,
      requestSchema: AWSUserPoolUserRequestSchema,
      outputsSchema: AWSUserPoolUserOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolUserResource = createAWSUserPoolUserDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
