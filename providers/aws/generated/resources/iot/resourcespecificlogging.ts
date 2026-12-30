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
  new globalThis.RegExp("[a-zA-Z0-9.:\\s_\\-]+", "u"),
);

const ResourceInputProperties = Schema.Struct({
  TargetType: Schema.Literals([
    "THING_GROUP",
    "CLIENT_ID",
    "SOURCE_IP",
    "PRINCIPAL_ID",
    "EVENT_TYPE",
  ]).annotate({
    description:
      "The target type. Value must be THING_GROUP, CLIENT_ID, SOURCE_IP, PRINCIPAL_ID, or EVENT_TYPE.",
  }),
  TargetName: Schema.String.annotate({ description: "The target name." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  LogLevel: Schema.Literals([
    "ERROR",
    "WARN",
    "INFO",
    "DEBUG",
    "DISABLED",
  ]).annotate({
    description:
      "The log level for a specific target. Valid values are: ERROR, WARN, INFO, DEBUG, or DISABLED.",
  }),
});

export type AWSResourceSpecificLoggingProps =
  typeof AWSResourceSpecificLoggingPropsSchema.Type;

export const AWSResourceSpecificLoggingResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "resourcespecificlogging",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TargetName"], ["TargetType"]],
    },
    primaryIdentifier: ["/properties/TargetId"],
  });

export const AWSResourceSpecificLoggingPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResourceSpecificLoggingResourceSchema,
);

export type AWSResourceSpecificLoggingOutputs =
  typeof AWSResourceSpecificLoggingOutputsSchema.Type;

export const AWSResourceSpecificLoggingOutputsSchema = Schema.Struct({
  TargetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unique Id for a Target (TargetType:TargetName), this will be internally built to serve as primary identifier for a log target.",
    }).check(
      Schema.isMinCodePoints(13),
      Schema.isMaxCodePoints(140),
      resourcePattern_1,
    ),
  ),
});

export type AWSResourceSpecificLoggingRequest =
  typeof AWSResourceSpecificLoggingRequestSchema.Type;

export const AWSResourceSpecificLoggingRequestSchema = ResourceInputProperties;

/**
 * The AWSResourceSpecificLoggingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResourceSpecificLoggingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("resourcespecificlogging"),
});

/**
 * The AWSResourceSpecificLoggingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResourceSpecificLoggingResource<
  Props = AWSResourceSpecificLoggingProps,
> extends ResourceDeclaration<
  typeof AWSResourceSpecificLoggingResourceTypeSchema.Type,
  Props
> {
  /**
   * The TargetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TargetId() {
    return this.readOutput(
      "TargetId",
      Schema.requiredKey(
        AWSResourceSpecificLoggingOutputsSchema.fields.TargetId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSResourceSpecificLoggingOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSResourceSpecificLoggingOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSResourceSpecificLoggingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResourceSpecificLoggingDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResourceSpecificLoggingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceSpecificLoggingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResourceSpecificLoggingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResourceSpecificLoggingResource(fields);
}

/**
 * The AWSResourceSpecificLogging function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResourceSpecificLogging = Effect.fn(
  "AWSResourceSpecificLogging",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResourceSpecificLoggingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSResourceSpecificLoggingPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResourceSpecificLoggingResourceTypeSchema,
    {
      propsSchema: AWSResourceSpecificLoggingPropsSchema,
      requestSchema: AWSResourceSpecificLoggingRequestSchema,
      outputsSchema: AWSResourceSpecificLoggingOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResourceSpecificLoggingResource =
    createAWSResourceSpecificLoggingDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
