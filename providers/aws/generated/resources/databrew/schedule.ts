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

const JobName = Schema.String.annotate({ description: "Job name" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "JobName",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  JobNames: Schema.optionalKey(Schema.Array(JobName).check(Schema.isUnique())),
  CronExpression: Schema.String.annotate({
    description: "Schedule cron",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  Name: Schema.String.annotate({ description: "Schedule Name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSScheduleProps = typeof AWSSchedulePropsSchema.Type;

export const AWSScheduleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "databrew",
  resource: "schedule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSSchedulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScheduleResourceSchema,
);

export type AWSScheduleOutputs = typeof AWSScheduleOutputsSchema.Type;

export const AWSScheduleOutputsSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Schedule Name" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
});

export type AWSScheduleRequest = typeof AWSScheduleRequestSchema.Type;

export const AWSScheduleRequestSchema = ResourceInputProperties;

/**
 * The AWSScheduleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("databrew"),
  resource: Schema.tag("schedule"),
});

/**
 * The AWSScheduleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduleResource<
  Props = AWSScheduleProps,
> extends ResourceDeclaration<
  typeof AWSScheduleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSScheduleOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduleResource(fields);
}

/**
 * The AWSSchedule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSchedule = Effect.fn("AWSSchedule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSScheduleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSchedulePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSScheduleResourceTypeSchema,
    {
      propsSchema: AWSSchedulePropsSchema,
      requestSchema: AWSScheduleRequestSchema,
      outputsSchema: AWSScheduleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSScheduleResource = createAWSScheduleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
