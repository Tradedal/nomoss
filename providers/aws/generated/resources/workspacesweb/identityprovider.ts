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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^_][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36}){2,}$",
    "u",
  ),
);

const IdentityProviderDetails = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "IdentityProviderDetails" });

const IdentityProviderType = Schema.Literals([
  "SAML",
  "Facebook",
  "Google",
  "LoginWithAmazon",
  "SignInWithApple",
  "OIDC",
]).annotate({ identifier: "IdentityProviderType" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const IdentityProviderDetails_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMaxCodePoints(131072), resourcePattern_1),
).annotate({ identifier: "IdentityProviderDetails_1" });

export type AWSIdentityProviderProps =
  typeof AWSIdentityProviderPropsSchema.Type;

export const AWSIdentityProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspacesweb",
    resource: "identityprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PortalArn"]],
    },
    primaryIdentifier: ["/properties/IdentityProviderArn"],
  });

export const AWSIdentityProviderPropsSchema = annotateResourceSchema(
  Schema.Struct({
    IdentityProviderDetails: IdentityProviderDetails,
    IdentityProviderName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_3,
    ),
    IdentityProviderType: IdentityProviderType,
    PortalArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_4,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSIdentityProviderResourceSchema,
);

export type AWSIdentityProviderOutputs =
  typeof AWSIdentityProviderOutputsSchema.Type;

export const AWSIdentityProviderOutputsSchema = Schema.Struct({
  IdentityProviderArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
});

export type AWSIdentityProviderRequest =
  typeof AWSIdentityProviderRequestSchema.Type;

export const AWSIdentityProviderRequestSchema = Schema.Struct({
  IdentityProviderDetails: IdentityProviderDetails_1,
  IdentityProviderName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
    resourcePattern_3,
  ),
  IdentityProviderType: IdentityProviderType,
  PortalArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSIdentityProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentityProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspacesweb"),
  resource: Schema.tag("identityprovider"),
});

/**
 * The AWSIdentityProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentityProviderResource<
  Props = AWSIdentityProviderProps,
> extends ResourceDeclaration<
  typeof AWSIdentityProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The IdentityProviderArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentityProviderArn() {
    return this.readOutput(
      "IdentityProviderArn",
      Schema.requiredKey(
        AWSIdentityProviderOutputsSchema.fields.IdentityProviderArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdentityProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdentityProviderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdentityProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentityProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentityProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentityProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentityProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentityProviderResource(fields);
}

/**
 * The AWSIdentityProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentityProvider = Effect.fn("AWSIdentityProvider")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdentityProviderProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIdentityProviderPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdentityProviderResourceTypeSchema,
      {
        propsSchema: AWSIdentityProviderPropsSchema,
        requestSchema: AWSIdentityProviderRequestSchema,
        outputsSchema: AWSIdentityProviderOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdentityProviderResource =
      createAWSIdentityProviderDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
