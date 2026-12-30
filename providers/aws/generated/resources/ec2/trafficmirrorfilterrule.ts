// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const TrafficMirrorPortRange = Schema.Struct({
  FromPort: Schema.Number.annotate({
    description: "The first port in the Traffic Mirror port range.",
  }).check(Schema.isInt()),
  ToPort: Schema.Number.annotate({
    description: "The last port in the Traffic Mirror port range.",
  }).check(Schema.isInt()),
}).annotate({ identifier: "TrafficMirrorPortRange" });

const TrafficMirrorRuleAction = Schema.String.annotate({
  description: "The action to take on the filtered traffic.",
  identifier: "TrafficMirrorRuleAction",
});

const TrafficDirection = Schema.String.annotate({
  description: "The type of traffic.",
  identifier: "TrafficDirection",
});

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DestinationPortRange: Schema.optionalKey(TrafficMirrorPortRange),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the Traffic Mirror Filter rule.",
    }),
  ),
  SourcePortRange: Schema.optionalKey(TrafficMirrorPortRange),
  RuleAction: TrafficMirrorRuleAction,
  SourceCidrBlock: Schema.String.annotate({
    description:
      "The source CIDR block to assign to the Traffic Mirror Filter rule.",
  }),
  RuleNumber: Schema.Number.annotate({
    description: "The number of the Traffic Mirror rule.",
  }).check(Schema.isInt()),
  DestinationCidrBlock: Schema.String.annotate({
    description:
      "The destination CIDR block to assign to the Traffic Mirror rule.",
  }),
  TrafficMirrorFilterId: Schema.String.annotate({
    description: "The ID of the filter that this rule is associated with.",
  }),
  TrafficDirection: TrafficDirection,
  Protocol: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of protocol, for example 17 (UDP), to assign to the Traffic Mirror rule.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the Traffic Mirror Filter rule.",
    }),
  ),
});

export type AWSTrafficMirrorFilterRuleProps =
  typeof AWSTrafficMirrorFilterRulePropsSchema.Type;

export const AWSTrafficMirrorFilterRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "trafficmirrorfilterrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TrafficMirrorFilterId"]],
    },
    primaryIdentifier: ["/properties/TrafficMirrorFilterRuleId"],
  });

export const AWSTrafficMirrorFilterRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrafficMirrorFilterRuleResourceSchema,
);

export type AWSTrafficMirrorFilterRuleOutputs =
  typeof AWSTrafficMirrorFilterRuleOutputsSchema.Type;

export const AWSTrafficMirrorFilterRuleOutputsSchema = Schema.Struct({
  TrafficMirrorFilterRuleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Traffic Mirror Filter rule.",
    }),
  ),
});

export type AWSTrafficMirrorFilterRuleRequest =
  typeof AWSTrafficMirrorFilterRuleRequestSchema.Type;

export const AWSTrafficMirrorFilterRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSTrafficMirrorFilterRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrafficMirrorFilterRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("trafficmirrorfilterrule"),
});

/**
 * The AWSTrafficMirrorFilterRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrafficMirrorFilterRuleResource<
  Props = AWSTrafficMirrorFilterRuleProps,
> extends ResourceDeclaration<
  typeof AWSTrafficMirrorFilterRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The TrafficMirrorFilterRuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrafficMirrorFilterRuleId() {
    return this.readOutput(
      "TrafficMirrorFilterRuleId",
      Schema.requiredKey(
        AWSTrafficMirrorFilterRuleOutputsSchema.fields
          .TrafficMirrorFilterRuleId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTrafficMirrorFilterRuleOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTrafficMirrorFilterRuleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTrafficMirrorFilterRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrafficMirrorFilterRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrafficMirrorFilterRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrafficMirrorFilterRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrafficMirrorFilterRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrafficMirrorFilterRuleResource(fields);
}

/**
 * The AWSTrafficMirrorFilterRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrafficMirrorFilterRule = Effect.fn(
  "AWSTrafficMirrorFilterRule",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrafficMirrorFilterRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTrafficMirrorFilterRulePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTrafficMirrorFilterRuleResourceTypeSchema,
    {
      propsSchema: AWSTrafficMirrorFilterRulePropsSchema,
      requestSchema: AWSTrafficMirrorFilterRuleRequestSchema,
      outputsSchema: AWSTrafficMirrorFilterRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTrafficMirrorFilterRuleResource =
    createAWSTrafficMirrorFilterRuleDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
