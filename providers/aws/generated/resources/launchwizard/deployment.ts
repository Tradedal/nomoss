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
  new globalThis.RegExp("^[a-zA-Z0-9-:]{3,256}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9][a-zA-Z0-9-]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_\\s\\.-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-cn|-us-gov)?:launchwizard:[a-z0-9-]+:[0-9]{12}:deployment\\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const DeploymentSpecifications = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1500)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1500)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(100).annotate({
    expected: "a value with at most 100 entries",
    identifier: "DeploymentSpecifications",
  }),
);

const Tags = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "Tags" });

const ResourceInputItems = Schema.Array(Tags).annotate({
  description: "Tags for LaunchWizard deployment",
});

const DeploymentStatus = Schema.Literals([
  "COMPLETED",
  "CREATING",
  "DELETE_IN_PROGRESS",
  "DELETE_INITIATING",
  "DELETE_FAILED",
  "DELETED",
  "FAILED",
  "IN_PROGRESS",
  "VALIDATING",
]).annotate({ identifier: "DeploymentStatus" });

const DeploymentSpecifications_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1500)),
).check(
  Schema.isMinProperties(1),
  Schema.isMaxProperties(100).annotate({
    expected: "a value with at most 100 entries",
    identifier: "DeploymentSpecifications_1",
  }),
);

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "launchwizard",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DeploymentPatternName"], ["Name"], ["WorkloadName"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDeploymentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DeploymentPatternName: Schema.String.annotate({
      description: "Workload deployment pattern name",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
    Name: Schema.String.annotate({
      description: "Name of LaunchWizard deployment",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_4,
    ),
    Specifications: Schema.optionalKey(DeploymentSpecifications),
    Tags: Schema.optionalKey(ResourceInputItems),
    WorkloadName: Schema.String.annotate({
      description: "Workload Name for LaunchWizard deployment",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  }),
  AWSDeploymentResourceSchema,
);

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the LaunchWizard deployment",
    }).check(resourcePattern_6),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp of LaunchWizard deployment creation",
      format: "date-time",
    }),
  ),
  DeletedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp of LaunchWizard deployment deletion",
      format: "date-time",
    }),
  ),
  DeploymentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Deployment ID of the LaunchWizard deployment",
    }).check(
      Schema.isMinCodePoints(2),
      Schema.isMaxCodePoints(128),
      resourcePattern_7,
    ),
  ),
  ResourceGroup: Schema.optionalKey(
    Schema.String.annotate({
      description: "Resource Group Name created for LaunchWizard deployment",
    }),
  ),
  Status: Schema.optionalKey(DeploymentStatus),
});

export type AWSDeploymentRequest = typeof AWSDeploymentRequestSchema.Type;

export const AWSDeploymentRequestSchema = Schema.Struct({
  DeploymentPatternName: Schema.String.annotate({
    description: "Workload deployment pattern name",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  Name: Schema.String.annotate({
    description: "Name of LaunchWizard deployment",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_4,
  ),
  Specifications: Schema.optionalKey(DeploymentSpecifications_1),
  Tags: Schema.optionalKey(ResourceInputItems),
  WorkloadName: Schema.String.annotate({
    description: "Workload Name for LaunchWizard deployment",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_5,
  ),
});

/**
 * The AWSDeploymentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("launchwizard"),
  resource: Schema.tag("deployment"),
});

/**
 * The AWSDeploymentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDeploymentResource<
  Props = AWSDeploymentProps,
> extends ResourceDeclaration<
  typeof AWSDeploymentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DeletedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeletedAt() {
    return this.readOutput(
      "DeletedAt",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeletedAt),
    );
  }
  /**
   * The DeploymentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeploymentId() {
    return this.readOutput(
      "DeploymentId",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeploymentId),
    );
  }
  /**
   * The ResourceGroup getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceGroup() {
    return this.readOutput(
      "ResourceGroup",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.ResourceGroup),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSDeploymentOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDeploymentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDeploymentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDeploymentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDeploymentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDeploymentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDeploymentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDeploymentResource(fields);
}

/**
 * The AWSDeployment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDeploymentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDeploymentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDeploymentResourceTypeSchema,
    {
      propsSchema: AWSDeploymentPropsSchema,
      requestSchema: AWSDeploymentRequestSchema,
      outputsSchema: AWSDeploymentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDeploymentResource = createAWSDeploymentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
