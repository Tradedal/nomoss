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
  Key: Schema.String.annotate({
    description:
      "A unique identifier for the tag. The combination of tag keys and values can help you organize and categorize your resources.",
  })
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
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  })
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
  description:
    "Metadata that you can assign to a cloudwatch dashboard. Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values.",
  identifier: "Tag",
});

export interface AWSDashboardProps {
  readonly DashboardName?: string;
  readonly DashboardBody: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSDashboardResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudwatch",
  resource: "dashboard",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DashboardName"]],
  },
  primaryIdentifier: ["/properties/DashboardName"],
});

export const AWSDashboardPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DashboardName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the dashboard. The name must be between 1 and 255 characters. If you do not specify a name, one will be generated automatically.",
      }),
    ),
    DashboardBody: Schema.String.annotate({
      description:
        "The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard",
    }),
    Tags: Schema.optionalKey(
      Schema.Array(Tag)
        .annotate({
          description:
            "A list of key-value pairs to associate with the cloudwatch dashboard. You can associate up to 50 tags with a dashboard",
        })
        .check(
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        )
        .check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
    ),
  }),
  AWSDashboardResourceSchema,
);

export interface AWSDashboardOutputs {
  readonly DashboardName?: string;
}

export const AWSDashboardOutputsSchema = Schema.Struct({
  DashboardName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the dashboard. The name must be between 1 and 255 characters. If you do not specify a name, one will be generated automatically.",
    }),
  ),
});

export interface AWSDashboardRequest {
  readonly DashboardName?: string;
  readonly DashboardBody: string;
  readonly Tags?: ReadonlyArray<Tag>;
}

export const AWSDashboardRequestSchema = Schema.Struct({
  DashboardName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the dashboard. The name must be between 1 and 255 characters. If you do not specify a name, one will be generated automatically.",
    }),
  ),
  DashboardBody: Schema.String.annotate({
    description:
      "The detailed information about the dashboard in JSON format, including the widgets to include and their location on the dashboard",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs to associate with the cloudwatch dashboard. You can associate up to 50 tags with a dashboard",
      })
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      )
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
});

/**
 * The AWSDashboardRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDashboardRelationshipIssues = [];

export const AWSDashboardResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cloudwatch"),
  resource: Schema.Literal("dashboard"),
});

/**
 * The AWSDashboardResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSDashboardResource<
  Props = AWSDashboardProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cloudwatch";
  readonly resource: "dashboard";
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
        service: "cloudwatch",
        resource: "dashboard",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DashboardName(): Required<AWSDashboardOutputs>["DashboardName"] {
    const value: Required<AWSDashboardOutputs>["DashboardName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DashboardName",
        Schema.requiredKey(AWSDashboardOutputsSchema.fields.DashboardName),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSDashboardDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDashboardResource<Props> {
  const resource: AWSDashboardResource<Props> = new AWSDashboardResource<Props>(
    key,
    props,
    binding,
  );

  return resource;
}

/**
 * The AWSDashboard resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDashboard = Effect.fn("AWSDashboard")(function* (input: {
  logicalId: string;
  props: AWSDashboardProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSDashboardPropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSDashboardResourceTypeSchema, {
    propsSchema: AWSDashboardPropsSchema,
    requestSchema: AWSDashboardRequestSchema,
    outputsSchema: AWSDashboardOutputsSchema,
    props,
  });

  const resource: AWSDashboardResource = createAWSDashboardDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
