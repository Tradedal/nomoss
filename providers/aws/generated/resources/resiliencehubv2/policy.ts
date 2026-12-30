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
  new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((arn:aws(-[^:]+)?:kms:[a-zA-Z0-9-]*:[0-9]{12}:((key\\/[a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+)))|([a-zA-Z0-9-]{36})|(alias\\/[a-zA-Z0-9-_/]+))$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
    "u",
  ),
);

const AvailabilitySlo = Schema.Struct({
  Target: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Availability target percentage.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
}).annotate({ identifier: "AvailabilitySlo" });

const MultiAzTargets = Schema.Struct({
  RtoInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Recovery Time Objective in minutes.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  RpoInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Recovery Point Objective in minutes.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  DisasterRecoveryApproach: Schema.optionalKey(
    Schema.Literals([
      "ACTIVE_ACTIVE",
      "HOT_STANDBY",
      "WARM_STANDBY",
      "PILOT_LIGHT",
      "BACKUP_AND_RESTORE",
    ]).annotate({ description: "Multi-AZ disaster recovery approach." }),
  ),
}).annotate({ identifier: "MultiAzTargets" });

const MultiRegionTargets = Schema.Struct({
  RtoInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Recovery Time Objective in minutes.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  RpoInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Recovery Point Objective in minutes.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ),
  DisasterRecoveryApproach: Schema.optionalKey(
    Schema.Literals([
      "ACTIVE_ACTIVE",
      "HOT_STANDBY",
      "WARM_STANDBY",
      "PILOT_LIGHT",
      "BACKUP_AND_RESTORE",
    ]).annotate({ description: "Multi-Region disaster recovery approach." }),
  ),
}).annotate({ identifier: "MultiRegionTargets" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({ identifier: "Tag" });

const DataRecoveryTargets = Schema.Struct({
  TimeBetweenBackupsInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Time between backups in minutes.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({ identifier: "DataRecoveryTargets" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the policy.",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the policy.",
    }).check(Schema.isMaxCodePoints(615)),
  ),
  AvailabilitySlo: Schema.optionalKey(AvailabilitySlo),
  MultiAz: Schema.optionalKey(MultiAzTargets),
  MultiRegion: Schema.optionalKey(MultiRegionTargets),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags assigned to the policy." })
      .check(Schema.isMaxLength(50)),
  ),
  DataRecovery: Schema.optionalKey(DataRecoveryTargets),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The KMS key ID for encrypting policy data.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
});

export type AWSPolicyProps = typeof AWSPolicyPropsSchema.Type;

export const AWSPolicyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "resiliencehubv2",
  resource: "policy",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["KmsKeyId"]],
  },
  primaryIdentifier: ["/properties/PolicyArn"],
});

export const AWSPolicyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyResourceSchema,
);

export type AWSPolicyOutputs = typeof AWSPolicyOutputsSchema.Type;

export const AWSPolicyOutputsSchema = Schema.Struct({
  PolicyArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the policy." }).check(
      resourcePattern_3,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the policy was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the policy was last updated.",
      format: "date-time",
    }),
  ),
  AssociatedServiceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of services associated with this policy.",
    }).check(Schema.isInt()),
  ),
});

export type AWSPolicyRequest = typeof AWSPolicyRequestSchema.Type;

export const AWSPolicyRequestSchema = ResourceInputProperties;

/**
 * The AWSPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("resiliencehubv2"),
  resource: Schema.tag("policy"),
});

/**
 * The AWSPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyResource<
  Props = AWSPolicyProps,
> extends ResourceDeclaration<typeof AWSPolicyResourceTypeSchema.Type, Props> {
  /**
   * The PolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyArn() {
    return this.readOutput(
      "PolicyArn",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.PolicyArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The AssociatedServiceCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AssociatedServiceCount() {
    return this.readOutput(
      "AssociatedServiceCount",
      Schema.requiredKey(AWSPolicyOutputsSchema.fields.AssociatedServiceCount),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPolicyOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyResource(fields);
}

/**
 * The AWSPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicy = Effect.fn("AWSPolicy")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPolicyPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyResourceTypeSchema,
    {
      propsSchema: AWSPolicyPropsSchema,
      requestSchema: AWSPolicyRequestSchema,
      outputsSchema: AWSPolicyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyResource = createAWSPolicyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
