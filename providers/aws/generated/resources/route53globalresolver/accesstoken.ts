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
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9-_' ']+)", "u"),
);

const ResourceName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp (?!^[0-9]+$)([a-zA-Z0-9-_' ']+)",
    identifier: "ResourceName",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(ResourceName),
  DnsViewId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
  ExpiresAt: Schema.optionalKey(Schema.String),
  ClientToken: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isMaxLength(50))),
});

const TokenStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "DELETING",
]).annotate({ identifier: "TokenStatus" });

const AccessToken = Schema.String.check(
  Schema.isMaxCodePoints(100).annotate({
    expected: "a string with at most 100 code points",
    identifier: "AccessToken",
  }),
);

export type AWSAccessTokenProps = typeof AWSAccessTokenPropsSchema.Type;

export const AWSAccessTokenResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "route53globalresolver",
    resource: "accesstoken",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DnsViewId"], ["ExpiresAt"], ["ClientToken"]],
    },
    primaryIdentifier: ["/properties/AccessTokenId"],
  },
);

export const AWSAccessTokenPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessTokenResourceSchema,
);

export type AWSAccessTokenOutputs = typeof AWSAccessTokenOutputsSchema.Type;

export const AWSAccessTokenOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  AccessTokenId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(TokenStatus),
  Value: Schema.optionalKey(AccessToken),
  GlobalResolverId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
});

export type AWSAccessTokenRequest = typeof AWSAccessTokenRequestSchema.Type;

export const AWSAccessTokenRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessTokenResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessTokenResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("accesstoken"),
});

/**
 * The AWSAccessTokenResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessTokenResource<
  Props = AWSAccessTokenProps,
> extends ResourceDeclaration<
  typeof AWSAccessTokenResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AccessTokenId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessTokenId() {
    return this.readOutput(
      "AccessTokenId",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.AccessTokenId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.Status),
    );
  }
  /**
   * The Value getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Value() {
    return this.readOutput(
      "Value",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.Value),
    );
  }
  /**
   * The GlobalResolverId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalResolverId() {
    return this.readOutput(
      "GlobalResolverId",
      Schema.requiredKey(AWSAccessTokenOutputsSchema.fields.GlobalResolverId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccessTokenOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAccessTokenOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccessTokenDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessTokenDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessTokenResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessTokenResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessTokenResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessTokenResource(fields);
}

/**
 * The AWSAccessToken function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessToken = Effect.fn("AWSAccessToken")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccessTokenProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccessTokenPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccessTokenResourceTypeSchema,
    {
      propsSchema: AWSAccessTokenPropsSchema,
      requestSchema: AWSAccessTokenRequestSchema,
      outputsSchema: AWSAccessTokenOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccessTokenResource = createAWSAccessTokenDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
