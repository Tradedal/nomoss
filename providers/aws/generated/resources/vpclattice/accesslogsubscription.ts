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
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((((sn)|(svc)|(rcfg))-[0-9a-z]{17})|(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:((servicenetwork\\/sn)|(resourceconfiguration\\/rcfg)|(service\\/svc))-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:accesslogsubscription\\/als-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^als-[0-9a-z]{17}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:((servicenetwork\\/sn)|(service\\/svc)|(resourceconfiguration\\/rcfg))-[0-9a-z]{17}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^((sn)|(svc))-[0-9a-z]{17}$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DestinationArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
  ResourceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(17),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  ServiceNetworkLogType: Schema.optionalKey(
    Schema.Literals(["SERVICE", "RESOURCE"]),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

export type AWSAccessLogSubscriptionProps =
  typeof AWSAccessLogSubscriptionPropsSchema.Type;

export const AWSAccessLogSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "vpclattice",
    resource: "accesslogsubscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceIdentifier"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSAccessLogSubscriptionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAccessLogSubscriptionResourceSchema,
);

export type AWSAccessLogSubscriptionOutputs =
  typeof AWSAccessLogSubscriptionOutputsSchema.Type;

export const AWSAccessLogSubscriptionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(21),
      Schema.isMaxCodePoints(21),
      resourcePattern_4,
    ),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_5,
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_6,
    ),
  ),
});

export type AWSAccessLogSubscriptionRequest =
  typeof AWSAccessLogSubscriptionRequestSchema.Type;

export const AWSAccessLogSubscriptionRequestSchema = ResourceInputProperties;

/**
 * The AWSAccessLogSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccessLogSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("vpclattice"),
  resource: Schema.tag("accesslogsubscription"),
});

/**
 * The AWSAccessLogSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccessLogSubscriptionResource<
  Props = AWSAccessLogSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSAccessLogSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccessLogSubscriptionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAccessLogSubscriptionOutputsSchema.fields.Id),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(
        AWSAccessLogSubscriptionOutputsSchema.fields.ResourceArn,
      ),
    );
  }
  /**
   * The ResourceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceId() {
    return this.readOutput(
      "ResourceId",
      Schema.requiredKey(
        AWSAccessLogSubscriptionOutputsSchema.fields.ResourceId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSAccessLogSubscriptionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSAccessLogSubscriptionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSAccessLogSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccessLogSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccessLogSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccessLogSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccessLogSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccessLogSubscriptionResource(fields);
}

/**
 * The AWSAccessLogSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccessLogSubscription = Effect.fn("AWSAccessLogSubscription")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAccessLogSubscriptionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSAccessLogSubscriptionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAccessLogSubscriptionResourceTypeSchema,
      {
        propsSchema: AWSAccessLogSubscriptionPropsSchema,
        requestSchema: AWSAccessLogSubscriptionRequestSchema,
        outputsSchema: AWSAccessLogSubscriptionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAccessLogSubscriptionResource =
      createAWSAccessLogSubscriptionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
