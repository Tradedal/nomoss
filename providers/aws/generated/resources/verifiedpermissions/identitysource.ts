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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^([_a-zA-Z][_a-zA-Z0-9]*::)*[_a-zA-Z][_a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-zA-Z0-9-]+:cognito-idp:(([a-zA-Z0-9-]+:\\d{12}:userpool\\/[\\w-]+_[0-9a-zA-Z]+))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/.*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u"),
);

const CognitoGroupConfiguration = Schema.Struct({
  GroupEntityType: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
}).annotate({ identifier: "CognitoGroupConfiguration" });

const CognitoUserPoolConfiguration = Schema.Struct({
  UserPoolArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  ClientIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
  ),
  GroupConfiguration: Schema.optionalKey(CognitoGroupConfiguration),
}).annotate({ identifier: "CognitoUserPoolConfiguration" });

const OpenIdConnectGroupConfiguration = Schema.Struct({
  GroupClaim: Schema.String.check(Schema.isMinLength(1)),
  GroupEntityType: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
}).annotate({ identifier: "OpenIdConnectGroupConfiguration" });

const OpenIdConnectAccessTokenConfiguration = Schema.Struct({
  PrincipalIdClaim: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1)),
  ),
  Audiences: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(255)),
  ),
}).annotate({ identifier: "OpenIdConnectAccessTokenConfiguration" });

const OpenIdConnectIdentityTokenConfiguration = Schema.Struct({
  PrincipalIdClaim: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1)),
  ),
  ClientIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
  ),
}).annotate({ identifier: "OpenIdConnectIdentityTokenConfiguration" });

const OpenIdConnectTokenSelection = Schema.Union(
  [
    Schema.Struct({
      AccessTokenOnly: OpenIdConnectAccessTokenConfiguration,
    }).annotate({ title: "AccessTokenOnly" }),
    Schema.Struct({
      IdentityTokenOnly: OpenIdConnectIdentityTokenConfiguration,
    }).annotate({ title: "IdentityTokenOnly" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "OpenIdConnectTokenSelection" });

const OpenIdConnectConfiguration = Schema.Struct({
  Issuer: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
  EntityIdPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  ),
  GroupConfiguration: Schema.optionalKey(OpenIdConnectGroupConfiguration),
  TokenSelection: OpenIdConnectTokenSelection,
}).annotate({ identifier: "OpenIdConnectConfiguration" });

const IdentitySourceConfiguration = Schema.Union(
  [
    Schema.Struct({
      CognitoUserPoolConfiguration: CognitoUserPoolConfiguration,
    }).annotate({ title: "CognitoUserPoolConfiguration" }),
    Schema.Struct({
      OpenIdConnectConfiguration: OpenIdConnectConfiguration,
    }).annotate({ title: "OpenIdConnectConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IdentitySourceConfiguration" });

const ResourceInputProperties = Schema.Struct({
  Configuration: IdentitySourceConfiguration,
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_5,
  ),
  PrincipalEntityType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_3,
    ),
  ),
});

const OpenIdIssuer = Schema.Literal("COGNITO").annotate({
  identifier: "OpenIdIssuer",
});

const IdentitySourceDetails = Schema.Struct({
  ClientIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(1000)),
  ),
  UserPoolArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  DiscoveryUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  OpenIdIssuer: Schema.optionalKey(OpenIdIssuer),
}).annotate({ identifier: "IdentitySourceDetails" });

export type AWSIdentitySourceProps = typeof AWSIdentitySourcePropsSchema.Type;

export const AWSIdentitySourceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "verifiedpermissions",
    resource: "identitysource",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PolicyStoreId"]],
    },
    primaryIdentifier: [
      "/properties/IdentitySourceId",
      "/properties/PolicyStoreId",
    ],
  });

export const AWSIdentitySourcePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIdentitySourceResourceSchema,
);

export type AWSIdentitySourceOutputs =
  typeof AWSIdentitySourceOutputsSchema.Type;

export const AWSIdentitySourceOutputsSchema = Schema.Struct({
  Details: Schema.optionalKey(IdentitySourceDetails),
  IdentitySourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(200),
      resourcePattern_5,
    ),
  ),
  PolicyStoreId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_5,
  ),
});

export type AWSIdentitySourceRequest =
  typeof AWSIdentitySourceRequestSchema.Type;

export const AWSIdentitySourceRequestSchema = ResourceInputProperties;

/**
 * The AWSIdentitySourceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIdentitySourceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("verifiedpermissions"),
  resource: Schema.tag("identitysource"),
});

/**
 * The AWSIdentitySourceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIdentitySourceResource<
  Props = AWSIdentitySourceProps,
> extends ResourceDeclaration<
  typeof AWSIdentitySourceResourceTypeSchema.Type,
  Props
> {
  /**
   * The Details getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Details() {
    return this.readOutput(
      "Details",
      Schema.requiredKey(AWSIdentitySourceOutputsSchema.fields.Details),
    );
  }
  /**
   * The IdentitySourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdentitySourceId() {
    return this.readOutput(
      "IdentitySourceId",
      Schema.requiredKey(
        AWSIdentitySourceOutputsSchema.fields.IdentitySourceId,
      ),
    );
  }
  /**
   * The PolicyStoreId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyStoreId() {
    return this.readOutput(
      "PolicyStoreId",
      AWSIdentitySourceOutputsSchema.fields.PolicyStoreId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIdentitySourceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIdentitySourceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIdentitySourceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIdentitySourceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIdentitySourceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIdentitySourceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIdentitySourceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIdentitySourceResource(fields);
}

/**
 * The AWSIdentitySource function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIdentitySource = Effect.fn("AWSIdentitySource")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIdentitySourceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIdentitySourcePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIdentitySourceResourceTypeSchema,
      {
        propsSchema: AWSIdentitySourcePropsSchema,
        requestSchema: AWSIdentitySourceRequestSchema,
        outputsSchema: AWSIdentitySourceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIdentitySourceResource =
      createAWSIdentitySourceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
