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
  new globalThis.RegExp("[a-f0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const MappingRule = Schema.Struct({ Specifier: Schema.String }).annotate({
  identifier: "MappingRule",
});

const CertificateField = Schema.Literals([
  "x509Subject",
  "x509Issuer",
  "x509SAN",
]).annotate({ identifier: "CertificateField" });

const AttributeMapping = Schema.Struct({
  MappingRules: Schema.Array(MappingRule),
  CertificateField: CertificateField,
}).annotate({ identifier: "AttributeMapping" });

const ResourceInputItems_2 = Schema.Array(AttributeMapping);

export type AWSProfileProps = typeof AWSProfilePropsSchema.Type;

export const AWSProfileResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rolesanywhere",
  resource: "profile",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RequireInstanceProperties"]],
  },
  primaryIdentifier: ["/properties/ProfileId"],
});

export const AWSProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DurationSeconds: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(900),
        Schema.isLessThanOrEqualTo(43200),
      ),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean),
    ManagedPolicyArns: Schema.optionalKey(ResourceInputItems),
    Name: Schema.String,
    RequireInstanceProperties: Schema.optionalKey(Schema.Boolean),
    RoleArns: Schema.Array(
      Schema.Union([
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
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(1011),
        ),
      ]),
    ),
    SessionPolicy: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    AttributeMappings: Schema.optionalKey(ResourceInputItems_2),
    AcceptRoleSessionName: Schema.optionalKey(Schema.Boolean),
  }),
  AWSProfileResourceSchema,
);

export type AWSProfileOutputs = typeof AWSProfileOutputsSchema.Type;

export const AWSProfileOutputsSchema = Schema.Struct({
  ProfileId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  ProfileArn: Schema.optionalKey(Schema.String),
});

export type AWSProfileRequest = typeof AWSProfileRequestSchema.Type;

export const AWSProfileRequestSchema = Schema.Struct({
  DurationSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(900),
      Schema.isLessThanOrEqualTo(43200),
    ),
  ),
  Enabled: Schema.optionalKey(Schema.Boolean),
  ManagedPolicyArns: Schema.optionalKey(ResourceInputItems),
  Name: Schema.String,
  RequireInstanceProperties: Schema.optionalKey(Schema.Boolean),
  RoleArns: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1011)),
  ),
  SessionPolicy: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  AttributeMappings: Schema.optionalKey(ResourceInputItems_2),
  AcceptRoleSessionName: Schema.optionalKey(Schema.Boolean),
});

/**
 * The AWSProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rolesanywhere"),
  resource: Schema.tag("profile"),
});

/**
 * The AWSProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSProfileResource<
  Props = AWSProfileProps,
> extends ResourceDeclaration<typeof AWSProfileResourceTypeSchema.Type, Props> {
  /**
   * The ProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileId() {
    return this.readOutput(
      "ProfileId",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ProfileId),
    );
  }
  /**
   * The ProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ProfileArn() {
    return this.readOutput(
      "ProfileArn",
      Schema.requiredKey(AWSProfileOutputsSchema.fields.ProfileArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSProfileOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSProfileResource(fields);
}

/**
 * The AWSProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSProfile = Effect.fn("AWSProfile")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSProfileProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSProfilePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSProfileResourceTypeSchema,
    {
      propsSchema: AWSProfilePropsSchema,
      requestSchema: AWSProfileRequestSchema,
      outputsSchema: AWSProfileOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSProfileResource = createAWSProfileDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
