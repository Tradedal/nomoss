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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._-]{3,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._\\- ]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]{2}:[0-9]{2}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9._/\\-:]+$", "u"),
);

const QueryParameter = Schema.String.annotate({
  description:
    "The value of the QueryParameter. Possible values: $StartTime$, $EndTime$, $Period$.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "QueryParameter",
  }),
);

const ResourceInputItems = Schema.Array(QueryParameter)
  .annotate({
    description:
      "The placeholder keys in the QueryStatement. For example: $StartTime$, $EndTime$, $Period$.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(10));

const Widget = Schema.Struct({
  QueryStatement: Schema.String.annotate({
    description: "The SQL query statement on one or more event data stores.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10000),
    resourcePattern_2,
  ),
  QueryParameters: Schema.optionalKey(ResourceInputItems),
  ViewProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          resourcePattern_4,
        ),
        ResourceOutputSchema(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(128),
            resourcePattern_4,
          ),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    ).annotate({ description: "The view properties of the widget." }),
  ),
}).annotate({ description: "The dashboard widget", identifier: "Widget" });

const RefreshSchedule = Schema.Struct({
  Frequency: Schema.optionalKey(
    Schema.Struct({
      Unit: Schema.Literals(["HOURS", "DAYS"]).annotate({
        description: "The frequency unit. Supported values are HOURS and DAYS.",
      }),
      Value: Schema.Number.annotate({
        description: "The frequency value.",
      }).check(Schema.isInt()),
    }),
  ),
  TimeOfDay: Schema.optionalKey(
    Schema.String.annotate({
      description: "StartTime of the automatic schedule refresh.",
    }).check(resourcePattern_5),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ENABLED", "DISABLED"]).annotate({
      description:
        "The status of the schedule. Supported values are ENABLED and DISABLED.",
    }),
  ),
}).annotate({
  description:
    "Configures the automatic refresh schedule for the dashboard. Includes the frequency unit (DAYS or HOURS) and value, as well as the status (ENABLED or DISABLED) of the refresh schedule.",
  identifier: "RefreshSchedule",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "An arbitrary set of tags (key-value pairs) for this dashboard.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag);

const Timestamp = Schema.String.annotate({ identifier: "Timestamp" });

const Widget_1 = Schema.Struct({
  QueryStatement: Schema.String.annotate({
    description: "The SQL query statement on one or more event data stores.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(10000),
    resourcePattern_2,
  ),
  QueryParameters: Schema.optionalKey(ResourceInputItems),
  ViewProperties: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_3),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_4,
      ),
    ).annotate({ description: "The view properties of the widget." }),
  ),
}).annotate({ description: "The dashboard widget", identifier: "Widget_1" });

export type AWSDashboardProps = typeof AWSDashboardPropsSchema.Type;

export const AWSDashboardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudtrail",
  resource: "dashboard",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/DashboardArn"],
});

export const AWSDashboardPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Widgets: Schema.optionalKey(
      Schema.Array(Widget)
        .annotate({ description: "List of widgets on the dashboard" })
        .check(Schema.isUnique()),
    ),
    RefreshSchedule: Schema.optionalKey(RefreshSchedule),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the dashboard.",
      }).check(resourcePattern_6),
    ),
    TerminationProtectionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether the dashboard is protected from termination.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSDashboardResourceSchema,
);

export type AWSDashboardOutputs = typeof AWSDashboardOutputsSchema.Type;

export const AWSDashboardOutputsSchema = Schema.Struct({
  DashboardArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the dashboard." }).check(
      resourcePattern_7,
    ),
  ),
  CreatedTimestamp: Schema.optionalKey(Timestamp),
  UpdatedTimestamp: Schema.optionalKey(Timestamp),
  Status: Schema.optionalKey(
    Schema.Literals([
      "CREATING",
      "CREATED",
      "UPDATING",
      "UPDATED",
      "DELETING",
    ]).annotate({
      description:
        "The status of the dashboard. Values are CREATING, CREATED, UPDATING, UPDATED and DELETING.",
    }),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["MANAGED", "CUSTOM"]).annotate({
      description: "The type of the dashboard. Values are CUSTOM and MANAGED.",
    }),
  ),
});

export type AWSDashboardRequest = typeof AWSDashboardRequestSchema.Type;

export const AWSDashboardRequestSchema = Schema.Struct({
  Widgets: Schema.optionalKey(
    Schema.Array(Widget_1)
      .annotate({ description: "List of widgets on the dashboard" })
      .check(Schema.isUnique()),
  ),
  RefreshSchedule: Schema.optionalKey(RefreshSchedule),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the dashboard." }).check(
      resourcePattern_6,
    ),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the dashboard is protected from termination.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSDashboardResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDashboardResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudtrail"),
  resource: Schema.tag("dashboard"),
});

/**
 * The AWSDashboardResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDashboardResource<
  Props = AWSDashboardProps,
> extends ResourceDeclaration<
  typeof AWSDashboardResourceTypeSchema.Type,
  Props
> {
  /**
   * The DashboardArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DashboardArn() {
    return this.readOutput(
      "DashboardArn",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.DashboardArn),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.CreatedTimestamp),
    );
  }
  /**
   * The UpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedTimestamp() {
    return this.readOutput(
      "UpdatedTimestamp",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.UpdatedTimestamp),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.Status),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSDashboardOutputsSchema.fields.Type),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDashboardOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDashboardOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDashboardDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDashboardDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDashboardResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDashboardResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDashboardResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDashboardResource(fields);
}

/**
 * The AWSDashboard function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDashboard = Effect.fn("AWSDashboard")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDashboardProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDashboardPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDashboardResourceTypeSchema,
    {
      propsSchema: AWSDashboardPropsSchema,
      requestSchema: AWSDashboardRequestSchema,
      outputsSchema: AWSDashboardOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDashboardResource = createAWSDashboardDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
