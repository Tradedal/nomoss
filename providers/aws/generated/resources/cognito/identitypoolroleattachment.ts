// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSIdentityPoolRoleAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("identitypoolroleattachment"),
});

/**
 * The AWSIdentityPoolRoleAttachmentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSIdentityPoolRoleAttachmentResource<
  Props = AWSIdentityPoolRoleAttachmentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "identitypoolroleattachment";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "cognito",
        resource: "identitypoolroleattachment",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSIdentityPoolRoleAttachmentOutputs>["Id"] {
    const value: Required<AWSIdentityPoolRoleAttachmentOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(
          AWSIdentityPoolRoleAttachmentOutputsSchema.fields.Id,
        ),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<
    Name extends keyof typeof AWSIdentityPoolRoleAttachmentOutputsSchema.fields,
  >(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSIdentityPoolRoleAttachmentOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSIdentityPoolRoleAttachmentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSIdentityPoolRoleAttachmentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityPoolRoleAttachmentResource<Props> {
  const resource: AWSIdentityPoolRoleAttachmentResource<Props> =
    new AWSIdentityPoolRoleAttachmentResource<Props>(key, props, binding);
  return resource;
}

export const AWSIdentityPoolRoleAttachment = Effect.fn(
  "AWSIdentityPoolRoleAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSIdentityPoolRoleAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(
    AWSIdentityPoolRoleAttachmentPropsSchema,
  )(input.props);
  yield* declaration.registerEntity(
    AWSIdentityPoolRoleAttachmentResourceTypeSchema,
    {
      propsSchema: AWSIdentityPoolRoleAttachmentPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSIdentityPoolRoleAttachmentRequestSchema,
      outputsSchema: AWSIdentityPoolRoleAttachmentOutputsSchema,
      props,
    },
  );
  const resource: AWSIdentityPoolRoleAttachmentResource =
    createAWSIdentityPoolRoleAttachmentDeclaration(
      key,
      props,
      declaration.outputs,
    );
  return resource;
});
