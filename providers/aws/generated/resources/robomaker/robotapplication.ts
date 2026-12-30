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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    "u",
  ),
);

const SourceConfig = Schema.Struct({
  S3Bucket: Schema.String.annotate({
    description:
      "The Arn of the S3Bucket that stores the robot application source.",
  }),
  S3Key: Schema.String.annotate({
    description: "The s3 key of robot application source.",
  }),
  Architecture: Schema.Literals(["X86_64", "ARM64", "ARMHF"]).annotate({
    description: "The architecture of robot application.",
  }),
}).annotate({ identifier: "SourceConfig" });

const ResourceInputItems = Schema.Array(SourceConfig).annotate({
  description: "The sources of the robot application.",
});

const RobotSoftwareSuite = Schema.Struct({
  Name: Schema.Literals(["ROS", "ROS2", "General"]).annotate({
    description: "The name of robot software suite.",
  }),
  Version: Schema.optionalKey(
    Schema.Literals(["Kinetic", "Melodic", "Dashing"]).annotate({
      description: "The version of robot software suite.",
    }),
  ),
}).annotate({
  description: "The robot software suite used by the robot application.",
  identifier: "RobotSoftwareSuite",
});

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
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
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]*:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*",
    identifier: "Arn",
  }),
);

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSRobotApplicationProps =
  typeof AWSRobotApplicationPropsSchema.Type;

export const AWSRobotApplicationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "robomaker",
    resource: "robotapplication",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSRobotApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the robot application.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
    Sources: Schema.optionalKey(ResourceInputItems),
    Environment: Schema.optionalKey(
      Schema.String.annotate({
        description: "The URI of the Docker image for the robot application.",
      }),
    ),
    RobotSoftwareSuite: RobotSoftwareSuite,
    CurrentRevisionId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The revision ID of robot application.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
    ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSRobotApplicationResourceSchema,
);

export type AWSRobotApplicationOutputs =
  typeof AWSRobotApplicationOutputsSchema.Type;

export const AWSRobotApplicationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
});

export type AWSRobotApplicationRequest =
  typeof AWSRobotApplicationRequestSchema.Type;

export const AWSRobotApplicationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the robot application.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Sources: Schema.optionalKey(ResourceInputItems),
  Environment: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URI of the Docker image for the robot application.",
    }),
  ),
  RobotSoftwareSuite: RobotSoftwareSuite,
  CurrentRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The revision ID of robot application.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(40)),
  ),
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSRobotApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRobotApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("robomaker"),
  resource: Schema.tag("robotapplication"),
});

/**
 * The AWSRobotApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRobotApplicationResource<
  Props = AWSRobotApplicationProps,
> extends ResourceDeclaration<
  typeof AWSRobotApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRobotApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRobotApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRobotApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRobotApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRobotApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRobotApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRobotApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRobotApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRobotApplicationResource(fields);
}

/**
 * The AWSRobotApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRobotApplication = Effect.fn("AWSRobotApplication")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRobotApplicationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRobotApplicationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRobotApplicationResourceTypeSchema,
      {
        propsSchema: AWSRobotApplicationPropsSchema,
        requestSchema: AWSRobotApplicationRequestSchema,
        outputsSchema: AWSRobotApplicationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRobotApplicationResource =
      createAWSRobotApplicationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
