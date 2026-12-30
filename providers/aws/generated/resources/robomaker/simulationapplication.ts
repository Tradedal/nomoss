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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp("1.x", "u"));

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9][a-z0-9.\\-]*[a-z0-9]", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_\\-]*", "u"),
);

const RenderingEngine = Schema.Struct({
  Name: Schema.Literal("OGRE").annotate({
    description: "The name of the rendering engine.",
  }),
  Version: Schema.String.annotate({
    description: "The version of the rendering engine.",
  }).check(resourcePattern_1),
}).annotate({
  description: "Information about a rendering engine.",
  identifier: "RenderingEngine",
});

const RobotSoftwareSuite = Schema.Struct({
  Name: Schema.Literals(["ROS", "ROS2", "General"]).annotate({
    description: "The name of the robot software suite.",
  }),
  Version: Schema.optionalKey(
    Schema.Literals(["Kinetic", "Melodic", "Dashing", "Foxy"]).annotate({
      description: "The version of the robot software suite.",
    }),
  ),
}).annotate({
  description: "Information about a robot software suite.",
  identifier: "RobotSoftwareSuite",
});

const SimulationSoftwareSuite = Schema.Struct({
  Name: Schema.Literals(["Gazebo", "RosbagPlay", "SimulationRuntime"]).annotate(
    { description: "The name of the simulation software suite." },
  ),
  Version: Schema.optionalKey(
    Schema.Literals([
      "7",
      "9",
      "11",
      "Kinetic",
      "Melodic",
      "Dashing",
      "Foxy",
    ]).annotate({
      description: "The version of the simulation software suite.",
    }),
  ),
}).annotate({
  description: "Information about a simulation software suite.",
  identifier: "SimulationSoftwareSuite",
});

const SourceConfig = Schema.Struct({
  S3Bucket: Schema.String.annotate({
    description: "The Amazon S3 bucket name.",
  }).check(resourcePattern_2),
  S3Key: Schema.String.annotate({ description: "The s3 object key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
  Architecture: Schema.Literals(["X86_64", "ARM64", "ARMHF"]).annotate({
    description: "The target processor architecture for the application.",
  }),
}).annotate({
  description: "Information about a source configuration.",
  identifier: "SourceConfig",
});

const ResourceInputItems = Schema.Array(SourceConfig).annotate({
  description: "The sources of the simulation application.",
});

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.Union([
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const Arn = Schema.String.check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    identifier: "Arn",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_3),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSSimulationApplicationProps =
  typeof AWSSimulationApplicationPropsSchema.Type;

export const AWSSimulationApplicationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "robomaker",
    resource: "simulationapplication",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSimulationApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the simulation application.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_5,
      ),
    ),
    CurrentRevisionId: Schema.optionalKey(
      Schema.String.annotate({ description: "The current revision id." }),
    ),
    RenderingEngine: Schema.optionalKey(RenderingEngine),
    RobotSoftwareSuite: RobotSoftwareSuite,
    SimulationSoftwareSuite: SimulationSoftwareSuite,
    Sources: Schema.optionalKey(ResourceInputItems),
    Environment: Schema.optionalKey(
      Schema.String.annotate({
        description: "The URI of the Docker image for the robot application.",
      }),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSSimulationApplicationResourceSchema,
);

export type AWSSimulationApplicationOutputs =
  typeof AWSSimulationApplicationOutputsSchema.Type;

export const AWSSimulationApplicationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
});

export type AWSSimulationApplicationRequest =
  typeof AWSSimulationApplicationRequestSchema.Type;

export const AWSSimulationApplicationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the simulation application.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_5,
    ),
  ),
  CurrentRevisionId: Schema.optionalKey(
    Schema.String.annotate({ description: "The current revision id." }),
  ),
  RenderingEngine: Schema.optionalKey(RenderingEngine),
  RobotSoftwareSuite: RobotSoftwareSuite,
  SimulationSoftwareSuite: SimulationSoftwareSuite,
  Sources: Schema.optionalKey(ResourceInputItems),
  Environment: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URI of the Docker image for the robot application.",
    }),
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSSimulationApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSimulationApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("robomaker"),
  resource: Schema.tag("simulationapplication"),
});

/**
 * The AWSSimulationApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSimulationApplicationResource<
  Props = AWSSimulationApplicationProps,
> extends ResourceDeclaration<
  typeof AWSSimulationApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSimulationApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSimulationApplicationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSimulationApplicationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSimulationApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSimulationApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSimulationApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSimulationApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSimulationApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSimulationApplicationResource(fields);
}

/**
 * The AWSSimulationApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSimulationApplication = Effect.fn("AWSSimulationApplication")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSimulationApplicationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSimulationApplicationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSimulationApplicationResourceTypeSchema,
      {
        propsSchema: AWSSimulationApplicationPropsSchema,
        requestSchema: AWSSimulationApplicationRequestSchema,
        outputsSchema: AWSSimulationApplicationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSimulationApplicationResource =
      createAWSSimulationApplicationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
