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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("REQUIRE|REQUIRE_OPEN_ONLY|OPTIONAL", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("REQUIRE|OPTIONAL", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("BOUNCE|COMPLAINT", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("ENABLED|DISABLED", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("MEDIUM|HIGH|MANAGED", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u"),
);

const TrackingOptions = Schema.Struct({
  CustomRedirectDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: "The domain to use for tracking open and click events.",
    }),
  ),
  HttpsPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The https policy to use for tracking open and click events.",
    }).check(resourcePattern_1),
  ),
}).annotate({
  description:
    "An object that defines the open and click tracking options for emails that you send using the configuration set.",
  identifier: "TrackingOptions",
});

const DeliveryOptions = Schema.Struct({
  TlsPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is Require , messages are only delivered if a TLS connection can be established. If the value is Optional , messages can be delivered in plain text if a TLS connection can't be established.",
    }).check(resourcePattern_2),
  ),
  SendingPoolName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ses"),
            resource: Schema.Literal("dedicatedippool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["PoolName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the dedicated IP pool to associate with the configuration set.",
      }),
    ]),
  ),
  MaxDeliverySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the maximum time until which SES will retry sending emails",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(50400),
    ),
  ),
}).annotate({
  description:
    "An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.",
  identifier: "DeliveryOptions",
});

const ReputationOptions = Schema.Struct({
  ReputationMetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If true , tracking of reputation metrics is enabled for the configuration set. If false , tracking of reputation metrics is disabled for the configuration set.",
    }),
  ),
}).annotate({
  description:
    "An object that defines whether or not Amazon SES collects reputation metrics for the emails that you send that use the configuration set.",
  identifier: "ReputationOptions",
});

const SendingOptions = Schema.Struct({
  SendingEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "An object that defines whether or not Amazon SES can send email that you send using the configuration set.",
  identifier: "SendingOptions",
});

const SuppressionOptions = Schema.Struct({
  SuppressedReasons: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          "The reason that the address was added to the suppression list for your account",
      }).check(resourcePattern_3),
    ).annotate({
      description:
        "A list that contains the reasons that email addresses are automatically added to the suppression list for your account.",
    }),
  ),
  ValidationOptions: Schema.optionalKey(
    Schema.Struct({
      ConditionThreshold: Schema.Struct({
        ConditionThresholdEnabled: Schema.String.annotate({
          description:
            "Whether the condition threshold is enabled or disabled.",
        }).check(resourcePattern_4),
        OverallConfidenceThreshold: Schema.optionalKey(
          Schema.Struct({
            ConfidenceVerdictThreshold: Schema.String.annotate({
              description: "The confidence verdict threshold level.",
            }).check(resourcePattern_5),
          }).annotate({
            description: "The overall confidence threshold settings.",
          }),
        ),
      }).annotate({
        description:
          "The condition threshold settings for suppression validation.",
      }),
    }).annotate({
      description:
        "An object that contains information about the validation options for your account.",
    }),
  ),
}).annotate({
  description:
    "An object that contains information about the suppression list preferences for your account.",
  identifier: "SuppressionOptions",
});

const DashboardOptions = Schema.Struct({
  EngagementMetrics: Schema.String.annotate({
    description:
      "Whether emails sent with this configuration set have engagement tracking enabled.",
  }).check(resourcePattern_4),
}).annotate({
  description: "Preferences regarding the Dashboard feature.",
  identifier: "DashboardOptions",
});

const GuardianOptions = Schema.Struct({
  OptimizedSharedDelivery: Schema.String.annotate({
    description:
      "Whether emails sent with this configuration set have optimized delivery algorithm enabled.",
  }).check(resourcePattern_4),
}).annotate({
  description: "Preferences regarding the Guardian feature.",
  identifier: "GuardianOptions",
});

const VdmOptions = Schema.Struct({
  DashboardOptions: Schema.optionalKey(DashboardOptions),
  GuardianOptions: Schema.optionalKey(GuardianOptions),
}).annotate({
  description:
    "An object that contains Virtual Deliverability Manager (VDM) settings for this configuration set.",
  identifier: "VdmOptions",
});

const ArchivingOptions = Schema.Struct({
  ArchiveArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the MailManager archive to associate with the configuration set.",
    }),
  ),
}).annotate({
  description:
    "An object that defines a MailManager archive that is used to preserve emails that you send using the configuration set.",
  identifier: "ArchivingOptions",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description: "The tags (keys and values) associated with the contact list.",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50));

const DeliveryOptions_1 = Schema.Struct({
  TlsPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS). If the value is Require , messages are only delivered if a TLS connection can be established. If the value is Optional , messages can be delivered in plain text if a TLS connection can't be established.",
    }).check(resourcePattern_2),
  ),
  SendingPoolName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the dedicated IP pool to associate with the configuration set.",
    }),
  ),
  MaxDeliverySeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the maximum time until which SES will retry sending emails",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(300),
      Schema.isLessThanOrEqualTo(50400),
    ),
  ),
}).annotate({
  description:
    "An object that defines the dedicated IP pool that is used to send emails that you send using the configuration set.",
  identifier: "DeliveryOptions_1",
});

export type AWSConfigurationSetProps =
  typeof AWSConfigurationSetPropsSchema.Type;

export const AWSConfigurationSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "configurationset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSConfigurationSetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the configuration set.",
      }).check(resourcePattern_6),
    ),
    TrackingOptions: Schema.optionalKey(TrackingOptions),
    DeliveryOptions: Schema.optionalKey(DeliveryOptions),
    ReputationOptions: Schema.optionalKey(ReputationOptions),
    SendingOptions: Schema.optionalKey(SendingOptions),
    SuppressionOptions: Schema.optionalKey(SuppressionOptions),
    VdmOptions: Schema.optionalKey(VdmOptions),
    ArchivingOptions: Schema.optionalKey(ArchivingOptions),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSConfigurationSetResourceSchema,
);

export type AWSConfigurationSetOutputs =
  typeof AWSConfigurationSetOutputsSchema.Type;

export const AWSConfigurationSetOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the configuration set.",
    }).check(resourcePattern_6),
  ),
});

export type AWSConfigurationSetRequest =
  typeof AWSConfigurationSetRequestSchema.Type;

export const AWSConfigurationSetRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the configuration set.",
    }).check(resourcePattern_6),
  ),
  TrackingOptions: Schema.optionalKey(TrackingOptions),
  DeliveryOptions: Schema.optionalKey(DeliveryOptions_1),
  ReputationOptions: Schema.optionalKey(ReputationOptions),
  SendingOptions: Schema.optionalKey(SendingOptions),
  SuppressionOptions: Schema.optionalKey(SuppressionOptions),
  VdmOptions: Schema.optionalKey(VdmOptions),
  ArchivingOptions: Schema.optionalKey(ArchivingOptions),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSConfigurationSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("configurationset"),
});

/**
 * The AWSConfigurationSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationSetResource<
  Props = AWSConfigurationSetProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSConfigurationSetOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfigurationSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigurationSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationSetResource(fields);
}

/**
 * The AWSConfigurationSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationSet = Effect.fn("AWSConfigurationSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationSetResourceTypeSchema,
      {
        propsSchema: AWSConfigurationSetPropsSchema,
        requestSchema: AWSConfigurationSetRequestSchema,
        outputsSchema: AWSConfigurationSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationSetResource =
      createAWSConfigurationSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
