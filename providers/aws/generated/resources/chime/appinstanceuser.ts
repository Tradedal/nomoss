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
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9]([A-Za-z0-9:\\-_\\.@]{0,62}[A-Za-z0-9])?$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ExpirationSettings = Schema.Struct({
  ExpirationDays: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5475),
  ),
  ExpirationCriterion: Schema.Literal("CREATED_TIMESTAMP"),
}).annotate({ identifier: "ExpirationSettings" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AppInstanceArn: Schema.String.check(
    Schema.isMinCodePoints(5),
    Schema.isMaxCodePoints(1600),
    resourcePattern_1,
  ),
  AppInstanceUserId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Name: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
  ),
  Metadata: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  ),
  ExpirationSettings: Schema.optionalKey(ExpirationSettings),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

export type AWSAppInstanceUserProps = typeof AWSAppInstanceUserPropsSchema.Type;

export const AWSAppInstanceUserResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "chime",
    resource: "appinstanceuser",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AppInstanceArn"], ["AppInstanceUserId"]],
    },
    primaryIdentifier: ["/properties/AppInstanceUserArn"],
  });

export const AWSAppInstanceUserPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAppInstanceUserResourceSchema,
);

export type AWSAppInstanceUserOutputs =
  typeof AWSAppInstanceUserOutputsSchema.Type;

export const AWSAppInstanceUserOutputsSchema = Schema.Struct({
  AppInstanceUserArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(5),
      Schema.isMaxCodePoints(1600),
      resourcePattern_1,
    ),
  ),
});

export type AWSAppInstanceUserRequest =
  typeof AWSAppInstanceUserRequestSchema.Type;

export const AWSAppInstanceUserRequestSchema = ResourceInputProperties;

/**
 * The AWSAppInstanceUserResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppInstanceUserResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("chime"),
  resource: Schema.tag("appinstanceuser"),
});

/**
 * The AWSAppInstanceUserResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppInstanceUserResource<
  Props = AWSAppInstanceUserProps,
> extends ResourceDeclaration<
  typeof AWSAppInstanceUserResourceTypeSchema.Type,
  Props
> {
  /**
   * The AppInstanceUserArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppInstanceUserArn() {
    return this.readOutput(
      "AppInstanceUserArn",
      Schema.requiredKey(
        AWSAppInstanceUserOutputsSchema.fields.AppInstanceUserArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppInstanceUserOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppInstanceUserOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppInstanceUserDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppInstanceUserDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppInstanceUserResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppInstanceUserResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppInstanceUserResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppInstanceUserResource(fields);
}

/**
 * The AWSAppInstanceUser function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppInstanceUser = Effect.fn("AWSAppInstanceUser")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAppInstanceUserProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAppInstanceUserPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAppInstanceUserResourceTypeSchema,
      {
        propsSchema: AWSAppInstanceUserPropsSchema,
        requestSchema: AWSAppInstanceUserRequestSchema,
        outputsSchema: AWSAppInstanceUserOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAppInstanceUserResource =
      createAWSAppInstanceUserDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
