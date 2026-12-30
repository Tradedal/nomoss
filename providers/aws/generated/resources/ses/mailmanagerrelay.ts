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
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc):secretsmanager:[a-z0-9-]+:\\d{12}:secret:[a-zA-Z0-9/_+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-\\.]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const NoAuthentication = Schema.Record(Schema.String, Schema.Never).annotate({
  identifier: "NoAuthentication",
});

const RelayAuthentication = Schema.Union(
  [
    Schema.Struct({
      SecretArn: Schema.String.check(resourcePattern_1),
    }).annotate({ title: "SecretArn" }),
    Schema.Struct({ NoAuthentication: NoAuthentication }).annotate({
      title: "NoAuthentication",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RelayAuthentication" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Authentication: RelayAuthentication,
  RelayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_4,
    ),
  ),
  ServerName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_5,
  ),
  ServerPort: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSMailManagerRelayProps =
  typeof AWSMailManagerRelayPropsSchema.Type;

export const AWSMailManagerRelayResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanagerrelay",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RelayId"],
  });

export const AWSMailManagerRelayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerRelayResourceSchema,
);

export type AWSMailManagerRelayOutputs =
  typeof AWSMailManagerRelayOutputsSchema.Type;

export const AWSMailManagerRelayOutputsSchema = Schema.Struct({
  RelayArn: Schema.optionalKey(Schema.String),
  RelayId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_6,
    ),
  ),
});

export type AWSMailManagerRelayRequest =
  typeof AWSMailManagerRelayRequestSchema.Type;

export const AWSMailManagerRelayRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerRelayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerRelayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanagerrelay"),
});

/**
 * The AWSMailManagerRelayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerRelayResource<
  Props = AWSMailManagerRelayProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerRelayResourceTypeSchema.Type,
  Props
> {
  /**
   * The RelayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RelayArn() {
    return this.readOutput(
      "RelayArn",
      Schema.requiredKey(AWSMailManagerRelayOutputsSchema.fields.RelayArn),
    );
  }
  /**
   * The RelayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RelayId() {
    return this.readOutput(
      "RelayId",
      Schema.requiredKey(AWSMailManagerRelayOutputsSchema.fields.RelayId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSMailManagerRelayOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSMailManagerRelayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSMailManagerRelayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerRelayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerRelayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerRelayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerRelayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerRelayResource(fields);
}

/**
 * The AWSMailManagerRelay function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerRelay = Effect.fn("AWSMailManagerRelay")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMailManagerRelayProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSMailManagerRelayPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMailManagerRelayResourceTypeSchema,
      {
        propsSchema: AWSMailManagerRelayPropsSchema,
        requestSchema: AWSMailManagerRelayRequestSchema,
        outputsSchema: AWSMailManagerRelayOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMailManagerRelayResource =
      createAWSMailManagerRelayDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
