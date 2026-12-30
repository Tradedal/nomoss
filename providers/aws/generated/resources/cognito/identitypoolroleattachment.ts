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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const ResourceInputItems = Schema.Array(
  Schema.Json.annotate({ expected: "JSON value" }),
);

const MappingRule = Schema.Struct({
  Claim: Schema.String,
  MatchType: Schema.String,
  RoleARN: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "MappingRule" });

const RulesConfigurationType = Schema.Struct({
  Rules: Schema.Array(MappingRule),
}).annotate({ identifier: "RulesConfigurationType" });

const RoleMapping = Schema.Struct({
  Type: Schema.String,
  AmbiguousRoleResolution: Schema.optionalKey(Schema.String),
  RulesConfiguration: Schema.optionalKey(RulesConfigurationType),
  IdentityProvider: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RoleMapping" });

const ResourceInputAlternatives = Schema.Union([
  Schema.Null,
  Schema.String,
  Schema.Finite,
  Schema.Boolean,
  Schema.Record(Schema.String.check(resourcePattern_1), RoleMapping),
  Schema.Array(Schema.Json.annotate({ expected: "JSON value" })),
]);

export type AWSIdentityPoolRoleAttachmentProps =
  typeof AWSIdentityPoolRoleAttachmentPropsSchema.Type;

export const AWSIdentityPoolRoleAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "identitypoolroleattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IdentityPoolId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSIdentityPoolRoleAttachmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdentityPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("identitypool"),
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
    Roles: Schema.optionalKey(
      Schema.Union([
        Schema.Null,
        Schema.String,
        Schema.Finite,
        Schema.Boolean,
        Schema.Record(
          Schema.String.check(resourcePattern_1),
          Schema.Union([
            Schema.String,
            ResourceOutputSchema(Schema.String).annotate({
              expected: "ResourceOutput",
            }),
          ]),
        ),
        ResourceInputItems,
      ]),
    ),
    RoleMappings: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSIdentityPoolRoleAttachmentResourceSchema,
);

export type AWSIdentityPoolRoleAttachmentOutputs =
  typeof AWSIdentityPoolRoleAttachmentOutputsSchema.Type;

export const AWSIdentityPoolRoleAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSIdentityPoolRoleAttachmentRequest =
  typeof AWSIdentityPoolRoleAttachmentRequestSchema.Type;

export const AWSIdentityPoolRoleAttachmentRequestSchema = Schema.Struct({
  IdentityPoolId: Schema.String,
  Roles: Schema.optionalKey(
    Schema.Union([
      Schema.Null,
      Schema.String,
      Schema.Finite,
      Schema.Boolean,
      Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
      ResourceInputItems,
    ]),
  ),
  RoleMappings: Schema.optionalKey(ResourceInputAlternatives),
});

/**
 * The AWSIdentityPoolRoleAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityPoolRoleAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cognito"),
  resource: Schema.tag("identitypoolroleattachment"),
});

/**
 * The AWSIdentityPoolRoleAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityPoolRoleAttachmentResource<
  Props = AWSIdentityPoolRoleAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSIdentityPoolRoleAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSIdentityPoolRoleAttachmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSIdentityPoolRoleAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSIdentityPoolRoleAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSIdentityPoolRoleAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityPoolRoleAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSIdentityPoolRoleAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityPoolRoleAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityPoolRoleAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityPoolRoleAttachmentResource(fields);
}

/**
 * The AWSIdentityPoolRoleAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentityPoolRoleAttachment = Effect.fn(
  "AWSIdentityPoolRoleAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIdentityPoolRoleAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSIdentityPoolRoleAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIdentityPoolRoleAttachmentResourceTypeSchema,
    {
      propsSchema: AWSIdentityPoolRoleAttachmentPropsSchema,
      requestSchema: AWSIdentityPoolRoleAttachmentRequestSchema,
      outputsSchema: AWSIdentityPoolRoleAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIdentityPoolRoleAttachmentResource =
    createAWSIdentityPoolRoleAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
