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
    "^((tg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:targetgroup\\/tg-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!listener-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^((svc-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^listener-[0-9a-z]{17}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^svc-[0-9a-z]{17}$", "u"),
);

const WeightedTargetGroup = Schema.Struct({
  TargetGroupIdentifier: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  Weight: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ),
  ),
}).annotate({ identifier: "WeightedTargetGroup" });

const Forward = Schema.Struct({
  TargetGroups: Schema.Array(WeightedTargetGroup).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
}).annotate({ identifier: "Forward" });

const FixedResponse = Schema.Struct({
  StatusCode: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(100),
    Schema.isLessThanOrEqualTo(599),
  ),
}).annotate({ identifier: "FixedResponse" });

const DefaultAction = Schema.Struct({
  Forward: Schema.optionalKey(Forward),
  FixedResponse: Schema.optionalKey(FixedResponse),
}).annotate({ identifier: "DefaultAction" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DefaultAction: DefaultAction,
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(63),
      resourcePattern_2,
    ),
  ),
  Port: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  Protocol: Schema.Literals(["HTTP", "HTTPS", "TLS_PASSTHROUGH"]),
  ServiceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSListenerProps = typeof AWSListenerPropsSchema.Type;

export const AWSListenerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "vpclattice",
  resource: "listener",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ServiceIdentifier"], ["Name"], ["Port"], ["Protocol"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSListenerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSListenerResourceSchema,
);

export type AWSListenerOutputs = typeof AWSListenerOutputsSchema.Type;

export const AWSListenerOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(26),
      Schema.isMaxCodePoints(26),
      resourcePattern_5,
    ),
  ),
  ServiceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
  ServiceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21),
      Schema.isMaxCodePoints(21),
      resourcePattern_7,
    ),
  ),
});

export type AWSListenerRequest = typeof AWSListenerRequestSchema.Type;

export const AWSListenerRequestSchema = ResourceInputProperties;

/**
 * The AWSListenerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSListenerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("listener"),
});

/**
 * The AWSListenerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSListenerResource<
  Props = AWSListenerProps,
> extends ResourceDeclaration<
  typeof AWSListenerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSListenerOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSListenerOutputsSchema.fields.Id),
    );
  }
  /**
   * The ServiceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceArn() {
    return this.readOutput(
      "ServiceArn",
      Schema.requiredKey(AWSListenerOutputsSchema.fields.ServiceArn),
    );
  }
  /**
   * The ServiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceId() {
    return this.readOutput(
      "ServiceId",
      Schema.requiredKey(AWSListenerOutputsSchema.fields.ServiceId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSListenerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSListenerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSListenerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSListenerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSListenerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListenerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSListenerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSListenerResource(fields);
}

/**
 * The AWSListener function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSListener = Effect.fn("AWSListener")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSListenerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSListenerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSListenerResourceTypeSchema,
    {
      propsSchema: AWSListenerPropsSchema,
      requestSchema: AWSListenerRequestSchema,
      outputsSchema: AWSListenerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSListenerResource = createAWSListenerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
