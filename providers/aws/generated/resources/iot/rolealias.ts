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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w=,@-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).check(Schema.isUnique());

export type AWSRoleAliasProps = typeof AWSRoleAliasPropsSchema.Type;

export const AWSRoleAliasResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "rolealias",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RoleAlias"]],
  },
  primaryIdentifier: ["/properties/RoleAlias"],
});

export const AWSRoleAliasPropsSchema = annotateResourceSchema(
  Schema.Struct({
    RoleAlias: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_2,
      ),
    ),
    RoleArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_3,
      ),
    ]),
    CredentialDurationSeconds: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(900),
        Schema.isLessThanOrEqualTo(43200),
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSRoleAliasResourceSchema,
);

export type AWSRoleAliasOutputs = typeof AWSRoleAliasOutputsSchema.Type;

export const AWSRoleAliasOutputsSchema = Schema.Struct({
  RoleAliasArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  RoleAlias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSRoleAliasRequest = typeof AWSRoleAliasRequestSchema.Type;

export const AWSRoleAliasRequestSchema = Schema.Struct({
  RoleAlias: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  CredentialDurationSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(900),
      Schema.isLessThanOrEqualTo(43200),
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSRoleAliasResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRoleAliasResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("rolealias"),
});

/**
 * The AWSRoleAliasResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRoleAliasResource<
  Props = AWSRoleAliasProps,
> extends ResourceDeclaration<
  typeof AWSRoleAliasResourceTypeSchema.Type,
  Props
> {
  /**
   * The RoleAliasArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoleAliasArn() {
    return this.readOutput(
      "RoleAliasArn",
      Schema.requiredKey(AWSRoleAliasOutputsSchema.fields.RoleAliasArn),
    );
  }
  /**
   * The RoleAlias getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoleAlias() {
    return this.readOutput(
      "RoleAlias",
      Schema.requiredKey(AWSRoleAliasOutputsSchema.fields.RoleAlias),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRoleAliasOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRoleAliasOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRoleAliasDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRoleAliasDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRoleAliasResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRoleAliasResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRoleAliasResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRoleAliasResource(fields);
}

/**
 * The AWSRoleAlias function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoleAlias = Effect.fn("AWSRoleAlias")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRoleAliasProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRoleAliasPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRoleAliasResourceTypeSchema,
    {
      propsSchema: AWSRoleAliasPropsSchema,
      requestSchema: AWSRoleAliasRequestSchema,
      outputsSchema: AWSRoleAliasOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRoleAliasResource = createAWSRoleAliasDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
