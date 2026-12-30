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
  new globalThis.RegExp(
    "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-/.#]+$", "u"),
);

const S3Configuration = Schema.Struct({
  DestinationIdentifier: Schema.String.check(resourcePattern_1),
  RoleArn: Schema.String,
}).annotate({ identifier: "S3Configuration" });

const DestinationConfiguration = Schema.Struct({
  S3Configuration: Schema.optionalKey(S3Configuration),
}).annotate({ identifier: "DestinationConfiguration" });

const ScheduledQueryState = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "ScheduledQueryState",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1024)),
  ),
  QueryLanguage: Schema.String,
  QueryString: Schema.String.check(Schema.isMaxCodePoints(10000)),
  LogGroupIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(50),
    ),
  ),
  ScheduleExpression: Schema.String.check(Schema.isMaxCodePoints(256)),
  Timezone: Schema.optionalKey(Schema.String.check(Schema.isMinLength(1))),
  StartTimeOffset: Schema.optionalKey(Schema.Int),
  DestinationConfiguration: Schema.optionalKey(DestinationConfiguration),
  ScheduleStartTime: Schema.optionalKey(Schema.Finite),
  ScheduleEndTime: Schema.optionalKey(Schema.Finite),
  ExecutionRoleArn: Schema.String,
  State: Schema.optionalKey(ScheduledQueryState),
  Tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
        ),
        Value: Schema.String.check(Schema.isMaxCodePoints(256)),
      }),
    ),
  ),
});

export type AWSScheduledQueryProps = typeof AWSScheduledQueryPropsSchema.Type;

export const AWSScheduledQueryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "scheduledquery",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/ScheduledQueryArn"],
  });

export const AWSScheduledQueryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSScheduledQueryResourceSchema,
);

export type AWSScheduledQueryOutputs =
  typeof AWSScheduledQueryOutputsSchema.Type;

export const AWSScheduledQueryOutputsSchema = Schema.Struct({
  ScheduledQueryArn: Schema.optionalKey(Schema.String),
  LastTriggeredTime: Schema.optionalKey(Schema.Finite),
  LastExecutionStatus: Schema.optionalKey(
    Schema.Literals([
      "Pending",
      "InvalidQuery",
      "Complete",
      "Failed",
      "Timeout",
    ]),
  ),
  CreationTime: Schema.optionalKey(Schema.Finite),
  LastUpdatedTime: Schema.optionalKey(Schema.Finite),
});

export type AWSScheduledQueryRequest =
  typeof AWSScheduledQueryRequestSchema.Type;

export const AWSScheduledQueryRequestSchema = ResourceInputProperties;

/**
 * The AWSScheduledQueryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSScheduledQueryResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("logs"),
  resource: Schema.tag("scheduledquery"),
});

/**
 * The AWSScheduledQueryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSScheduledQueryResource<
  Props = AWSScheduledQueryProps,
> extends ResourceDeclaration<
  typeof AWSScheduledQueryResourceTypeSchema.Type,
  Props
> {
  /**
   * The ScheduledQueryArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ScheduledQueryArn() {
    return this.readOutput(
      "ScheduledQueryArn",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.ScheduledQueryArn,
      ),
    );
  }
  /**
   * The LastTriggeredTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastTriggeredTime() {
    return this.readOutput(
      "LastTriggeredTime",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.LastTriggeredTime,
      ),
    );
  }
  /**
   * The LastExecutionStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastExecutionStatus() {
    return this.readOutput(
      "LastExecutionStatus",
      Schema.requiredKey(
        AWSScheduledQueryOutputsSchema.fields.LastExecutionStatus,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSScheduledQueryOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSScheduledQueryOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSScheduledQueryOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSScheduledQueryOutputsSchema.fields, name);
  }
}

/**
 * The createAWSScheduledQueryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSScheduledQueryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSScheduledQueryResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSScheduledQueryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSScheduledQueryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSScheduledQueryResource(fields);
}

/**
 * The AWSScheduledQuery function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSScheduledQuery = Effect.fn("AWSScheduledQuery")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSScheduledQueryProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSScheduledQueryPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSScheduledQueryResourceTypeSchema,
      {
        propsSchema: AWSScheduledQueryPropsSchema,
        requestSchema: AWSScheduledQueryRequestSchema,
        outputsSchema: AWSScheduledQueryOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSScheduledQueryResource =
      createAWSScheduledQueryDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
