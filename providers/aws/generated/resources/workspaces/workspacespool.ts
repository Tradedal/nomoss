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
  new globalThis.RegExp("^[A-Za-z0-9_./()!*'-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_./() -]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^wsb-[0-9a-z]{8,63}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^wsd-[0-9a-z]{8,63}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^wspool-[0-9a-z]{9}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]{0,7}:[A-Za-z0-9][A-za-z0-9_/.-]{0,62}:[A-za-z0-9_/.-]{0,63}:[A-za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-za-z0-9_/.-]{0,127}$",
    "u",
  ),
);

const Capacity = Schema.Struct({
  DesiredUserSessions: Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
}).annotate({ identifier: "Capacity" });

const ApplicationSettingsStatus = Schema.Literals([
  "DISABLED",
  "ENABLED",
]).annotate({ identifier: "ApplicationSettingsStatus" });

const ApplicationSettings = Schema.Struct({
  Status: ApplicationSettingsStatus,
  SettingsGroup: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100), resourcePattern_1),
  ),
}).annotate({ identifier: "ApplicationSettings" });

const TimeoutSettings = Schema.Struct({
  DisconnectTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(36000),
    ),
  ),
  IdleDisconnectTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(36000),
    ),
  ),
  MaxUserDurationInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(600),
      Schema.isLessThanOrEqualTo(432000),
    ),
  ),
}).annotate({ identifier: "TimeoutSettings" });

const RunningMode = Schema.Literals(["ALWAYS_ON", "AUTO_STOP"]).annotate({
  identifier: "RunningMode",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Capacity: Capacity,
  PoolName: Schema.String.check(resourcePattern_2),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  BundleId: Schema.String.check(resourcePattern_4),
  DirectoryId: Schema.String.check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(65),
    resourcePattern_5,
  ),
  ApplicationSettings: Schema.optionalKey(ApplicationSettings),
  TimeoutSettings: Schema.optionalKey(TimeoutSettings),
  RunningMode: Schema.optionalKey(RunningMode),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSWorkspacesPoolProps = typeof AWSWorkspacesPoolPropsSchema.Type;

export const AWSWorkspacesPoolResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "workspaces",
    resource: "workspacespool",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PoolName"]],
    },
    primaryIdentifier: ["/properties/PoolId"],
  });

export const AWSWorkspacesPoolPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWorkspacesPoolResourceSchema,
);

export type AWSWorkspacesPoolOutputs =
  typeof AWSWorkspacesPoolOutputsSchema.Type;

export const AWSWorkspacesPoolOutputsSchema = Schema.Struct({
  PoolId: Schema.optionalKey(Schema.String.check(resourcePattern_6)),
  PoolArn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
  CreatedAt: Schema.optionalKey(Schema.String),
});

export type AWSWorkspacesPoolRequest =
  typeof AWSWorkspacesPoolRequestSchema.Type;

export const AWSWorkspacesPoolRequestSchema = ResourceInputProperties;

/**
 * The AWSWorkspacesPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkspacesPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("workspaces"),
  resource: Schema.tag("workspacespool"),
});

/**
 * The AWSWorkspacesPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkspacesPoolResource<
  Props = AWSWorkspacesPoolProps,
> extends ResourceDeclaration<
  typeof AWSWorkspacesPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The PoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PoolId() {
    return this.readOutput(
      "PoolId",
      Schema.requiredKey(AWSWorkspacesPoolOutputsSchema.fields.PoolId),
    );
  }
  /**
   * The PoolArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PoolArn() {
    return this.readOutput(
      "PoolArn",
      Schema.requiredKey(AWSWorkspacesPoolOutputsSchema.fields.PoolArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSWorkspacesPoolOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkspacesPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkspacesPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkspacesPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkspacesPoolDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkspacesPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkspacesPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkspacesPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkspacesPoolResource(fields);
}

/**
 * The AWSWorkspacesPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkspacesPool = Effect.fn("AWSWorkspacesPool")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSWorkspacesPoolProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSWorkspacesPoolPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSWorkspacesPoolResourceTypeSchema,
      {
        propsSchema: AWSWorkspacesPoolPropsSchema,
        requestSchema: AWSWorkspacesPoolRequestSchema,
        outputsSchema: AWSWorkspacesPoolOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSWorkspacesPoolResource =
      createAWSWorkspacesPoolDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
