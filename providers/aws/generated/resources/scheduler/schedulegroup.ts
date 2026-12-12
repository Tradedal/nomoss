// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSScheduleGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("scheduler"),
  resource: Schema.Literal("schedulegroup"),
});

/**
 * The AWSScheduleGroupResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSScheduleGroupResource<
  Props = AWSScheduleGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "scheduler";
  readonly resource: "schedulegroup";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "scheduler",
        resource: "schedulegroup",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSScheduleGroupOutputs>["Arn"] {
    const value: Required<AWSScheduleGroupOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The CreationDate getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get CreationDate(): Required<AWSScheduleGroupOutputs>["CreationDate"] {
    const value: Required<AWSScheduleGroupOutputs>["CreationDate"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CreationDate",
        Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.CreationDate),
      );
    return value;
  }
  /**
   * The LastModificationDate getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LastModificationDate(): Required<AWSScheduleGroupOutputs>["LastModificationDate"] {
    const value: Required<AWSScheduleGroupOutputs>["LastModificationDate"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastModificationDate",
        Schema.requiredKey(
          AWSScheduleGroupOutputsSchema.fields.LastModificationDate,
        ),
      );
    return value;
  }
  /**
   * The State getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get State(): Required<AWSScheduleGroupOutputs>["State"] {
    const value: Required<AWSScheduleGroupOutputs>["State"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "State",
        Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.State),
      );
    return value;
  }
  /**
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Name(): Required<AWSScheduleGroupOutputs>["Name"] {
    const value: Required<AWSScheduleGroupOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSScheduleGroupOutputsSchema.fields.Name),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSScheduleGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSScheduleGroupOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSScheduleGroupDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSScheduleGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduleGroupResource<Props> {
  const resource: AWSScheduleGroupResource<Props> =
    new AWSScheduleGroupResource<Props>(key, props, binding);
  return resource;
}

export const AWSScheduleGroup = Effect.fn("AWSScheduleGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSScheduleGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSScheduleGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSScheduleGroupResourceTypeSchema, {
      propsSchema: AWSScheduleGroupPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSScheduleGroupRequestSchema,
      outputsSchema: AWSScheduleGroupOutputsSchema,
      props,
    });
    const resource: AWSScheduleGroupResource =
      createAWSScheduleGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
