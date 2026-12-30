// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  NetworkInsightsAccessScopeId: Schema.String,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSNetworkInsightsAccessScopeAnalysisProps =
  typeof AWSNetworkInsightsAccessScopeAnalysisPropsSchema.Type;

export const AWSNetworkInsightsAccessScopeAnalysisResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinsightsaccessscopeanalysis",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["NetworkInsightsAccessScopeId"]],
    },
    primaryIdentifier: ["/properties/NetworkInsightsAccessScopeAnalysisId"],
  });

export const AWSNetworkInsightsAccessScopeAnalysisPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSNetworkInsightsAccessScopeAnalysisResourceSchema,
  );

export type AWSNetworkInsightsAccessScopeAnalysisOutputs =
  typeof AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.Type;

export const AWSNetworkInsightsAccessScopeAnalysisOutputsSchema = Schema.Struct(
  {
    NetworkInsightsAccessScopeAnalysisId: Schema.optionalKey(Schema.String),
    NetworkInsightsAccessScopeAnalysisArn: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(
      Schema.Literals(["running", "failed", "succeeded"]),
    ),
    StatusMessage: Schema.optionalKey(Schema.String),
    StartDate: Schema.optionalKey(Schema.String),
    EndDate: Schema.optionalKey(Schema.String),
    FindingsFound: Schema.optionalKey(
      Schema.Literals(["true", "false", "unknown"]),
    ),
    AnalyzedEniCount: Schema.optionalKey(Schema.Int),
  },
);

export type AWSNetworkInsightsAccessScopeAnalysisRequest =
  typeof AWSNetworkInsightsAccessScopeAnalysisRequestSchema.Type;

export const AWSNetworkInsightsAccessScopeAnalysisRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNetworkInsightsAccessScopeAnalysisResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInsightsAccessScopeAnalysisResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("networkinsightsaccessscopeanalysis"),
  });

/**
 * The AWSNetworkInsightsAccessScopeAnalysisResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInsightsAccessScopeAnalysisResource<
  Props = AWSNetworkInsightsAccessScopeAnalysisProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInsightsAccessScopeAnalysisResourceTypeSchema.Type,
  Props
> {
  /**
   * The NetworkInsightsAccessScopeAnalysisId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsAccessScopeAnalysisId() {
    return this.readOutput(
      "NetworkInsightsAccessScopeAnalysisId",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields
          .NetworkInsightsAccessScopeAnalysisId,
      ),
    );
  }
  /**
   * The NetworkInsightsAccessScopeAnalysisArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsAccessScopeAnalysisArn() {
    return this.readOutput(
      "NetworkInsightsAccessScopeAnalysisArn",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields
          .NetworkInsightsAccessScopeAnalysisArn,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields.StatusMessage,
      ),
    );
  }
  /**
   * The StartDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StartDate() {
    return this.readOutput(
      "StartDate",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields.StartDate,
      ),
    );
  }
  /**
   * The EndDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndDate() {
    return this.readOutput(
      "EndDate",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields.EndDate,
      ),
    );
  }
  /**
   * The FindingsFound getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FindingsFound() {
    return this.readOutput(
      "FindingsFound",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields.FindingsFound,
      ),
    );
  }
  /**
   * The AnalyzedEniCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AnalyzedEniCount() {
    return this.readOutput(
      "AnalyzedEniCount",
      Schema.requiredKey(
        AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields
          .AnalyzedEniCount,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkInsightsAccessScopeAnalysisOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkInsightsAccessScopeAnalysisDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInsightsAccessScopeAnalysisDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNetworkInsightsAccessScopeAnalysisResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInsightsAccessScopeAnalysisResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInsightsAccessScopeAnalysisResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInsightsAccessScopeAnalysisResource(fields);
}

/**
 * The AWSNetworkInsightsAccessScopeAnalysis function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInsightsAccessScopeAnalysis = Effect.fn(
  "AWSNetworkInsightsAccessScopeAnalysis",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkInsightsAccessScopeAnalysisProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkInsightsAccessScopeAnalysisPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkInsightsAccessScopeAnalysisResourceTypeSchema,
    {
      propsSchema: AWSNetworkInsightsAccessScopeAnalysisPropsSchema,
      requestSchema: AWSNetworkInsightsAccessScopeAnalysisRequestSchema,
      outputsSchema: AWSNetworkInsightsAccessScopeAnalysisOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkInsightsAccessScopeAnalysisResource =
    createAWSNetworkInsightsAccessScopeAnalysisDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
