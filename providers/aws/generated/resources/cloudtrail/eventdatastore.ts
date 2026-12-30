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
  new globalThis.RegExp("([\\w|\\d|\\.|_]+)", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("(.+)", "u"));

const AdvancedFieldSelector = Schema.Struct({
  Field: Schema.String.annotate({
    description:
      "A field in an event record on which to filter events to be logged. Supported fields include readOnly, eventCategory, eventSource (for management events), eventName, resources.type, and resources.ARN.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_1,
  ),
  Equals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that includes events that match the exact value of the event record field specified as the value of Field. This is the only valid operator that you can use with the readOnly, eventCategory, and resources.type fields.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  StartsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that includes events that match the first few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  EndsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that includes events that match the last few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  NotEquals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that excludes events that match the exact value of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  NotStartsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that excludes events that match the first few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  NotEndsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that excludes events that match the last few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({
  description: "A single selector statement in an advanced event selector.",
  identifier: "AdvancedFieldSelector",
});

const AdvancedEventSelector = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  FieldSelectors: Schema.Array(AdvancedFieldSelector)
    .annotate({
      description:
        "Contains all selector statements in an advanced event selector.",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({
  description:
    "Advanced event selectors let you create fine-grained selectors for the following AWS CloudTrail event record ﬁelds. They help you control costs by logging only those events that are important to you.",
  identifier: "AdvancedEventSelector",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this event data store.",
  identifier: "Tag",
});

const InsightSelector = Schema.Struct({
  InsightType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of Insights to log on an event data store.",
    }),
  ),
}).annotate({
  description:
    "A string that contains Insights types that are logged on an event data store.",
  identifier: "InsightSelector",
});

const ContextKeySelector = Schema.Struct({
  Type: Schema.Literals(["RequestContext", "TagContext"]).annotate({
    description:
      "Specifies the type of the event record field in ContextKeySelector. Valid values include RequestContext, TagContext.",
  }),
  Equals: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  )
    .annotate({
      description:
        "An operator that includes events that match the exact value of the event record field specified in Type.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(50), Schema.isUnique()),
}).annotate({
  description:
    "An object that contains information types to be included in CloudTrail enriched events.",
  identifier: "ContextKeySelector",
});

const ResourceInputProperties = Schema.Struct({
  AdvancedEventSelectors: Schema.optionalKey(
    Schema.Array(AdvancedEventSelector)
      .annotate({
        description:
          "The advanced event selectors that were used to select events for the data store.",
      })
      .check(Schema.isUnique()),
  ),
  FederationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether federation is enabled on an event data store.",
    }),
  ),
  FederationRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the role used for event data store federation.",
    }),
  ),
  MultiRegionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the event data store includes events from all regions, or only from the region in which it was created.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the event data store.",
    }),
  ),
  OrganizationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates that an event data store is collecting logged events for an organization.",
    }),
  ),
  BillingMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The mode that the event data store will use to charge for event storage.",
    }),
  ),
  RetentionPeriod: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The retention period, in days.",
    }).check(Schema.isInt()),
  ),
  TerminationProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the event data store is protected from termination.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the KMS key ID to use to encrypt the events delivered by CloudTrail. The value can be an alias name prefixed by 'alias/', a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  InsightSelectors: Schema.optionalKey(
    Schema.Array(InsightSelector)
      .annotate({
        description:
          "Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing event data store. Both InsightSelectors and InsightsDestination need to have a value in order to enable Insights events on an event data store.",
      })
      .check(Schema.isUnique()),
  ),
  InsightsDestination: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the ARN of the event data store that will collect Insights events. Both InsightSelectors and InsightsDestination need to have a value in order to enable Insights events on an event data store",
    }),
  ),
  MaxEventSize: Schema.optionalKey(
    Schema.Literals(["Standard", "Large"]).annotate({
      description:
        "Specifies the maximum size allowed for the event. Valid values are Standard and Large. If you add ContextKeySelectors, this value must be set to Large.",
    }),
  ),
  ContextKeySelectors: Schema.optionalKey(
    Schema.Array(ContextKeySelector)
      .annotate({
        description:
          "An array that enriches event records in an existing event data store by including additional information specified in individual ContexKeySelector entries. If you add ContextKeySelectors, you must set MaxEventSize to Large.",
      })
      .check(Schema.isMaxLength(2), Schema.isUnique()),
  ),
  IngestionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the event data store is ingesting events.",
    }),
  ),
});

const Timestamp = Schema.String.annotate({ identifier: "Timestamp" });

export type AWSEventDataStoreProps = typeof AWSEventDataStorePropsSchema.Type;

export const AWSEventDataStoreResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudtrail",
    resource: "eventdatastore",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/EventDataStoreArn"],
  });

export const AWSEventDataStorePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventDataStoreResourceSchema,
);

export type AWSEventDataStoreOutputs =
  typeof AWSEventDataStoreOutputsSchema.Type;

export const AWSEventDataStoreOutputsSchema = Schema.Struct({
  EventDataStoreArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the event data store." }),
  ),
  CreatedTimestamp: Schema.optionalKey(Timestamp),
  UpdatedTimestamp: Schema.optionalKey(Timestamp),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The status of an event data store. Values are STARTING_INGESTION, ENABLED, STOPPING_INGESTION, STOPPED_INGESTION and PENDING_DELETION.",
    }),
  ),
});

export type AWSEventDataStoreRequest =
  typeof AWSEventDataStoreRequestSchema.Type;

export const AWSEventDataStoreRequestSchema = ResourceInputProperties;

/**
 * The AWSEventDataStoreResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventDataStoreResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudtrail"),
  resource: Schema.tag("eventdatastore"),
});

/**
 * The AWSEventDataStoreResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventDataStoreResource<
  Props = AWSEventDataStoreProps,
> extends ResourceDeclaration<
  typeof AWSEventDataStoreResourceTypeSchema.Type,
  Props
> {
  /**
   * The EventDataStoreArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventDataStoreArn() {
    return this.readOutput(
      "EventDataStoreArn",
      Schema.requiredKey(
        AWSEventDataStoreOutputsSchema.fields.EventDataStoreArn,
      ),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(
        AWSEventDataStoreOutputsSchema.fields.CreatedTimestamp,
      ),
    );
  }
  /**
   * The UpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedTimestamp() {
    return this.readOutput(
      "UpdatedTimestamp",
      Schema.requiredKey(
        AWSEventDataStoreOutputsSchema.fields.UpdatedTimestamp,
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
      Schema.requiredKey(AWSEventDataStoreOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventDataStoreOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventDataStoreOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventDataStoreDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventDataStoreDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventDataStoreResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventDataStoreResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventDataStoreResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventDataStoreResource(fields);
}

/**
 * The AWSEventDataStore function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventDataStore = Effect.fn("AWSEventDataStore")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSEventDataStoreProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSEventDataStorePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSEventDataStoreResourceTypeSchema,
      {
        propsSchema: AWSEventDataStorePropsSchema,
        requestSchema: AWSEventDataStoreRequestSchema,
        outputsSchema: AWSEventDataStoreOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSEventDataStoreResource =
      createAWSEventDataStoreDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
