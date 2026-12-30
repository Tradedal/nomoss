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
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9-]*$", "u"),
);

const AutoshiftObserverNotificationStatus = Schema.Literal("ENABLED").annotate({
  identifier: "AutoshiftObserverNotificationStatus",
});

const ResourceInputProperties = Schema.Struct({
  Status: AutoshiftObserverNotificationStatus,
});

const AccountId = Schema.String.annotate({
  description:
    "User account id, used as part of the primary identifier for the resource",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\d{12}$",
    identifier: "AccountId",
  }),
);

const Region = Schema.String.annotate({
  description:
    "Region, used as part of the primary identifier for the resource",
}).check(
  Schema.isMinCodePoints(5),
  Schema.isMaxCodePoints(30),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-z0-9-]*$",
    identifier: "Region",
  }),
);

export type AWSAutoshiftObserverNotificationStatusProps =
  typeof AWSAutoshiftObserverNotificationStatusPropsSchema.Type;

export const AWSAutoshiftObserverNotificationStatusResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "arczonalshift",
    resource: "autoshiftobservernotificationstatus",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Status"]],
    },
    primaryIdentifier: ["/properties/AccountId", "/properties/Region"],
  });

export const AWSAutoshiftObserverNotificationStatusPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSAutoshiftObserverNotificationStatusResourceSchema,
  );

export type AWSAutoshiftObserverNotificationStatusOutputs =
  typeof AWSAutoshiftObserverNotificationStatusOutputsSchema.Type;

export const AWSAutoshiftObserverNotificationStatusOutputsSchema =
  Schema.Struct({
    AccountId: Schema.optionalKey(AccountId),
    Region: Schema.optionalKey(Region),
  });

export type AWSAutoshiftObserverNotificationStatusRequest =
  typeof AWSAutoshiftObserverNotificationStatusRequestSchema.Type;

export const AWSAutoshiftObserverNotificationStatusRequestSchema =
  ResourceInputProperties;

/**
 * The AWSAutoshiftObserverNotificationStatusResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutoshiftObserverNotificationStatusResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("arczonalshift"),
    resource: Schema.tag("autoshiftobservernotificationstatus"),
  });

/**
 * The AWSAutoshiftObserverNotificationStatusResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutoshiftObserverNotificationStatusResource<
  Props = AWSAutoshiftObserverNotificationStatusProps,
> extends ResourceDeclaration<
  typeof AWSAutoshiftObserverNotificationStatusResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSAutoshiftObserverNotificationStatusOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The Region getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Region() {
    return this.readOutput(
      "Region",
      Schema.requiredKey(
        AWSAutoshiftObserverNotificationStatusOutputsSchema.fields.Region,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSAutoshiftObserverNotificationStatusOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAutoshiftObserverNotificationStatusOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAutoshiftObserverNotificationStatusDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutoshiftObserverNotificationStatusDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSAutoshiftObserverNotificationStatusResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutoshiftObserverNotificationStatusResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutoshiftObserverNotificationStatusResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutoshiftObserverNotificationStatusResource(fields);
}

/**
 * The AWSAutoshiftObserverNotificationStatus function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutoshiftObserverNotificationStatus = Effect.fn(
  "AWSAutoshiftObserverNotificationStatus",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAutoshiftObserverNotificationStatusProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSAutoshiftObserverNotificationStatusPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAutoshiftObserverNotificationStatusResourceTypeSchema,
    {
      propsSchema: AWSAutoshiftObserverNotificationStatusPropsSchema,
      requestSchema: AWSAutoshiftObserverNotificationStatusRequestSchema,
      outputsSchema: AWSAutoshiftObserverNotificationStatusOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAutoshiftObserverNotificationStatusResource =
    createAWSAutoshiftObserverNotificationStatusDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
