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
  new globalThis.RegExp("[a-zA-Z0-9_-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[^\\p{C}]+", "u"),
);

const InProgressTimeoutInMinutes = Schema.Number.annotate({
  description:
    "Specifies the amount of time, in minutes, this device has to finish execution of this job.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10080).annotate({
    expected: "a value less than or equal to 10080",
    identifier: "InProgressTimeoutInMinutes",
  }),
);

const BaseRatePerMinute = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "BaseRatePerMinute",
  }),
);

const IncrementFactor = Schema.Finite.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(5).annotate({
    expected: "a value less than or equal to 5",
    identifier: "IncrementFactor",
  }),
);

const NumberOfNotifiedThings = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "NumberOfNotifiedThings",
  }),
);

const NumberOfSucceededThings = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "NumberOfSucceededThings",
  }),
);

const RateIncreaseCriteria = Schema.Struct({
  NumberOfNotifiedThings: Schema.optionalKey(NumberOfNotifiedThings),
  NumberOfSucceededThings: Schema.optionalKey(NumberOfSucceededThings),
}).annotate({ identifier: "RateIncreaseCriteria" });

const ExponentialRolloutRate = Schema.Struct({
  BaseRatePerMinute: BaseRatePerMinute,
  IncrementFactor: IncrementFactor,
  RateIncreaseCriteria: RateIncreaseCriteria,
}).annotate({
  description: "Allows you to create an exponential rate of rollout for a job.",
  identifier: "ExponentialRolloutRate",
});

const MaximumPerMinute = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MaximumPerMinute",
  }),
);

const Action = Schema.Literal("CANCEL").annotate({ identifier: "Action" });

const FailureType = Schema.Literals([
  "FAILED",
  "REJECTED",
  "TIMED_OUT",
  "ALL",
]).annotate({ identifier: "FailureType" });

const MinNumberOfExecutedThings = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "MinNumberOfExecutedThings",
  }),
);

const ThresholdPercentage = Schema.Finite.check(
  Schema.isLessThanOrEqualTo(100).annotate({
    expected: "a value less than or equal to 100",
    identifier: "ThresholdPercentage",
  }),
);

const AbortCriteria = Schema.Struct({
  Action: Action,
  FailureType: FailureType,
  MinNumberOfExecutedThings: MinNumberOfExecutedThings,
  ThresholdPercentage: ThresholdPercentage,
}).annotate({
  description:
    "The criteria that determine when and how a job abort takes place.",
  identifier: "AbortCriteria",
});

const RoleArn = Schema.String.annotate({
  description:
    "The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "RoleArn",
  }),
);

const ExpiresInSec = Schema.Number.annotate({
  description: "How number (in seconds) pre-signed URLs are valid.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(60),
  Schema.isLessThanOrEqualTo(3600).annotate({
    expected: "a value less than or equal to 3600",
    identifier: "ExpiresInSec",
  }),
);

const JobRetryFailureType = Schema.Literals([
  "FAILED",
  "TIMED_OUT",
  "ALL",
]).annotate({ identifier: "JobRetryFailureType" });

const RetryCriteria = Schema.Struct({
  NumberOfRetries: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ),
  ),
  FailureType: Schema.optionalKey(JobRetryFailureType),
}).annotate({
  description: "Specifies how many times a failure type should be retried.",
  identifier: "RetryCriteria",
});

const MaintenanceWindow = Schema.Struct({
  StartTime: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  DurationInMinutes: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1430),
    ),
  ),
}).annotate({
  description: "Specifies a start time and duration for a scheduled Job.",
  identifier: "MaintenanceWindow",
});

const DestinationPackageVersion = Schema.String.annotate({
  description:
    "Specifies target package version ARNs for a software update job.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1600).annotate({
    expected: "a string with at most 1600 code points",
    identifier: "DestinationPackageVersion",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  JobArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional for copying a JobTemplate from a pre-existing Job configuration.",
    }),
  ),
  JobTemplateId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Description: Schema.String.annotate({
    description: "A description of the Job Template.",
  }).check(Schema.isMaxCodePoints(2028), resourcePattern_2),
  Document: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The job document. Required if you don't specify a value for documentSource.",
    }).check(Schema.isMaxCodePoints(32768)),
  ),
  DocumentSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An S3 link to the job document to use in the template. Required if you don't specify a value for document.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1350)),
  ),
  TimeoutConfig: Schema.optionalKey(
    Schema.Struct({
      InProgressTimeoutInMinutes: InProgressTimeoutInMinutes,
    }).annotate({
      description:
        "Specifies the amount of time each device has to finish its execution of the job.",
    }),
  ),
  JobExecutionsRolloutConfig: Schema.optionalKey(
    Schema.Struct({
      ExponentialRolloutRate: Schema.optionalKey(ExponentialRolloutRate),
      MaximumPerMinute: Schema.optionalKey(MaximumPerMinute),
    }).annotate({
      description: "Allows you to create a staged rollout of a job.",
    }),
  ),
  AbortConfig: Schema.optionalKey(
    Schema.Struct({
      CriteriaList: Schema.Array(AbortCriteria).check(Schema.isMinLength(1)),
    }).annotate({
      description:
        "The criteria that determine when and how a job abort takes place.",
    }),
  ),
  PresignedUrlConfig: Schema.optionalKey(
    Schema.Struct({
      RoleArn: RoleArn,
      ExpiresInSec: Schema.optionalKey(ExpiresInSec),
    }).annotate({ description: "Configuration for pre-signed S3 URLs." }),
  ),
  JobExecutionsRetryConfig: Schema.optionalKey(
    Schema.Struct({
      RetryCriteriaList: Schema.optionalKey(
        Schema.Array(RetryCriteria).check(
          Schema.isMinLength(1),
          Schema.isMaxLength(2),
        ),
      ),
    }),
  ),
  MaintenanceWindows: Schema.optionalKey(Schema.Array(MaintenanceWindow)),
  DestinationPackageVersions: Schema.optionalKey(
    Schema.Array(DestinationPackageVersion),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "Metadata that can be used to manage the JobTemplate.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSJobTemplateProps = typeof AWSJobTemplatePropsSchema.Type;

export const AWSJobTemplateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "iot",
    resource: "jobtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["JobTemplateId"],
        ["JobArn"],
        ["Description"],
        ["Document"],
        ["DocumentSource"],
        ["TimeoutConfig"],
        ["JobExecutionsRolloutConfig"],
        ["AbortConfig"],
        ["PresignedUrlConfig"],
        ["DestinationPackageVersions"],
        ["JobExecutionsRetryConfig"],
        ["MaintenanceWindows"],
        ["Tags"],
      ],
    },
    primaryIdentifier: ["/properties/JobTemplateId"],
  },
);

export const AWSJobTemplatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSJobTemplateResourceSchema,
);

export type AWSJobTemplateOutputs = typeof AWSJobTemplateOutputsSchema.Type;

export const AWSJobTemplateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  JobTemplateId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
});

export type AWSJobTemplateRequest = typeof AWSJobTemplateRequestSchema.Type;

export const AWSJobTemplateRequestSchema = ResourceInputProperties;

/**
 * The AWSJobTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSJobTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("jobtemplate"),
});

/**
 * The AWSJobTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSJobTemplateResource<
  Props = AWSJobTemplateProps,
> extends ResourceDeclaration<
  typeof AWSJobTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSJobTemplateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The JobTemplateId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JobTemplateId() {
    return this.readOutput(
      "JobTemplateId",
      AWSJobTemplateOutputsSchema.fields.JobTemplateId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSJobTemplateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSJobTemplateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSJobTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSJobTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSJobTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSJobTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSJobTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSJobTemplateResource(fields);
}

/**
 * The AWSJobTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSJobTemplate = Effect.fn("AWSJobTemplate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSJobTemplateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSJobTemplatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSJobTemplateResourceTypeSchema,
    {
      propsSchema: AWSJobTemplatePropsSchema,
      requestSchema: AWSJobTemplateRequestSchema,
      outputsSchema: AWSJobTemplateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSJobTemplateResource = createAWSJobTemplateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
