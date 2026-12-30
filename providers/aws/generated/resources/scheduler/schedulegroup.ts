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
  new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Key for the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "Value for the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "Tag to associate with the resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The list of tags to associate with the schedule group.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

const ScheduleGroupState = Schema.Literals(["ACTIVE", "DELETING"]).annotate({
  description: "Specifies the state of the schedule group.",
  identifier: "ScheduleGroupState",
});

export type AWSScheduleGroupProps = typeof AWSScheduleGroupPropsSchema.Type;

export const AWSScheduleGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "scheduler",
    resource: "schedulegroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSScheduleGroupPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScheduleGroupResourceSchema,
);

export type AWSScheduleGroupOutputs = typeof AWSScheduleGroupOutputsSchema.Type;

export const AWSScheduleGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the schedule group.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1224),
      resourcePattern_2,
    ),
  ),
  CreationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the schedule group was created.",
      format: "date-time",
    }),
  ),
  LastModificationDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the schedule group was last modified.",
      format: "date-time",
    }),
  ),
  State: Schema.optionalKey(ScheduleGroupState),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSScheduleGroupRequest = typeof AWSScheduleGroupRequestSchema.Type;

export const AWSScheduleGroupRequestSchema = ResourceInputProperties;

/**
 * The AWSScheduleGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduleGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("scheduler"),
  resource: Schema.tag("schedulegroup"),
});

/**
 * The AWSScheduleGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduleGroupResource<
  Props = AWSScheduleGroupProps,
> extends ResourceDeclaration<
  typeof AWSScheduleGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationDate() {
    return this.readOutput(
      "CreationDate",
      Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.CreationDate),
    );
  }
  /**
   * The LastModificationDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationDate() {
    return this.readOutput(
      "LastModificationDate",
      Schema.requiredKey(
        AWSScheduleGroupOutputsSchema.fields.LastModificationDate,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.State),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduleGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduleGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduleGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduleGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduleGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduleGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduleGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduleGroupResource(fields);
}

/**
 * The AWSScheduleGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScheduleGroup = Effect.fn("AWSScheduleGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScheduleGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScheduleGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScheduleGroupResourceTypeSchema,
      {
        propsSchema: AWSScheduleGroupPropsSchema,
        requestSchema: AWSScheduleGroupRequestSchema,
        outputsSchema: AWSScheduleGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScheduleGroupResource =
      createAWSScheduleGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
