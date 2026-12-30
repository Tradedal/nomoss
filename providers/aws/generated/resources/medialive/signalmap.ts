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
  new globalThis.RegExp("^[^\\s]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn.+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^arn:.+:medialive:.+:signal-map:.+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(aws-)?[0-9]{7}$", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String.check(resourcePattern_1));

const ResourceInputItems_1 = Schema.Array(
  Schema.String.check(resourcePattern_1),
);

const TagMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap",
});

const MediaResourceNeighbor = Schema.Struct({
  Arn: Schema.String.annotate({
    description: "The ARN of a resource used in AWS media workflows.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_3,
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The logical name of an AWS media resource.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description:
    "A direct source or destination neighbor to an AWS media resource.",
  identifier: "MediaResourceNeighbor",
});

const MediaResource = Schema.Struct({
  Destinations: Schema.optionalKey(Schema.Array(MediaResourceNeighbor)),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The logical name of an AWS media resource.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Sources: Schema.optionalKey(Schema.Array(MediaResourceNeighbor)),
}).annotate({
  description: "An AWS resource used in media workflows.",
  identifier: "MediaResource",
});

const FailedMediaResourceMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  MediaResource,
).annotate({
  description:
    "A map representing an incomplete AWS media workflow as a graph.",
  identifier: "FailedMediaResourceMap",
});

const SignalMapMonitorDeploymentStatus = Schema.Literals([
  "NOT_DEPLOYED",
  "DRY_RUN_DEPLOYMENT_COMPLETE",
  "DRY_RUN_DEPLOYMENT_FAILED",
  "DRY_RUN_DEPLOYMENT_IN_PROGRESS",
  "DEPLOYMENT_COMPLETE",
  "DEPLOYMENT_FAILED",
  "DEPLOYMENT_IN_PROGRESS",
  "DELETE_COMPLETE",
  "DELETE_FAILED",
  "DELETE_IN_PROGRESS",
]).annotate({
  description: "A signal map's monitor deployment status.",
  identifier: "SignalMapMonitorDeploymentStatus",
});

const SuccessfulMonitorDeployment = Schema.Struct({
  DetailsUri: Schema.String.annotate({
    description: "URI associated with a signal map's monitor deployment.",
  }).check(Schema.isMaxCodePoints(2048)),
  Status: SignalMapMonitorDeploymentStatus,
}).annotate({
  description:
    "Represents the latest successful monitor deployment of a signal map.",
  identifier: "SuccessfulMonitorDeployment",
});

const MediaResourceMap = Schema.Record(
  Schema.String.check(resourcePattern_2),
  MediaResource,
).annotate({
  description: "A map representing an AWS media workflow as a graph.",
  identifier: "MediaResourceMap",
});

const MonitorDeployment = Schema.Struct({
  DetailsUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "URI associated with a signal map's monitor deployment.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  ErrorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Error message associated with a failed monitor deployment of a signal map.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  Status: SignalMapMonitorDeploymentStatus,
}).annotate({
  description: "Represents the latest monitor deployment of a signal map.",
  identifier: "MonitorDeployment",
});

const SignalMapStatus = Schema.Literals([
  "CREATE_IN_PROGRESS",
  "CREATE_COMPLETE",
  "CREATE_FAILED",
  "UPDATE_IN_PROGRESS",
  "UPDATE_COMPLETE",
  "UPDATE_REVERTED",
  "UPDATE_FAILED",
  "READY",
  "NOT_READY",
]).annotate({
  description:
    "A signal map's current status which is dependent on its lifecycle actions or associated jobs.",
  identifier: "SignalMapStatus",
});

const TagMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String,
).annotate({
  description: "Represents the tags associated with a resource.",
  identifier: "TagMap_1",
});

export type AWSSignalMapProps = typeof AWSSignalMapPropsSchema.Type;

export const AWSSignalMapResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "medialive",
  resource: "signalmap",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Tags"]],
  },
  primaryIdentifier: ["/properties/Identifier"],
});

export const AWSSignalMapPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CloudWatchAlarmTemplateGroupIdentifiers:
      Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A resource's optional description.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    DiscoveryEntryPointArn: Schema.String.annotate({
      description:
        "A top-level supported AWS resource ARN to discovery a signal map from.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    EventBridgeRuleTemplateGroupIdentifiers:
      Schema.optionalKey(ResourceInputItems_1),
    ForceRediscovery: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "If true, will force a rediscovery of a signal map if an unchanged discoveryEntryPointArn is provided.",
      }),
    ),
    Name: Schema.String.annotate({
      description:
        "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
    Tags: Schema.optionalKey(TagMap),
  }),
  AWSSignalMapResourceSchema,
);

export type AWSSignalMapOutputs = typeof AWSSignalMapOutputsSchema.Type;

export const AWSSignalMapOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "A signal map's ARN (Amazon Resource Name)",
    }).check(resourcePattern_4),
  ),
  CloudWatchAlarmTemplateGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7),
        Schema.isMaxCodePoints(11),
        resourcePattern_5,
      ),
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ErrorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Error message associated with a failed creation or failed update attempt of a signal map.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  EventBridgeRuleTemplateGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(7),
        Schema.isMaxCodePoints(11),
        resourcePattern_5,
      ),
    ),
  ),
  FailedMediaResourceMap: Schema.optionalKey(FailedMediaResourceMap),
  Id: Schema.optionalKey(
    Schema.String.annotate({ description: "A signal map's id." }).check(
      Schema.isMinCodePoints(7),
      Schema.isMaxCodePoints(11),
      resourcePattern_5,
    ),
  ),
  Identifier: Schema.optionalKey(Schema.String),
  LastDiscoveredAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastSuccessfulMonitorDeployment: Schema.optionalKey(
    SuccessfulMonitorDeployment,
  ),
  MediaResourceMap: Schema.optionalKey(MediaResourceMap),
  ModifiedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  MonitorChangesPendingDeployment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, there are pending monitor changes for this signal map that can be deployed.",
    }),
  ),
  MonitorDeployment: Schema.optionalKey(MonitorDeployment),
  Status: Schema.optionalKey(SignalMapStatus),
});

export type AWSSignalMapRequest = typeof AWSSignalMapRequestSchema.Type;

export const AWSSignalMapRequestSchema = Schema.Struct({
  CloudWatchAlarmTemplateGroupIdentifiers:
    Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A resource's optional description.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  DiscoveryEntryPointArn: Schema.String.annotate({
    description:
      "A top-level supported AWS resource ARN to discovery a signal map from.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  EventBridgeRuleTemplateGroupIdentifiers:
    Schema.optionalKey(ResourceInputItems_1),
  ForceRediscovery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true, will force a rediscovery of a signal map if an unchanged discoveryEntryPointArn is provided.",
    }),
  ),
  Name: Schema.String.annotate({
    description:
      "A resource's name. Names must be unique within the scope of a resource type in a specific region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(TagMap_1),
});

/**
 * The AWSSignalMapResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSignalMapResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("medialive"),
  resource: Schema.tag("signalmap"),
});

/**
 * The AWSSignalMapResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSignalMapResource<
  Props = AWSSignalMapProps,
> extends ResourceDeclaration<
  typeof AWSSignalMapResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CloudWatchAlarmTemplateGroupIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CloudWatchAlarmTemplateGroupIds() {
    return this.readOutput(
      "CloudWatchAlarmTemplateGroupIds",
      Schema.requiredKey(
        AWSSignalMapOutputsSchema.fields.CloudWatchAlarmTemplateGroupIds,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The ErrorMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorMessage() {
    return this.readOutput(
      "ErrorMessage",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.ErrorMessage),
    );
  }
  /**
   * The EventBridgeRuleTemplateGroupIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventBridgeRuleTemplateGroupIds() {
    return this.readOutput(
      "EventBridgeRuleTemplateGroupIds",
      Schema.requiredKey(
        AWSSignalMapOutputsSchema.fields.EventBridgeRuleTemplateGroupIds,
      ),
    );
  }
  /**
   * The FailedMediaResourceMap getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailedMediaResourceMap() {
    return this.readOutput(
      "FailedMediaResourceMap",
      Schema.requiredKey(
        AWSSignalMapOutputsSchema.fields.FailedMediaResourceMap,
      ),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.Id),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.Identifier),
    );
  }
  /**
   * The LastDiscoveredAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastDiscoveredAt() {
    return this.readOutput(
      "LastDiscoveredAt",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.LastDiscoveredAt),
    );
  }
  /**
   * The LastSuccessfulMonitorDeployment getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSuccessfulMonitorDeployment() {
    return this.readOutput(
      "LastSuccessfulMonitorDeployment",
      Schema.requiredKey(
        AWSSignalMapOutputsSchema.fields.LastSuccessfulMonitorDeployment,
      ),
    );
  }
  /**
   * The MediaResourceMap getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MediaResourceMap() {
    return this.readOutput(
      "MediaResourceMap",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.MediaResourceMap),
    );
  }
  /**
   * The ModifiedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ModifiedAt() {
    return this.readOutput(
      "ModifiedAt",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.ModifiedAt),
    );
  }
  /**
   * The MonitorChangesPendingDeployment getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitorChangesPendingDeployment() {
    return this.readOutput(
      "MonitorChangesPendingDeployment",
      Schema.requiredKey(
        AWSSignalMapOutputsSchema.fields.MonitorChangesPendingDeployment,
      ),
    );
  }
  /**
   * The MonitorDeployment getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get MonitorDeployment() {
    return this.readOutput(
      "MonitorDeployment",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.MonitorDeployment),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSSignalMapOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSignalMapOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSignalMapOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSignalMapDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSignalMapDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSignalMapResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSignalMapResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSignalMapResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSignalMapResource(fields);
}

/**
 * The AWSSignalMap function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSignalMap = Effect.fn("AWSSignalMap")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSignalMapProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSignalMapPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSignalMapResourceTypeSchema,
    {
      propsSchema: AWSSignalMapPropsSchema,
      requestSchema: AWSSignalMapRequestSchema,
      outputsSchema: AWSSignalMapOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSignalMapResource = createAWSSignalMapDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
