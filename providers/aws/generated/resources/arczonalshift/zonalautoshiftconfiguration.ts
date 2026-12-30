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
  new globalThis.RegExp("^[a-zA-Z]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(Mon|Tue|Wed|Thu|Fri|Sat|Sun):[0-9]{2}:[0-9]{2}-(Mon|Tue|Wed|Thu|Fri|Sat|Sun):[0-9]{2}:[0-9]{2}$",
    "u",
  ),
);

const ZonalAutoshiftStatus = Schema.Literal("ENABLED").annotate({
  identifier: "ZonalAutoshiftStatus",
});

const ControlConditionType = Schema.String.check(
  Schema.isMinCodePoints(8),
  Schema.isMaxCodePoints(10),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z]*$",
    identifier: "ControlConditionType",
  }),
);

const ControlCondition = Schema.Struct({
  Type: ControlConditionType,
  AlarmIdentifier: Schema.String.check(
    Schema.isMinCodePoints(8),
    Schema.isMaxCodePoints(1024),
    resourcePattern_2,
  ),
}).annotate({ identifier: "ControlCondition" });

const PracticeRunConfiguration = Schema.Struct({
  BlockingAlarms: Schema.optionalKey(
    Schema.Array(ControlCondition).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  OutcomeAlarms: Schema.Array(ControlCondition).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(1),
  ),
  BlockedDates: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(10),
        Schema.isMaxCodePoints(10),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(15)),
  ),
  BlockedWindows: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(19),
        Schema.isMaxCodePoints(19),
        resourcePattern_4,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(15)),
  ),
}).annotate({ identifier: "PracticeRunConfiguration" });

const ResourceInputProperties = Schema.Struct({
  ZonalAutoshiftStatus: Schema.optionalKey(ZonalAutoshiftStatus),
  PracticeRunConfiguration: Schema.optionalKey(PracticeRunConfiguration),
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(1024),
    ),
  ),
});

export type AWSZonalAutoshiftConfigurationProps =
  typeof AWSZonalAutoshiftConfigurationPropsSchema.Type;

export const AWSZonalAutoshiftConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "arczonalshift",
    resource: "zonalautoshiftconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceIdentifier"]],
    },
    primaryIdentifier: ["/properties/ResourceIdentifier"],
  });

export const AWSZonalAutoshiftConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSZonalAutoshiftConfigurationResourceSchema,
);

export type AWSZonalAutoshiftConfigurationOutputs =
  typeof AWSZonalAutoshiftConfigurationOutputsSchema.Type;

export const AWSZonalAutoshiftConfigurationOutputsSchema = Schema.Struct({
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(8),
      Schema.isMaxCodePoints(1024),
    ),
  ),
});

export type AWSZonalAutoshiftConfigurationRequest =
  typeof AWSZonalAutoshiftConfigurationRequestSchema.Type;

export const AWSZonalAutoshiftConfigurationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSZonalAutoshiftConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSZonalAutoshiftConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("arczonalshift"),
  resource: Schema.tag("zonalautoshiftconfiguration"),
});

/**
 * The AWSZonalAutoshiftConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSZonalAutoshiftConfigurationResource<
  Props = AWSZonalAutoshiftConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSZonalAutoshiftConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResourceIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceIdentifier() {
    return this.readOutput(
      "ResourceIdentifier",
      Schema.requiredKey(
        AWSZonalAutoshiftConfigurationOutputsSchema.fields.ResourceIdentifier,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSZonalAutoshiftConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSZonalAutoshiftConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSZonalAutoshiftConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSZonalAutoshiftConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSZonalAutoshiftConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSZonalAutoshiftConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSZonalAutoshiftConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSZonalAutoshiftConfigurationResource(fields);
}

/**
 * The AWSZonalAutoshiftConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSZonalAutoshiftConfiguration = Effect.fn(
  "AWSZonalAutoshiftConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSZonalAutoshiftConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSZonalAutoshiftConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSZonalAutoshiftConfigurationResourceTypeSchema,
    {
      propsSchema: AWSZonalAutoshiftConfigurationPropsSchema,
      requestSchema: AWSZonalAutoshiftConfigurationRequestSchema,
      outputsSchema: AWSZonalAutoshiftConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSZonalAutoshiftConfigurationResource =
    createAWSZonalAutoshiftConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
