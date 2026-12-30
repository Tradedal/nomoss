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
    "arn:[-\\w+=\\/,.@]+:[-\\w+=\\/,.@]+:[-\\w+=\\/,.@]*:[0-9]+:([\\w+=\\/,.@:-]+)*",
    "u",
  ),
);

const ContactTargetInfo = Schema.Struct({
  ContactId: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the contact.",
  }),
  IsEssential: Schema.Boolean.annotate({
    description:
      "A Boolean value determining if the contact's acknowledgement stops the progress of stages in the plan.",
  }),
}).annotate({
  description:
    "The contact that SSM Incident Manager is engaging during an incident.",
  identifier: "ContactTargetInfo",
});

const ChannelTargetInfo = Schema.Struct({
  ChannelId: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the contact channel.",
  }),
  RetryIntervalInMinutes: Schema.Number.annotate({
    description:
      "The number of minutes to wait to retry sending engagement in the case the engagement initially fails.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "Information about the contact channel that SSM Incident Manager uses to engage the contact.",
  identifier: "ChannelTargetInfo",
});

const Targets = Schema.Union(
  [
    Schema.Struct({
      ContactTargetInfo: Schema.optionalKey(ContactTargetInfo),
      ChannelTargetInfo: ChannelTargetInfo,
    }).annotate({
      description:
        "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
    }),
    Schema.Struct({
      ContactTargetInfo: ContactTargetInfo,
      ChannelTargetInfo: Schema.optionalKey(ChannelTargetInfo),
    }).annotate({
      description:
        "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Targets" });

const Stage = Schema.Struct({
  DurationInMinutes: Schema.Number.annotate({
    description: "The time to wait until beginning the next stage.",
  }).check(Schema.isInt()),
  Targets: Schema.optionalKey(
    Schema.Array(Targets).annotate({
      description:
        "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
    }),
  ),
}).annotate({
  description:
    "A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.",
  identifier: "Stage",
});

const ResourceInputProperties = Schema.Struct({
  ContactId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Contact ID for the AWS SSM Incident Manager Contact to associate the plan.",
    }).check(resourcePattern_1),
  ),
  Stages: Schema.optionalKey(
    Schema.Array(Stage).annotate({
      description:
        "The stages that an escalation plan or engagement plan engages contacts and contact methods in.",
    }),
  ),
  RotationIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Rotation Ids to associate with Oncall Contact for engagement.",
    }),
  ),
});

export type AWSPlanProps = typeof AWSPlanPropsSchema.Type;

export const AWSPlanResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ssmcontacts",
  resource: "plan",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ContactId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSPlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPlanResourceSchema,
);

export type AWSPlanOutputs = typeof AWSPlanOutputsSchema.Type;

export const AWSPlanOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the contact.",
    }),
  ),
});

export type AWSPlanRequest = typeof AWSPlanRequestSchema.Type;

export const AWSPlanRequestSchema = ResourceInputProperties;

/**
 * The AWSPlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmcontacts"),
  resource: Schema.tag("plan"),
});

/**
 * The AWSPlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlanResource<Props = AWSPlanProps> extends ResourceDeclaration<
  typeof AWSPlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPlanOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPlanOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlanDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlanResource(fields);
}

/**
 * The AWSPlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlan = Effect.fn("AWSPlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPlanPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSPlanResourceTypeSchema, {
    propsSchema: AWSPlanPropsSchema,
    requestSchema: AWSPlanRequestSchema,
    outputsSchema: AWSPlanOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSPlanResource = createAWSPlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
