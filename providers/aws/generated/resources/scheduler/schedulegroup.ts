// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "Key for the tag" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  Value: Schema.String.annotate({ description: "Value for the tag" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({
  description: "Tag to associate with the resource.",
  identifier: "Tag",
});

type ScheduleGroupState = "ACTIVE" | "DELETING";

const ScheduleGroupState = Schema.Literals(["ACTIVE", "DELETING"]).annotate({
  description: "Specifies the state of the schedule group.",
  identifier: "ScheduleGroupState",
});

export interface AWSScheduleGroupProps {
  readonly Name?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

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
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
          }),
        ),
    ),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description: "The list of tags to associate with the schedule group.",
        })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
    ),
  }),
  AWSScheduleGroupResourceSchema,
);

export interface AWSScheduleGroupOutputs {
  readonly Arn?: string;
  readonly CreationDate?: string;
  readonly LastModificationDate?: string;
  readonly State?: ScheduleGroupState;
  readonly Name?: string;
}

export const AWSScheduleGroupOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the schedule group.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
        }),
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
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
        }),
      ),
  ),
});

export interface AWSScheduleGroupRequest {
  readonly Name?: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSScheduleGroupRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[0-9a-zA-Z-_.]+$",
        }),
      ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The list of tags to associate with the schedule group.",
      })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

/**
 * The AWSScheduleGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSScheduleGroupRelationshipIssues = [];

export const AWSScheduleGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("scheduler"),
  resource: Schema.Literal("schedulegroup"),
});

/**
 * The AWSScheduleGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSScheduleGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSScheduleGroup = Effect.fn("AWSScheduleGroup")(
  function* (input: { logicalId: string; props: AWSScheduleGroupProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSScheduleGroupPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSScheduleGroupResourceTypeSchema, {
      propsSchema: AWSScheduleGroupPropsSchema,
      requestSchema: AWSScheduleGroupRequestSchema,
      outputsSchema: AWSScheduleGroupOutputsSchema,
      props,
    });

    const resource: AWSScheduleGroupResource =
      createAWSScheduleGroupDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
