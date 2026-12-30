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
  new globalThis.RegExp("^[a-zA-Z0-9]+[a-zA-Z0-9\\.\\-_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("^.+$", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:iam::[0-9]{12}:role(\\/[a-zA-Z0-9+=,.@_-]{1,512})*?\\/[a-zA-Z0-9+=,.@_-]{1,64}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\d+\\-\\.:/@]{1,128}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:airflow-serverless:([a-z]{2}-[a-z]+-[0-9]{1}):([0-9]{12}):workflow\\/([a-zA-Z0-9][a-zA-Z0-9\\.\\-_]{0,254}-[a-zA-z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9]{32}$", "u"),
);

const Name = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9]+[a-zA-Z0-9\\.\\-_]*$",
    identifier: "Name",
  }),
);

const Description = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^.+$",
    identifier: "Description",
  }),
);

const S3Location = Schema.Struct({
  Bucket: Schema.String.check(Schema.isMinLength(1)),
  ObjectKey: Schema.String.check(Schema.isMinLength(1)),
  VersionId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "S3Location" });

const RoleArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:iam::[0-9]{12}:role(\\/[a-zA-Z0-9+=,.@_-]{1,512})*?\\/[a-zA-Z0-9+=,.@_-]{1,64}$",
    identifier: "RoleArn",
  }),
);

const EncryptionConfiguration = Schema.Struct({
  Type: Schema.Literals(["AWS_MANAGED_KEY", "CUSTOMER_MANAGED_KEY"]),
  KmsKeyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EncryptionConfiguration" });

const LoggingConfiguration = Schema.Struct({
  LogGroupName: Schema.String.check(Schema.isMinLength(1)),
}).annotate({ identifier: "LoggingConfiguration" });

const NetworkConfiguration = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetIds: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "NetworkConfiguration" });

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.Union([
    Schema.String.annotate({ description: "Tag value" }).check(
      Schema.isMaxCodePoints(256),
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Tag value" }).check(
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({ description: "A map of key-value pairs to be applied as tags" })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "Tags",
    }),
  );

const TriggerMode = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "TriggerMode",
  }),
);

const Arn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(?:-(?:cn|us-gov|iso|iso-b|iso-e|iso-f))?:airflow-serverless:([a-z]{2}-[a-z]+-[0-9]{1}):([0-9]{12}):workflow\\/([a-zA-Z0-9][a-zA-Z0-9\\.\\-_]{0,254}-[a-zA-z0-9]{10})$",
    identifier: "Arn",
  }),
);

const WorkflowVersion = Schema.String.check(
  Schema.isMinCodePoints(32),
  Schema.isMaxCodePoints(32),
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^[a-z0-9]{32}$",
    identifier: "WorkflowVersion",
  }),
);

const Timestamp = Schema.String.annotate({
  format: "date-time",
  identifier: "Timestamp",
});

const WorkflowStatus = Schema.Literals(["READY", "DELETING"]).annotate({
  identifier: "WorkflowStatus",
});

const ScheduleConfiguration = Schema.Struct({
  CronExpression: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ScheduleConfiguration" });

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_4),
  Schema.String.annotate({ description: "Tag value" }).check(
    Schema.isMaxCodePoints(256),
  ),
)
  .annotate({ description: "A map of key-value pairs to be applied as tags" })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "Tags_1",
    }),
  );

export type AWSWorkflowProps = typeof AWSWorkflowPropsSchema.Type;

export const AWSWorkflowResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mwaaserverless",
  resource: "workflow",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["EncryptionConfiguration"]],
  },
  primaryIdentifier: ["/properties/WorkflowArn"],
});

export const AWSWorkflowPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(Name),
    Description: Schema.optionalKey(Description),
    DefinitionS3Location: S3Location,
    RoleArn: RoleArn,
    EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
    LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
    Tags: Schema.optionalKey(Tags),
    TriggerMode: Schema.optionalKey(TriggerMode),
  }),
  AWSWorkflowResourceSchema,
);

export type AWSWorkflowOutputs = typeof AWSWorkflowOutputsSchema.Type;

export const AWSWorkflowOutputsSchema = Schema.Struct({
  WorkflowArn: Schema.optionalKey(Arn),
  WorkflowVersion: Schema.optionalKey(WorkflowVersion),
  CreatedAt: Schema.optionalKey(Timestamp),
  ModifiedAt: Schema.optionalKey(Timestamp),
  WorkflowStatus: Schema.optionalKey(WorkflowStatus),
  ScheduleConfiguration: Schema.optionalKey(ScheduleConfiguration),
});

export type AWSWorkflowRequest = typeof AWSWorkflowRequestSchema.Type;

export const AWSWorkflowRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(Name),
  Description: Schema.optionalKey(Description),
  DefinitionS3Location: S3Location,
  RoleArn: RoleArn,
  EncryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  LoggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  Tags: Schema.optionalKey(Tags_1),
  TriggerMode: Schema.optionalKey(TriggerMode),
});

/**
 * The AWSWorkflowResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWorkflowResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mwaaserverless"),
  resource: Schema.tag("workflow"),
});

/**
 * The AWSWorkflowResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWorkflowResource<
  Props = AWSWorkflowProps,
> extends ResourceDeclaration<
  typeof AWSWorkflowResourceTypeSchema.Type,
  Props
> {
  /**
   * The WorkflowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowArn() {
    return this.readOutput(
      "WorkflowArn",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.WorkflowArn),
    );
  }
  /**
   * The WorkflowVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowVersion() {
    return this.readOutput(
      "WorkflowVersion",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.WorkflowVersion),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The WorkflowStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkflowStatus() {
    return this.readOutput(
      "WorkflowStatus",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.WorkflowStatus),
    );
  }
  /**
   * The ScheduleConfiguration getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScheduleConfiguration() {
    return this.readOutput(
      "ScheduleConfiguration",
      Schema.requiredKey(AWSWorkflowOutputsSchema.fields.ScheduleConfiguration),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWorkflowOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWorkflowOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWorkflowDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWorkflowDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWorkflowResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWorkflowResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWorkflowResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWorkflowResource(fields);
}

/**
 * The AWSWorkflow function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWorkflow = Effect.fn("AWSWorkflow")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWorkflowProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWorkflowPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWorkflowResourceTypeSchema,
    {
      propsSchema: AWSWorkflowPropsSchema,
      requestSchema: AWSWorkflowRequestSchema,
      outputsSchema: AWSWorkflowOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWorkflowResource = createAWSWorkflowDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
