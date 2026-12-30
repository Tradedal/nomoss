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
  new globalThis.RegExp("[a-zA-Z][_a-zA-Z0-9]*", "u"),
);

const ControlInputParameter = Schema.Struct({
  ParameterName: Schema.String,
  ParameterValue: Schema.String,
}).annotate({ identifier: "ControlInputParameter" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const FrameworkControl = Schema.Struct({
  ControlName: Schema.String.annotate({
    description:
      "The name of a control. This name is between 1 and 256 characters.",
  }),
  ControlInputParameters: Schema.optionalKey(
    Schema.Array(ControlInputParameter)
      .annotate({
        description: "A list of ParameterName and ParameterValue pairs.",
      })
      .check(Schema.isUnique()),
  ),
  ControlScope: Schema.optionalKey(
    Schema.Struct({
      ComplianceResourceIds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "The ID of the only AWS resource that you want your control scope to contain.",
        }),
      ),
      ComplianceResourceTypes: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            "Describes whether the control scope includes one or more types of resources, such as `EFS` or `RDS`.",
        }),
      ),
      Tags: Schema.optionalKey(
        Schema.Array(Tag).annotate({
          description:
            "Describes whether the control scope includes resources with one or more tags. Each tag is a key-value pair.",
        }),
      ),
    }).annotate({
      description:
        "The scope of a control. The control scope defines what the control will evaluate. Three examples of control scopes are: a specific backup plan, all backup plans with a specific tag, or all backup plans.",
    }),
  ),
}).annotate({ identifier: "FrameworkControl" });

const ResourceInputProperties = Schema.Struct({
  FrameworkName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique name of a framework. This name is between 1 and 256 characters, starting with a letter, and consisting of letters (a-z, A-Z), numbers (0-9), and underscores (_).",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
  FrameworkDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional description of the framework with a maximum 1,024 characters.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  FrameworkControls: Schema.Array(FrameworkControl)
    .annotate({
      description:
        "Contains detailed information about all of the controls of a framework. Each framework must contain at least one control.",
    })
    .check(Schema.isUnique()),
  FrameworkTags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "Metadata that you can assign to help organize the frameworks that you create. Each tag is a key-value pair.",
    }),
  ),
});

export type AWSFrameworkProps = typeof AWSFrameworkPropsSchema.Type;

export const AWSFrameworkResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "backup",
  resource: "framework",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FrameworkName"]],
  },
  primaryIdentifier: ["/properties/FrameworkArn"],
});

export const AWSFrameworkPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFrameworkResourceSchema,
);

export type AWSFrameworkOutputs = typeof AWSFrameworkOutputsSchema.Type;

export const AWSFrameworkOutputsSchema = Schema.Struct({
  FrameworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An Amazon Resource Name (ARN) that uniquely identifies Framework as a resource",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time that a framework is created, in ISO 8601 representation. The value of CreationTime is accurate to milliseconds. For example, 2020-07-10T15:00:00.000-08:00 represents the 10th of July 2020 at 3:00 PM 8 hours behind UTC.",
    }),
  ),
  FrameworkStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A framework consists of one or more controls. Each control governs a resource, such as backup plans, backup selections, backup vaults, or recovery points. You can also turn AWS Config recording on or off for each resource. The statuses are:\n\n`ACTIVE` when recording is turned on for all resources governed by the framework.\n\n`PARTIALLY_ACTIVE` when recording is turned off for at least one resource governed by the framework.\n\n`INACTIVE` when recording is turned off for all resources governed by the framework.\n\n`UNAVAILABLE` when AWS Backup is unable to validate recording status at this time.",
    }),
  ),
  DeploymentStatus: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The deployment status of a framework. The statuses are: `CREATE_IN_PROGRESS | UPDATE_IN_PROGRESS | DELETE_IN_PROGRESS | COMPLETED | FAILED`",
    }),
  ),
});

export type AWSFrameworkRequest = typeof AWSFrameworkRequestSchema.Type;

export const AWSFrameworkRequestSchema = ResourceInputProperties;

/**
 * The AWSFrameworkResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFrameworkResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("backup"),
  resource: Schema.tag("framework"),
});

/**
 * The AWSFrameworkResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFrameworkResource<
  Props = AWSFrameworkProps,
> extends ResourceDeclaration<
  typeof AWSFrameworkResourceTypeSchema.Type,
  Props
> {
  /**
   * The FrameworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FrameworkArn() {
    return this.readOutput(
      "FrameworkArn",
      Schema.requiredKey(AWSFrameworkOutputsSchema.fields.FrameworkArn),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSFrameworkOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The FrameworkStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FrameworkStatus() {
    return this.readOutput(
      "FrameworkStatus",
      Schema.requiredKey(AWSFrameworkOutputsSchema.fields.FrameworkStatus),
    );
  }
  /**
   * The DeploymentStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentStatus() {
    return this.readOutput(
      "DeploymentStatus",
      Schema.requiredKey(AWSFrameworkOutputsSchema.fields.DeploymentStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFrameworkOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFrameworkOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFrameworkDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFrameworkDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFrameworkResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFrameworkResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFrameworkResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFrameworkResource(fields);
}

/**
 * The AWSFramework function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFramework = Effect.fn("AWSFramework")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSFrameworkProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSFrameworkPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSFrameworkResourceTypeSchema,
    {
      propsSchema: AWSFrameworkPropsSchema,
      requestSchema: AWSFrameworkRequestSchema,
      outputsSchema: AWSFrameworkOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSFrameworkResource = createAWSFrameworkDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
