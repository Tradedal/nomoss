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
  new globalThis.RegExp("[\\w=,@-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const ResourceInputAlternatives = Schema.Literals(["ACTIVE", "INACTIVE"]);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(Schema.isUnique());

export type AWSAuthorizerProps = typeof AWSAuthorizerPropsSchema.Type;

export const AWSAuthorizerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "authorizer",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SigningDisabled"], ["AuthorizerName"]],
  },
  primaryIdentifier: ["/properties/AuthorizerName"],
});

export const AWSAuthorizerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AuthorizerFunctionArn: Schema.String,
    AuthorizerName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
    ),
    SigningDisabled: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(ResourceInputAlternatives),
    TokenKeyName: Schema.optionalKey(Schema.String),
    TokenSigningPublicKeys: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5120)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(5120)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      ),
    ),
    EnableCachingForHttp: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSAuthorizerResourceSchema,
);

export type AWSAuthorizerOutputs = typeof AWSAuthorizerOutputsSchema.Type;

export const AWSAuthorizerOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  AuthorizerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSAuthorizerRequest = typeof AWSAuthorizerRequestSchema.Type;

export const AWSAuthorizerRequestSchema = Schema.Struct({
  AuthorizerFunctionArn: Schema.String,
  AuthorizerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  SigningDisabled: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(ResourceInputAlternatives),
  TokenKeyName: Schema.optionalKey(Schema.String),
  TokenSigningPublicKeys: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String.check(Schema.isMaxCodePoints(5120)),
    ),
  ),
  EnableCachingForHttp: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSAuthorizerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAuthorizerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("authorizer"),
});

/**
 * The AWSAuthorizerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAuthorizerResource<
  Props = AWSAuthorizerProps,
> extends ResourceDeclaration<
  typeof AWSAuthorizerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAuthorizerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The AuthorizerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthorizerName() {
    return this.readOutput(
      "AuthorizerName",
      Schema.requiredKey(AWSAuthorizerOutputsSchema.fields.AuthorizerName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAuthorizerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAuthorizerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAuthorizerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAuthorizerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAuthorizerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAuthorizerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAuthorizerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAuthorizerResource(fields);
}

/**
 * The AWSAuthorizer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAuthorizer = Effect.fn("AWSAuthorizer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAuthorizerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAuthorizerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAuthorizerResourceTypeSchema,
    {
      propsSchema: AWSAuthorizerPropsSchema,
      requestSchema: AWSAuthorizerRequestSchema,
      outputsSchema: AWSAuthorizerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAuthorizerResource = createAWSAuthorizerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
